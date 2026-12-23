/*
 * Führt alle Python-Zellen des NLP-Guides in Pyodide aus.
 *
 *   node nlp/werkzeug/zellen.mjs              prüft gegen ausgaben.js
 *   node nlp/werkzeug/zellen.mjs --schreiben  aktualisiert ausgaben.js
 *
 * Voraussetzung: npm install --no-save pyodide@<PYODIDE_VERSION aus nlp-guide.js>
 */
import { readFileSync, writeFileSync } from "node:fs";
import { loadPyodide, version } from "pyodide";

const ordner = new URL("../", import.meta.url);
const lies = (name) => readFileSync(new URL(name, ordner), "utf8");
const html = lies("nlp-guide.html");
const soll = lies("nlp-guide.js").match(/PYODIDE_VERSION = "([^"]+)"/)[1];
const fehler = [];
if (version !== soll) fehler.push(`Pyodide ${version} installiert, die Seite nutzt ${soll}.`);

const zellen = new Map();
for (const [, kopf, code] of html.matchAll(/<script type="text\/x-python"([^>]*)>\n([\s\S]*?)<\/script>/g)) {
    const attribut = (n) => kopf.match(new RegExp(`${n}="([^"]*)"`))?.[1] ?? "";
    zellen.set(attribut("id"), { code: code.trimEnd(), intern: kopf.includes("data-intern"), braucht: attribut("data-braucht").split(" ").filter(Boolean) });
}

const py = await loadPyodide();
let ausgabe = [];
const text = (t) => {
    const letzte = ausgabe.at(-1);
    if (letzte?.typ === "text") letzte.daten += t; else ausgabe.push({ typ: "text", daten: t });
};
py.setStdout({ batched: (t) => text(t + "\n") });
py.registerJsModule("_seite", { zeige: (s) => ausgabe.push({ typ: "bild", daten: JSON.parse(s) }) });
const intern = py.globals.get("dict")();
py.runPython(zellen.get("laufzeit").code, { globals: intern });
const lauf = intern.get("_lauf");

function neuerRaum() {
    const raum = py.globals.get("dict")();
    raum.set("__name__", "__main__");
    py.runPython(zellen.get("helfer").code, { globals: raum });
    return raum;
}
async function fuehreAus(id, raum) {
    ausgabe = [];
    const [wert, f] = JSON.parse(await lauf(zellen.get(id).code, raum));
    if (wert !== null) text(wert + "\n");
    if (f) fehler.push(`${id}:\n${f}`);
    return ausgabe;
}

// 1. Alle Zellen nacheinander, wie beim Lesen von oben nach unten
const ergebnis = {}, gemeinsam = neuerRaum();
const sichtbar = [...zellen].filter(([, z]) => !z.intern).map(([id]) => id);
for (const id of sichtbar) ergebnis[id] = await fuehreAus(id, gemeinsam);

// 2. Jede Zelle einzeln: Reichen die Angaben in data-braucht?
for (const id of sichtbar) {
    const raum = neuerRaum(), fertig = new Set();
    const mit = async (x) => {
        for (const v of zellen.get(x).braucht) if (!fertig.has(v)) await mit(v);
        fertig.add(x);
        return fuehreAus(x, raum);
    };
    if (JSON.stringify(await mit(id)) !== JSON.stringify(ergebnis[id])) fehler.push(`${id}: Einzeln ausgeführt entsteht eine andere Ausgabe.`);
}

// 3. Die Starttabelle im HTML muss zum Code passen
const satz = html.match(/id="satz"[^>]*value="([^"]*)"/)[1];
gemeinsam.set("_satz", satz);
const raster = JSON.parse(py.runPython("json.dumps(analysiere(_satz))", { globals: gemeinsam }));
const imHtml = [...html.match(/<tbody id="raster">([\s\S]*?)<\/tbody>/)[1].matchAll(/<tr[^>]*>(.*?)<\/tr>/g)]
    .map(([, r]) => [...r.matchAll(/<td>(.*?)<\/td>/g)].map((m) => m[1]));
if (JSON.stringify(raster) !== JSON.stringify(imHtml)) fehler.push("Starttabelle veraltet, erwartet:\n" + JSON.stringify(raster));

const datei = "// Erzeugt mit: node nlp/werkzeug/zellen.mjs --schreiben\nwindow.NLP_AUSGABEN = " + JSON.stringify(ergebnis, null, 1) + ";\n";
if (process.argv.includes("--schreiben")) writeFileSync(new URL("ausgaben.js", ordner), datei);
else if (lies("ausgaben.js").replace(/\r\n/g, "\n") !== datei) fehler.push("ausgaben.js ist veraltet. Bitte mit --schreiben neu erzeugen.");

if (fehler.length) { console.error(fehler.join("\n\n")); process.exit(1); }
console.log(`${sichtbar.length} Zellen in Ordnung (Pyodide ${version}).`);
