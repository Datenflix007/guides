(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const projectToggle = document.querySelector(".project-nav-toggle");
  const projectActions = byId("project-actions");
  const tocToggle = document.querySelector(".toc-toggle");
  const tocLinks = byId("toc-links");

  const togglePanel = (button, panel) => {
    if (!button || !panel) return;
    const isOpen = !panel.classList.contains("is-open");
    panel.classList.toggle("is-open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
  };

  projectToggle?.addEventListener("click", () => togglePanel(projectToggle, projectActions));
  tocToggle?.addEventListener("click", () => togglePanel(tocToggle, tocLinks));

  const tocAnchors = [...document.querySelectorAll(".toc a[href^='#']")];
  const linkedSections = tocAnchors
    .map((link) => ({ link, section: document.querySelector(link.getAttribute("href")) }))
    .filter(({ section }) => section);

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      tocAnchors.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`));
    }, { rootMargin: "-23% 0px -66% 0px", threshold: [0.01, 0.25, 0.6] });
    linkedSections.forEach(({ section }) => sectionObserver.observe(section));
  }

  tocAnchors.forEach((link) => link.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 900px)").matches && tocLinks?.classList.contains("is-open")) togglePanel(tocToggle, tocLinks);
  }));

  const shieldData = {
    king: {
      title: "1 · König",
      source: "Quellenbefund / Rangfolge",
      text: "Der König steht am Beginn der Heerschildfolge. Das Modell bezeichnet damit einen lehnsrechtlichen Bezugspunkt; es stellt keine vollständige Beschreibung aller Herrschaftsformen oder Lebenslagen dar.",
      caution: "Die Karte enthält keine Aussage über eine einheitliche persönliche Freiheit, Besitzlage oder Gerichtsbarkeit aller Menschen im Reich."
    },
    spiritual: {
      title: "2 · Geistliche Fürsten",
      source: "Quellenbefund / Terminologie prüfen",
      text: "Die Rangfolge nennt geistliche Fürsten; der Arbeitsauftrag nennt dabei Bischöfe, Äbte und Äbtissinnen als zu erklärende Beispiele. Ihre rechtliche und soziale Stellung darf nicht allein aus einer Bildfigur oder einem Amtstitel abgeleitet werden.",
      caution: "Eine Zuordnung zu konkreten Familien, Wappen oder Einzelpersonen wird ohne überprüfte heraldische und editionskritische Grundlage nicht vorgenommen."
    },
    secular: {
      title: "3 · Weltliche Fürsten",
      source: "Quellenbefund / Rangfolge",
      text: "Die dritte Stufe wird als weltliche Fürsten beschrieben. Das Diagramm markiert ihre Stellung innerhalb einer besonderen Lehnsbeziehung und nicht eine allumfassende gesellschaftliche Rangzahl.",
      caution: "Aus der Position folgt weder eine pauschale Aussage zu jedem regionalen Herrschaftsverhältnis noch zu anderen Rechtskreisen."
    },
    lords: {
      title: "4 · Freie Herren",
      source: "Quellenbefund / Begriffsgrenze",
      text: "Die Heerschildfolge nennt freie Herren als nächste Stufe. Die hier verwendete Karte übernimmt diese Bezeichnung als Text- und Erklärungsanker, nicht als soziologische Gesamtkategorie.",
      caution: "Das Wort „frei“ beantwortet nicht ohne zusätzliche Quellen alle Fragen zu Besitz, Gericht, Dienst oder sozialer Geltung."
    },
    schoeffen: {
      title: "5 · Schöffenbarfreie / Mannen freier Herren",
      source: "Quellenbefund / Differenzierung erforderlich",
      text: "Die fünfte Stufe fordert besonders vorsichtiges Lesen: Schöffenbarfreie erscheinen auch im landrechtlichen Kontext, doch eine Begriffsüberschneidung verwandelt Landrecht und Lehnsrecht nicht in dasselbe Schema.",
      caution: "Die Karte verweist deshalb auf eine zu prüfende lehnsrechtliche Zuordnung und nicht auf eine direkte Gleichsetzung mit einer Einkommens- oder Statusklasse."
    },
    men: {
      title: "6 · Deren Mannen",
      source: "Quellenbefund / Herr-Mann-Beziehung",
      text: "Die sechste Stufe verweist auf nachgeordnete Lehnsleute. Sie hilft, die Relation zwischen Herrn und Mann innerhalb des Modells zu erläutern.",
      caution: "Auch diese Relation ersetzt keine Aussage über die gesamte Bevölkerung oder über individuelle soziale Erfahrung."
    },
    open: {
      title: "7 · Keine eindeutige Gruppe",
      source: "Quellenbefund / offene Zuordnung",
      text: "Die lokal verwendete OCR führt eine Frage zur siebten Stufe als offene Stelle. Gerade deshalb wird sie hier nicht durch eine pauschale Beschriftung gefüllt.",
      caution: "Nicht „alle Bauern“, nicht „alle Hörigen“ und nicht „alle Unfreien“: Jede dieser Gleichsetzungen würde über den angezeigten Befund hinausgehen."
    }
  };

  const shieldDrawer = byId("shield-drawer");
  document.querySelectorAll("[data-shield]").forEach((button) => {
    button.addEventListener("click", () => {
      const detail = shieldData[button.dataset.shield];
      if (!detail || !shieldDrawer) return;
      document.querySelectorAll("[data-shield]").forEach((item) => item.classList.toggle("is-active", item === button));
      shieldDrawer.innerHTML = `<p class="badge badge--source">${detail.source}</p><h3>${detail.title}</h3><p>${detail.text}</p><p class="drawer-caution"><strong>Grenze der Aussage:</strong> ${detail.caution}</p><a href="#fn-6">Zur Anmerkung 6 und den Prüfhilfen</a>`;
    });
  });

  const axisData = {
    rank: ["Lehnsrang / Heerschild", "Diese Achse fragt nach einer Stellung in einer lehnsrechtlichen Rangbeziehung. Sie liefert keine vollständige Bestimmung von Besitz, Gericht, Freiheit oder sozialem Einfluss."],
    law: ["Rechtsstatus im Landrecht", "Diese Achse verweist auf landrechtliche Kategorien und Rechtsfolgen. Sie kann nicht ohne Weiteres in die Heerschildfolge übersetzt werden."],
    freedom: ["Freiheit / Unfreiheit", "Persönliche Freiheit und Abhängigkeit sind eigenständige Analysefragen. Sie sind weder eine automatisch messbare Skala noch ein Synonym für Wohlstand oder Macht."],
    resources: ["Besitz / Herkunft / Gerichtsstand", "Besitz, Herkunft und Gericht werden bewusst als getrennte Unteraspekte gelesen. Ein einzelner Befund kann keine vollständige soziale Biographie ersetzen."],
    service: ["Herrschaftsbindung / Dienst", "Dienstbindungen, etwa bei Ministerialität, können mit herausgehobenen Funktionen verbunden sein. Die Achse verhindert, dass Bindung und gesellschaftliche Geltung gleichgesetzt werden."]
  };

  const axisExplanation = byId("axis-explanation");
  const setAxis = (axis, node) => {
    const detail = axisData[axis];
    if (!detail || !axisExplanation) return;
    document.querySelectorAll("[data-axis]").forEach((item) => item.classList.toggle("is-active", item === node));
    axisExplanation.innerHTML = `<span class="badge badge--model">Moderne Analysefrage</span><h3>${detail[0]}</h3><p>${detail[1]}</p><p class="drawer-caution"><strong>Vorsicht:</strong> Die Achse ist ein Hilfsmittel der Website, kein überliefertes Diagramm Eikes.</p>`;
  };

  document.querySelectorAll("[data-axis]").forEach((node) => {
    node.addEventListener("click", () => setAxis(node.dataset.axis, node));
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setAxis(node.dataset.axis, node);
      }
    });
  });

  const posterDialog = byId("poster-dialog");
  const sourceDialog = byId("source-dialog");
  const sourceContent = byId("source-dialog-content");
  let lastFocused = null;

  const openDialog = (dialog, invoker) => {
    if (!dialog || typeof dialog.showModal !== "function") return;
    lastFocused = invoker || document.activeElement;
    document.body.classList.add("modal-open");
    dialog.showModal();
    dialog.querySelector("[data-close-dialog]")?.focus();
  };

  const closeDialog = (dialog) => {
    if (!dialog?.open) return;
    dialog.close();
  };

  document.querySelectorAll("[data-open-poster]").forEach((button) => button.addEventListener("click", () => openDialog(posterDialog, button)));
  document.querySelectorAll("[data-close-dialog]").forEach((button) => button.addEventListener("click", () => closeDialog(button.closest("dialog"))));
  [posterDialog, sourceDialog].forEach((dialog) => {
    dialog?.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
    });
    dialog?.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog(dialog);
    });
  });

  const sourceData = {
    swords: ["Landrecht I 1: Zweischwerterlehre", "Im Build liegt keine Bildreproduktion vor. Der Text verweist auf eine lokale OCR-Prüfposition (<code>SS-P006-L007–L017</code>) und auf die im Literaturverzeichnis notierten Editionen. Vor einer Bildintegration werden eine konkrete Datei, Quelle, Edition, Fundstelle und Nutzungsstatus benötigt."],
    freedom: ["Landrecht I 2: drei freie Gruppen", "Im Build liegt keine Bild- oder Seitendatei vor. Die OCR-ID <code>SS-P006-L018–L031</code> ist eine Auffindehilfe für die Kontrolllektüre einer Edition; sie ist keine Ersatzabbildung und keine Behauptung einer vollständigen Lehnrechtsquelle."],
    shields: ["Landrecht I 3: Heerschilde", "Im Build liegt keine Reproduktion der Lübben-Edition und kein Wappenbild vor. Eine künftige Galerie muss eine konkrete Seite belegen und die Lübben-Ausgabe von 1879 als Edition nach älterer Handschrift kennzeichnen, nicht als zeitgenössisches Faksimile."]
  };

  document.querySelectorAll("[data-open-source]").forEach((button) => button.addEventListener("click", () => {
    const detail = sourceData[button.dataset.openSource];
    if (!detail || !sourceContent) return;
    sourceContent.innerHTML = `<span class="badge badge--source">Dokumentierter Fallback</span><h3>${detail[0]}</h3><p>${detail[1]}</p><p class="drawer-caution"><strong>Keine Bildbehauptung:</strong> Die Platzhalterkarte steht für fehlendes, zu prüfendes Material und ist keine simulierte historische Quelle.</p>`;
    openDialog(sourceDialog, button);
  }));

  document.querySelectorAll("[data-print-poster]").forEach((button) => button.addEventListener("click", () => window.print()));
})();
