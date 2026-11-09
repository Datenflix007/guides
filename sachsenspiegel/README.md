# Sachsenspiegel – wissenschaftlicher Webviewer

Statische GitHub-Pages-Begleitwebsite zum Referat **„Die soziale Schichtung der Gesellschaft um 1230 laut dem Sachsenspiegel“** (Friedrich-Schiller-Universität Jena, Historisches Institut, Felix Staacke, 10. November 2026).

Die Seite ist ein ausführlicher, quellenkritischer Fachartikel – keine HTML-Kopie des Handouts. Sie trennt erkennbar zwischen Quellenaussage, Forschungsposition und eigener didaktischer Modellierung.

## Dateibaum

```text
sachsenspiegel/
├── index.html                 # Artikel, Fußnoten, SVG-Modelle, Poster und PDF-Viewer
├── style.css                  # dunkler Editorial-Stil, responsives Layout und Druck-CSS
├── script.js                  # Kapitelstatus, Modelle, Dialoge und Druckaktion
├── README.md
├── downloads/
│   └── handout.pdf            # unveränderte Kopie des vorhandenen Handouts
└── assets/
    └── handout.pdf            # ursprüngliche gelieferte PDF-Datei
```

## Veröffentlichung mit GitHub Pages

Der Ordner kann als Unterordner eines GitHub-Pages-Repositories veröffentlicht werden, zum Beispiel unter `guides/sachsenspiegel/`. Dann ist die Startseite über den entsprechenden Ordnerpfad erreichbar.

Alle projektinternen Verweise sind relativ:

- PDF-Viewer und Download: `downloads/handout.pdf`
- CSS: `style.css`
- JavaScript: `script.js`

Zusätzlich wird die bereits im übergeordneten Website-Repository verwendete globale Portfolio-Navigation von `https://datenflix007.github.io/shared/` eingebunden. Die eigentliche Artikelansicht funktioniert auch dann, wenn dieser externe Styling-/Header-Zusatz lokal nicht geladen wird.

## Funktionen

- Sticky Kapitelmenü mit Abschnittsmarkierung per `IntersectionObserver`; auf kleinen Bildschirmen einklappbar.
- Zweite Projekt-Navigation mit echten Links zu Handout, Download, Poster und Anmerkungen.
- Sieben programmierte Visualisierungen: aufklappbare Landrechtskarten, klickbare Heerschilde, Freien-Baum, Heck-Modell, interaktives SVG-Fusionsmodell, didaktisches Radar mit qualitativer Matrix und Quellenstatus-Galerie.
- Zugängliche Bedienung: semantische Überschriften, sichtbarer Fokus, Skip-Link, Keyboard-Aktivierung der SVG-Achsen, reduzierte Bewegung und horizontal scrollbare Tabellen/Diagramm-Panels.
- HTML-Poster mit Großansicht, Esc/Schließen-Schaltfläche, Fokus-Rückgabe und `window.print()`-Druckansicht im A2-Querformat.
- Nativer fünfseitiger Handout-Viewer mit neuem Tab und echtem Download-Fallback.
- 23 verlinkte Anmerkungen mit Rücksprüngen sowie nach Quellengattung getrenntes Literaturverzeichnis.

## Bild- und Quellenstatus

Beim Umbau waren im aktuellen Projektordner keine historischen Bildreproduktionen, Wappenbilder, Poster-PDF, Präsentation, `manusscript.md`, `context.md` oder Lübben-PDF-Datei vorhanden. Die Galerie verwendet daher bewusst **keine** künstlich generierten oder irreführend beschrifteten Ersatzbilder. Sie zeigt dokumentierte Platzhalter mit einer Großansicht, die erklärt, welche Fundstelle, Edition, Provenienz und Bildrechte vor einer späteren Einbindung zu prüfen sind.

Die Textarbeit stützt sich auf das vorhandene Handout, den Arbeitsauftrag und zur Prüfung verwendete lokale Projektmaterialien außerhalb dieses Ordners:

- eine ausdrücklich als Reclam-Landrecht-OCR gekennzeichnete Transkription mit Locator-IDs (nur Auffindehilfe, kein Ersatz für eine Edition und kein vollständiges Lehnrecht);
- ein redaktionelles Forschungsexzerpt (keine Primärquelle und keine behauptete vollständige Originallektüre).

Aus diesem Grund markiert der Artikel OCR-Locator, Forschungsbezug und eigene Synthese jeweils sichtbar. Er enthält keine erfundenen Originalzitate, keine Wappen- oder Familienidentifikationen und keine historischen Messwerte im Radar.

## Offene Prüfungen vor einer wissenschaftlichen Veröffentlichung

1. Die genaue Artikel- und Paragraphenzählung an der tatsächlich zu verwendenden Edition prüfen, insbesondere Landrecht I 1–3 und die Heerschildpassage.
2. Seitenangaben und konkrete Forschungspositionen an den Originalausgaben kontrollieren, bevor sie als vollverifizierte Einzelnachweise ausgegeben werden.
3. Jede historische Abbildung mit Dateiquelle, Edition/Handschrift, Fundstelle, Rechte- und Überlieferungshinweis ergänzen.
4. Keine pauschale Identifikation der siebten Heerschildstufe und keine ungesicherte Familienzuweisung zu Wappen aufnehmen.
5. Falls eine Präsentation oder echte Posterdatei nachgeliefert wird, sie getrennt von der hier erzeugten HTML-Posteransicht kennzeichnen.

## Lokal testen

Im Verzeichnis einen lokalen HTTP-Server starten:

```powershell
python -m http.server 8000
```

Dann `http://localhost:8000/` aufrufen. Prüfen:

1. Desktop: Kapitelmenü, aktive Section, Details, Heerschild-Drawer, Fusionsachsen und Quellenstatus-Dialoge.
2. Mobil: beide Menüschalter, Tabellenüberlauf ohne Seitenüberlauf und PDF-Download-Fallback.
3. Poster: Großansicht, Escape, Schließen, Fokus-Rückgabe sowie „Poster drucken / als PDF speichern“.
4. Handout: eingebettete Anzeige, neuer Tab und Download.

## Technische Prüfungen der Umsetzung

Die lokale Umsetzung wurde auf vorhandene relative Pfade, JavaScript-Syntax, Anker-/Fußnotenbeziehungen, ausgeglichene CSS-Klammern und die bytegleiche PDF-Kopie geprüft. Der lokale HTTP-Server lieferte `index.html` und `downloads/handout.pdf` jeweils mit HTTP 200 aus. Eine visuelle Browserprüfung war in der Ausführungsumgebung nicht verfügbar; sie sollte zusätzlich in dem Browser erfolgen, der für die Veröffentlichung vorgesehen ist, weil dessen eingebetteter PDF-Viewer und die externe Portfolio-Navigation browserabhängig sind.
