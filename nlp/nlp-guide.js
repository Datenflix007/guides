/* NLP-Guide: editierbare Python-Zellen auf Basis von Pyodide (CPython in WebAssembly). */
{
    "use strict";

    // Der Test in werkzeug/zellen.mjs liest diese Version und nutzt dieselbe.
    const PYODIDE_VERSION = "314.0.8";
    const PYODIDE_URL = window.NLP_PYODIDE_URL
        ? new URL(window.NLP_PYODIDE_URL, location.href).href
        : `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
    const SPEICHER = "nlp-guide:";
    const MAX_ZEICHEN = 20000;

    const $ = (id) => document.getElementById(id);
    const neu = (tag, klasse, text) => {
        const e = document.createElement(tag);
        if (klasse) e.className = klasse;
        if (text !== undefined) e.textContent = text;
        return e;
    };
    const quelle = (id) => $(id).textContent.replace(/^\n/, "").trimEnd();
    const merken = {
        lies(id) { try { return localStorage.getItem(SPEICHER + id); } catch { return null; } },
        setze(id, wert) {
            try {
                if (wert === null) localStorage.removeItem(SPEICHER + id);
                else localStorage.setItem(SPEICHER + id, wert);
            } catch { /* privater Modus: Änderungen gelten nur bis zum Neuladen */ }
        }
    };

    /* ---------- Python im Web Worker ---------- */

    const WORKER_CODE = `
        let bereit, raum, lauf, aktuell;
        const sende = (typ, daten) => postMessage({ nr: aktuell, typ, daten });
        async function starte({ url, laufzeit, helfer }) {
            const { loadPyodide } = await import(url + "pyodide.mjs");
            const py = await loadPyodide({ indexURL: url });
            py.setStdout({ batched: (t) => sende("text", t + "\\n") });
            py.setStderr({ batched: (t) => sende("text", t + "\\n") });
            py.registerJsModule("_seite", { zeige: (s) => sende("bild", JSON.parse(s)) });
            const intern = py.globals.get("dict")();
            py.runPython(laufzeit, { globals: intern });
            lauf = intern.get("_lauf");
            raum = py.globals.get("dict")();
            raum.set("__name__", "__main__");
            py.runPython(helfer, { globals: raum });
            return py.version;
        }
        onmessage = async ({ data }) => {
            aktuell = data.nr;
            try {
                if (data.start) {
                    sende("fertig", [await starte(data.start), null]);
                } else {
                    sende("fertig", JSON.parse(await lauf(data.code, raum)));
                }
            } catch (e) {
                sende("fertig", [null, String(e.message || e)]);
            }
        };`;

    const python = {
        worker: null, start: null, nr: 0, offen: null, gelaufen: new Set(), zaehler: 0,

        frage(nachricht, beiAusgabe) {
            return new Promise((loese, lehneAb) => {
                const nr = ++this.nr;
                this.offen = { nr, loese, lehneAb, beiAusgabe };
                this.worker.postMessage({ nr, ...nachricht });
            });
        },

        lade() {
            if (this.start) return this.start;
            status("Python wird geladen …");
            const blob = URL.createObjectURL(new Blob([WORKER_CODE], { type: "text/javascript" }));
            this.worker = new Worker(blob, { type: "module" });
            this.worker.onmessage = ({ data }) => {
                const o = this.offen;
                if (!o || o.nr !== data.nr) return;
                if (data.typ === "fertig") { this.offen = null; o.loese(data.daten); }
                else o.beiAusgabe?.(data);
            };
            this.worker.onerror = (e) => this.offen?.lehneAb(new Error(e.message || "Der Python-Worker ließ sich nicht starten."));
            this.start = this.frage({ start: { url: PYODIDE_URL, laufzeit: quelle("laufzeit"), helfer: quelle("helfer") } })
                .then(([version, fehler]) => {
                    if (fehler) throw new Error(fehler);
                    status(`Python ist bereit (Pyodide ${version}).`);
                })
                .catch((e) => {
                    if (e.abbruch) throw e;
                    this.beende();
                    status("Python konnte nicht geladen werden.");
                    throw new Error("Python konnte nicht geladen werden. Prüfe die Internetverbindung und versuche es noch einmal.\n" + e.message);
                });
            return this.start;
        },

        beende() {
            this.worker?.terminate();
            const o = this.offen;
            this.worker = this.start = this.offen = null;
            this.gelaufen.clear();
            this.zaehler = 0;
            zellen.forEach((z) => z.nr.textContent = "[ ]");
            o?.lehneAb(Object.assign(new Error("Abgebrochen. Python wurde neu gestartet, alle Variablen sind gelöscht."), { abbruch: true }));
        }
    };

    function status(text) {
        $("pyStatus").textContent = text;
        if (!python.worker || !$("satzKnopf").disabled) return;
        $("satzStatus").textContent = text;
    }

    /* ---------- Darstellung ---------- */

    const SYNTAX = /(#.*)|([rfbRFB]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|\b(def|return|for|while|in|if|elif|else|import|from|as|not|and|or|lambda|None|True|False|break|continue|class|with|try|except|pass|yield|is|await|async|raise|assert|global|del)\b|\b(\d[\d_.]*)\b|\b([A-Za-zÄÖÜäöüß_][\wÄÖÜäöüß]*)(?=\()/g;

    function faerbe(ziel, code) {
        const teile = document.createDocumentFragment();
        let pos = 0;
        for (const m of code.matchAll(SYNTAX)) {
            teile.append(code.slice(pos, m.index), neu("span", "s-" + "csknf"[m.slice(1).findIndex((x) => x !== undefined)], m[0]));
            pos = m.index + m[0].length;
        }
        teile.append(code.slice(pos) + "\n");
        ziel.replaceChildren(teile);
    }

    const maler = {
        text(daten) { return neu("pre", "", daten); },
        chips({ titel, werte }) {
            const teile = document.createDocumentFragment();
            if (titel) teile.append(neu("div", "aus-titel", titel));
            const reihe = neu("div", "aus-chips");
            werte.forEach(([t, weg]) => reihe.append(neu("span", weg ? "weg" : "", t.replace(/^ +$/, "␣"))));
            if (!werte.length) reihe.append(neu("em", "", "(leer)"));
            teile.append(reihe);
            return teile;
        },
        balken({ titel, werte }) {
            const teile = document.createDocumentFragment();
            if (titel) teile.append(neu("div", "aus-titel", titel));
            const max = Math.max(...werte.map(([, w]) => w), 0) || 1;
            const gitter = neu("div", "aus-balken");
            werte.forEach(([name, wert]) => {
                const zeile = neu("div"), strich = neu("i");
                strich.style.width = Math.max(0, wert / max * 85) + "%";
                zeile.append(strich, neu("b", "", wert.toLocaleString("de-DE", { maximumFractionDigits: 3 })));
                gitter.append(neu("span", "", name), zeile);
            });
            if (!werte.length) gitter.append(neu("em", "", "(keine Werte)"));
            teile.append(gitter);
            return teile;
        },
        tabelle({ kopf, werte }) {
            const rahmen = neu("div", "aus-rahmen"), t = neu("table"), oben = neu("tr"), rumpf = neu("tbody");
            kopf.forEach((k) => oben.append(neu("th", "", k)));
            werte.forEach((z) => { const r = neu("tr"); z.forEach((w) => r.append(neu("td", "", w))); rumpf.append(r); });
            const thead = neu("thead"); thead.append(oben);
            t.append(thead, rumpf); rahmen.append(t);
            return rahmen;
        }
    };

    /* Sammelt Ausgaben; aufeinanderfolgender Text landet in einem Block. */
    function ausgabeIn(feld, art) {
        feld.hidden = false;
        feld.replaceChildren(neu("div", "ausgabe-art", art));
        let block = null, zeichen = 0;
        return {
            zeige({ typ, daten }) {
                if (zeichen > MAX_ZEICHEN) return;
                zeichen += typ === "text" ? daten.length : JSON.stringify(daten).length;
                if (zeichen > MAX_ZEICHEN) { feld.append(neu("pre", "", "… Ausgabe gekürzt")); return; }
                if (typ === "text") {
                    if (!block) feld.append(block = maler.text(""));
                    block.textContent += daten;
                } else {
                    block = null;
                    feld.append(maler[daten.typ](daten));
                }
            },
            art(text) { feld.firstChild.textContent = text; },
            fehler(text) { feld.append(neu("pre", "fehler", text)); }
        };
    }

    /* ---------- Zellen ---------- */

    const zellen = new Map();
    let beschaeftigt = false;

    document.querySelectorAll('script[type="text/x-python"]:not([data-intern])').forEach((skript) => {
        const id = skript.id, original = quelle(id), titel = skript.dataset.titel;
        const box = neu("div", "zelle"), kopf = neu("div", "zelle-kopf");
        const nr = neu("span", "zelle-nr", "[ ]");
        const start = neu("button", "nlp-knopf haupt", "Ausführen");
        const zurueck = neu("button", "nlp-knopf", "Zurücksetzen");
        const kopie = neu("button", "nlp-knopf", "Kopieren");
        [start, zurueck, kopie].forEach((k) => { k.type = "button"; k.setAttribute("aria-label", `${k.textContent}: ${titel}`); });
        kopf.append(nr, neu("span", "zelle-titel", titel), zurueck, kopie, start);

        const editor = neu("div", "editor"), flaeche = neu("div", "editor-flaeche");
        const farbe = neu("pre"), feld = neu("textarea");
        farbe.setAttribute("aria-hidden", "true");
        Object.assign(feld, { id: "code-" + id, spellcheck: false, autocapitalize: "off", autocomplete: "off", value: merken.lies(id) ?? original });
        feld.setAttribute("aria-label", `Python-Code: ${titel}`);
        feld.setAttribute("autocorrect", "off");
        flaeche.append(farbe, feld); editor.append(flaeche);
        const ausgabe = neu("div", "ausgabe");
        ausgabe.setAttribute("aria-live", "polite");
        box.append(kopf, editor, ausgabe);
        skript.after(box);

        const z = { id, titel, box, nr, start, feld, ausgabe, original, braucht: (skript.dataset.braucht || "").split(" ").filter(Boolean) };
        zellen.set(id, z);

        const auffrischen = () => { faerbe(farbe, feld.value); zurueck.hidden = feld.value === original; };
        const geaendert = () => {
            auffrischen();
            python.gelaufen.delete(id);
            merken.setze(id, feld.value === original ? null : feld.value);
        };
        auffrischen();
        gespeichert(z);

        feld.addEventListener("input", geaendert);
        let raus = false;
        feld.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && (e.shiftKey || e.ctrlKey || e.metaKey)) { e.preventDefault(); if (!beschaeftigt) starte(z); return; }
            if (e.key === "Escape") { raus = true; return; }
            if (e.key === "Tab" && !raus && !e.shiftKey) { e.preventDefault(); einfuegen(feld, "    "); }
            if (e.key === "Enter") {
                const zeile = feld.value.slice(0, feld.selectionStart).split("\n").pop();
                e.preventDefault();
                einfuegen(feld, "\n" + zeile.match(/^ */)[0] + (/:\s*(#.*)?$/.test(zeile) ? "    " : ""));
            }
            raus = false;
        });
        start.addEventListener("click", () => {
            if (box.classList.contains("laeuft")) python.beende();
            else starte(z);
        });
        zurueck.addEventListener("click", () => { feld.value = original; geaendert(); gespeichert(z); });
        kopie.addEventListener("click", () => kopiere(kopie, feld.value));
    });

    function einfuegen(feld, text) {
        // execCommand erhält die Rückgängig-Funktion des Browsers
        if (!document.execCommand("insertText", false, text)) {
            feld.setRangeText(text, feld.selectionStart, feld.selectionEnd, "end");
            feld.dispatchEvent(new Event("input"));
        }
    }

    async function kopiere(knopf, text) {
        try { await navigator.clipboard.writeText(text); knopf.textContent = "Kopiert"; }
        catch { knopf.textContent = "Nicht möglich"; }
        setTimeout(() => { knopf.textContent = "Kopieren"; }, 1400);
    }

    function gespeichert(z) {
        const daten = window.NLP_AUSGABEN?.[z.id];
        if (!daten) { z.ausgabe.hidden = true; return; }
        const aus = ausgabeIn(z.ausgabe, z.feld.value === z.original ? "Gespeicherte Ausgabe" : "Gespeicherte Ausgabe des Originalcodes");
        daten.forEach(aus.zeige);
    }

    /* Führt zuerst fehlende Voraussetzungen aus, dann die Zelle selbst. */
    async function fuehreAus(z, pfad = []) {
        if (!python.start) z.ausgabe.querySelector(".ausgabe-art")?.replaceChildren("Python wird geladen …");
        await python.lade();
        const vorher = [];
        for (const id of z.braucht) {
            if (python.gelaufen.has(id)) continue;
            const v = zellen.get(id);
            vorher.push(...await fuehreAus(v, [...pfad, z]), v.titel);
            if (!python.gelaufen.has(id)) throw new Error(`Die vorausgesetzte Zelle „${v.titel}“ hat einen Fehler. Korrigiere sie oder setze sie zurück.`);
        }
        const aus = ausgabeIn(z.ausgabe, "Läuft …");
        const beginn = performance.now();
        z.nr.textContent = "[*]";
        const [wert, fehler] = await python.frage({ code: z.feld.value }, aus.zeige);
        if (wert !== null) aus.zeige({ typ: "text", daten: wert + "\n" });
        if (fehler) aus.fehler(fehler); else python.gelaufen.add(z.id);
        z.nr.textContent = `[${++python.zaehler}]`;
        const ms = Math.round(performance.now() - beginn);
        aus.art(`${fehler ? "Fehler" : "Ausgabe"} nach ${ms} ms` + (vorher.length && !pfad.length ? `, vorher ausgeführt: ${vorher.join(", ")}` : ""));
        return vorher;
    }

    function sperre(an) {
        beschaeftigt = an;
        zellen.forEach((z) => { z.start.disabled = an && !z.box.classList.contains("laeuft"); });
        $("alle").disabled = $("satzKnopf").disabled = an;
    }

    async function starte(z) {
        if (beschaeftigt) return false;
        z.box.classList.add("laeuft");
        z.start.textContent = "Stopp";
        z.start.classList.replace("haupt", "stopp");
        sperre(true);
        let gut = true;
        try {
            await fuehreAus(z);
            gut = python.gelaufen.has(z.id);
        } catch (e) {
            gut = false;
            ausgabeIn(z.ausgabe, "Nicht ausgeführt").fehler(e.message);
            z.nr.textContent = "[ ]";
            if (e.abbruch) status("Python wurde angehalten und startet beim nächsten Ausführen neu.");
        }
        z.box.classList.remove("laeuft");
        z.start.textContent = "Ausführen";
        z.start.classList.replace("stopp", "haupt");
        sperre(false);
        return gut;
    }

    $("alle").addEventListener("click", async () => {
        for (const z of zellen.values()) {
            if (!await starte(z)) { z.box.scrollIntoView({ block: "center" }); status(`Angehalten bei „${z.titel}“.`); return; }
        }
        status(`Alle ${zellen.size} Zellen sind durchgelaufen.`);
    });
    $("neustart").addEventListener("click", () => {
        python.beende();
        status("Python ist zurückgesetzt und startet beim nächsten Ausführen neu.");
    });

    /* ---------- Satz im Einstieg ---------- */

    $("satzForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const satz = $("satz").value.trim();
        if (beschaeftigt) return;
        if (!satz) { $("satzStatus").textContent = "Gib zuerst einen Satz ein."; return; }
        sperre(true);
        try {
            if (!python.start) $("satzStatus").textContent = "Python wird geladen …";
            await python.lade();
            if (!python.gelaufen.has("pipe")) await fuehreAus(zellen.get("pipe"));
            let zeilen;
            const [, fehler] = await python.frage(
                { code: `_zeige({"typ": "raster", "werte": analysiere(${JSON.stringify(satz)})})` },
                (n) => { if (n.daten.typ === "raster") zeilen = n.daten.werte; });
            if (fehler || !zeilen) throw new Error("Die Pipeline-Zelle wurde verändert und liefert kein Ergebnis. Setze sie zurück.");
            $("raster").replaceChildren(...zeilen.map((z) => {
                const r = neu("tr", z[2] === "–" ? "weg" : "");
                z.forEach((w) => r.append(neu("td", "", w)));
                return r;
            }));
            $("satzStatus").textContent = zeilen.length
                ? "Das Lemma-Lexikon ist klein: Unbekannte Wörter bleiben unverändert."
                : "In diesem Satz stehen keine Wörter.";
        } catch (f) {
            $("satzStatus").textContent = f.message;
        }
        sperre(false);
    });

    /* ---------- Export als Jupyter Notebook ---------- */

    function alsNotebook() {
        const zeilen = (t) => t.split("\n").map((x, i, a) => i < a.length - 1 ? x + "\n" : x);
        const code = (id, t) => ({ cell_type: "code", id, execution_count: null, metadata: {}, outputs: [], source: zeilen(t) });
        const text = (id, t) => ({ cell_type: "markdown", id, metadata: {}, source: zeilen(t) });
        const liste = [text("start", `# NLP-Guide\n\nQuelle: ${location.href.split("#")[0]}\n\nZellen bitte von oben nach unten ausführen.`), code("helfer", quelle("helfer"))];
        document.querySelectorAll(".guide-article h2, .guide-article .zelle").forEach((e, i) => {
            if (e.tagName === "H2") { liste.push(text("abschnitt-" + i, "## " + e.textContent)); return; }
            const z = [...zellen.values()].find((x) => x.box === e);
            liste.push(text("titel-" + z.id, "### " + z.titel), code(z.id, z.feld.value));
        });
        return { nbformat: 4, nbformat_minor: 5, metadata: { kernelspec: { name: "python3", display_name: "Python 3", language: "python" } }, cells: liste };
    }
    $("notebook").addEventListener("click", () => {
        const a = neu("a");
        a.href = URL.createObjectURL(new Blob([JSON.stringify(alsNotebook(), null, 1)], { type: "application/x-ipynb+json" }));
        a.download = "nlp-guide.ipynb";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });

    /* ---------- Kleinigkeiten ---------- */

    faerbe($("helferAnsicht"), quelle("helfer"));
    document.querySelectorAll("pre[data-sprache]").forEach((p) => {
        const c = p.querySelector("code"), text = c.textContent;
        faerbe(c, text);
        const k = neu("button", "nlp-knopf", "Kopieren");
        k.type = "button"; k.style.marginTop = "12px";
        k.addEventListener("click", () => kopiere(k, text));
        p.append(k);
    });
    document.querySelectorAll(".stapel").forEach((t) => t.querySelectorAll("tbody tr").forEach((r) =>
        [...r.cells].forEach((c, i) => { c.dataset.l = t.rows[0].cells[i].textContent; })));
}
