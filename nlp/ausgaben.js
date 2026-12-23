// Erzeugt mit: node nlp/werkzeug/zellen.mjs --schreiben
window.NLP_AUSGABEN = {
 "tok-naiv": [
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "Leerzeichen: text.split()",
    "werte": [
     [
      "Am",
      false
     ],
     [
      "1.7.2018",
      false
     ],
     [
      "stand's",
      false
     ],
     [
      "fest:",
      false
     ],
     [
      "Der",
      false
     ],
     [
      "Naumburger",
      false
     ],
     [
      "Dom",
      false
     ],
     [
      "ist",
      false
     ],
     [
      "Welterbe!",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "Wortzeichen: \\w+",
    "werte": [
     [
      "Am",
      false
     ],
     [
      "1",
      false
     ],
     [
      "7",
      false
     ],
     [
      "2018",
      false
     ],
     [
      "stand",
      false
     ],
     [
      "s",
      false
     ],
     [
      "fest",
      false
     ],
     [
      "Der",
      false
     ],
     [
      "Naumburger",
      false
     ],
     [
      "Dom",
      false
     ],
     [
      "ist",
      false
     ],
     [
      "Welterbe",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "Einzelne Zeichen",
    "werte": [
     [
      "N",
      false
     ],
     [
      "a",
      false
     ],
     [
      "u",
      false
     ],
     [
      "m",
      false
     ],
     [
      "b",
      false
     ],
     [
      "u",
      false
     ],
     [
      "r",
      false
     ],
     [
      "g",
      false
     ],
     [
      "e",
      false
     ],
     [
      "r",
      false
     ],
     [
      " ",
      false
     ],
     [
      "D",
      false
     ],
     [
      "o",
      false
     ],
     [
      "m",
      false
     ]
    ]
   }
  }
 ],
 "tok-regex": [
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "tokenisiere(satz)",
    "werte": [
     [
      "Prof.",
      false
     ],
     [
      "Meyer",
      false
     ],
     [
      "läuft",
      false
     ],
     [
      "z. B.",
      false
     ],
     [
      "3,5",
      false
     ],
     [
      "km",
      false
     ],
     [
      "auf",
      false
     ],
     [
      "dem",
      false
     ],
     [
      "Saale-Radweg",
      false
     ],
     [
      ",",
      false
     ],
     [
      "siehe",
      false
     ],
     [
      "https://example.org/weg",
      false
     ],
     [
      ".",
      false
     ]
    ]
   }
  },
  {
   "typ": "text",
   "daten": "Tokens: 5 | Types: 4\n"
  }
 ],
 "tok-saetze": [
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "Naiv: nach jedem Punkt trennen",
    "werte": [
     [
      "Dr.",
      false
     ],
     [
      "Meyer kam am 3.",
      false
     ],
     [
      "Mai nach Jena.",
      false
     ],
     [
      "Er blieb ca.",
      false
     ],
     [
      "zwei Wochen.",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "Mit Tokenisierer: Abkürzungen bleiben ganz",
    "werte": [
     [
      "Dr. Meyer kam am 3 .",
      false
     ],
     [
      "Mai nach Jena .",
      false
     ],
     [
      "Er blieb ca. zwei Wochen .",
      false
     ]
    ]
   }
  }
 ],
 "tok-unicode": [
  {
   "typ": "text",
   "daten": "Häuser Häuser gleich? False\nnach NFC gleich? True\n"
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "tabelle",
    "kopf": [
     "Text",
     "Zeichen",
     "Bytes",
     "UTF-8 (hex)"
    ],
    "werte": [
     [
      "Haus",
      "4",
      "4",
      "48 61 75 73"
     ],
     [
      "Häuser",
      "6",
      "7",
      "48 c3 a4 75 73 65 72"
     ],
     [
      "Straße",
      "6",
      "7",
      "53 74 72 61 c3 9f 65"
     ],
     [
      "€",
      "1",
      "3",
      "e2 82 ac"
     ],
     [
      "👍",
      "1",
      "4",
      "f0 9f 91 8d"
     ]
    ]
   }
  }
 ],
 "bpe-training": [
  {
   "typ": "bild",
   "daten": {
    "typ": "tabelle",
    "kopf": [
     "Schritt",
     "Paar",
     "Anzahl",
     "naumburg danach"
    ],
    "werte": [
     [
      "1",
      "r + g",
      "17",
      "n a u m b u rg"
     ],
     [
      "2",
      "b + u",
      "14",
      "n a u m bu rg"
     ],
     [
      "3",
      "bu + rg",
      "14",
      "n a u m burg"
     ],
     [
      "4",
      "e + n",
      "5",
      "n a u m burg"
     ],
     [
      "5",
      "n + a",
      "4",
      "na u m burg"
     ],
     [
      "6",
      "na + u",
      "4",
      "nau m burg"
     ],
     [
      "7",
      "nau + m",
      "4",
      "naum burg"
     ],
     [
      "8",
      "naum + burg",
      "4",
      "naumburg"
     ]
    ]
   }
  }
 ],
 "bpe-anwenden": [
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "naumburg",
    "werte": [
     [
      "naumburg",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "freyburg",
    "werte": [
     [
      "f",
      false
     ],
     [
      "r",
      false
     ],
     [
      "e",
      false
     ],
     [
      "y",
      false
     ],
     [
      "burg",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "burgenbau",
    "werte": [
     [
      "burg",
      false
     ],
     [
      "en",
      false
     ],
     [
      "b",
      false
     ],
     [
      "a",
      false
     ],
     [
      "u",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "dom",
    "werte": [
     [
      "d",
      false
     ],
     [
      "o",
      false
     ],
     [
      "m",
      false
     ]
    ]
   }
  }
 ],
 "stop-haeufig": [
  {
   "typ": "bild",
   "daten": {
    "typ": "balken",
    "titel": "Häufigste Wörter der Sammlung",
    "werte": [
     [
      "die",
      4
     ],
     [
      "der",
      3
     ],
     [
      "im",
      2
     ],
     [
      "mittelalter",
      2
     ],
     [
      "stadt",
      2
     ],
     [
      "einen",
      2
     ],
     [
      "aus",
      2
     ],
     [
      "und",
      2
     ],
     [
      "kirche",
      2
     ],
     [
      "das",
      1
     ],
     [
      "alte",
      1
     ],
     [
      "haus",
      1
     ]
    ]
   }
  }
 ],
 "stop-filter": [
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "4 von 9 Tokens entfernt",
    "werte": [
     [
      "Das",
      true
     ],
     [
      "alte",
      false
     ],
     [
      "Haus",
      false
     ],
     [
      "am",
      true
     ],
     [
      "Markt",
      false
     ],
     [
      "wurde",
      true
     ],
     [
      "im",
      true
     ],
     [
      "Mittelalter",
      false
     ],
     [
      "gebaut",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "3 von 5 Tokens entfernt",
    "werte": [
     [
      "Das",
      true
     ],
     [
      "Buch",
      false
     ],
     [
      "ist",
      true
     ],
     [
      "nicht",
      true
     ],
     [
      "gut",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "3 von 3 Tokens entfernt",
    "werte": [
     [
      "Wer",
      true
     ],
     [
      "war",
      true
     ],
     [
      "das",
      true
     ]
    ]
   }
  }
 ],
 "stop-idf": [
  {
   "typ": "bild",
   "daten": {
    "typ": "balken",
    "titel": "idf(t)",
    "werte": [
     [
      "die",
      0.693
     ],
     [
      "der",
      1.099
     ],
     [
      "und",
      1.099
     ],
     [
      "stadt",
      1.099
     ],
     [
      "kirche",
      1.099
     ],
     [
      "saale",
      1.792
     ]
    ]
   }
  }
 ],
 "stem-naiv": [
  {
   "typ": "bild",
   "daten": {
    "typ": "tabelle",
    "kopf": [
     "Wort",
     "Stamm"
    ],
    "werte": [
     [
      "Kirche",
      "kirch"
     ],
     [
      "Kirchen",
      "kirch"
     ],
     [
      "Haus",
      "hau"
     ],
     [
      "Häuser",
      "häus"
     ],
     [
      "Brief",
      "brief"
     ],
     [
      "Briefes",
      "brief"
     ],
     [
      "Messer",
      "mess"
     ],
     [
      "messen",
      "mess"
     ]
    ]
   }
  }
 ],
 "stem-snowball": [
  {
   "typ": "bild",
   "daten": {
    "typ": "tabelle",
    "kopf": [
     "Wort",
     "Stamm"
    ],
    "werte": [
     [
      "Haus",
      "haus"
     ],
     [
      "Häuser",
      "haus"
     ],
     [
      "Hauses",
      "haus"
     ],
     [
      "Kirche",
      "kirch"
     ],
     [
      "Kirchen",
      "kirch"
     ],
     [
      "Urkunde",
      "urkund"
     ],
     [
      "Urkunden",
      "urkund"
     ],
     [
      "Zeitung",
      "zeitung"
     ],
     [
      "Freundlichkeit",
      "freundlich"
     ],
     [
      "Messer",
      "mess"
     ],
     [
      "messen",
      "mess"
     ],
     [
      "gehen",
      "geh"
     ],
     [
      "ging",
      "ging"
     ]
    ]
   }
  }
 ],
 "lemma": [
  {
   "typ": "bild",
   "daten": {
    "typ": "tabelle",
    "kopf": [
     "Token",
     "Stamm",
     "Lemma"
    ],
    "werte": [
     [
      "Sie",
      "sie",
      "Sie"
     ],
     [
      "sucht",
      "sucht",
      "suchen"
     ],
     [
      "Hilfe",
      "hilf",
      "Hilfe"
     ],
     [
      "gegen",
      "geg",
      "gegen"
     ],
     [
      "die",
      "die",
      "die"
     ],
     [
      "Sucht",
      "sucht",
      "Sucht"
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "tabelle",
    "kopf": [
     "Token",
     "Stamm",
     "Lemma"
    ],
    "werte": [
     [
      "Der",
      "der",
      "Der"
     ],
     [
      "arme",
      "arm",
      "arm"
     ],
     [
      "Hund",
      "hund",
      "Hund"
     ],
     [
      "hob",
      "hob",
      "hob"
     ],
     [
      "die",
      "die",
      "die"
     ],
     [
      "Arme",
      "arm",
      "Arm"
     ]
    ]
   }
  }
 ],
 "pipe": [
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "Wörter ohne Stoppwörter",
    "werte": [
     [
      "viele",
      false
     ],
     [
      "häuser",
      false
     ],
     [
      "stadt",
      false
     ],
     [
      "keller",
      false
     ],
     [
      "stein",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "Stämme",
    "werte": [
     [
      "viel",
      false
     ],
     [
      "haus",
      false
     ],
     [
      "stadt",
      false
     ],
     [
      "kell",
      false
     ],
     [
      "stein",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "Lemmata",
    "werte": [
     [
      "viel",
      false
     ],
     [
      "Haus",
      false
     ],
     [
      "Stadt",
      false
     ],
     [
      "Keller",
      false
     ],
     [
      "Stein",
      false
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "balken",
    "titel": "Verschiedene Terme in der Sammlung",
    "werte": [
     [
      "nur Tokens",
      43
     ],
     [
      "ohne Stoppwörter",
      26
     ],
     [
      "mit Stemming",
      22
     ],
     [
      "mit Lemmata",
      22
     ]
    ]
   }
  }
 ],
 "ir-index": [
  {
   "typ": "bild",
   "daten": {
    "typ": "tabelle",
    "kopf": [
     "Term",
     "Dokumente"
    ],
    "werte": [
     [
      "haus",
      "d1, d2, d4"
     ],
     [
      "kirch",
      "d4, d6"
     ],
     [
      "brief",
      "d3, d6"
     ],
     [
      "urkund",
      "d3, d4"
     ],
     [
      "stadt",
      "d2, d5"
     ]
    ]
   }
  }
 ],
 "ir-bm25": [
  {
   "typ": "bild",
   "daten": {
    "typ": "balken",
    "titel": "„Häuser im Mittelalter“ mit form='wort'",
    "werte": [
     [
      "d2: Viele Häuser der Stadt haben einen…",
      1.519
     ],
     [
      "d1: Das alte Haus am Markt wurde im Mi…",
      1.015
     ],
     [
      "d3: Im Archiv liegen Briefe und Urkund…",
      1.015
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "balken",
    "titel": "„Häuser im Mittelalter“ mit form='stamm'",
    "werte": [
     [
      "d1: Das alte Haus am Markt wurde im Mi…",
      1.699
     ],
     [
      "d3: Im Archiv liegen Briefe und Urkund…",
      1.015
     ],
     [
      "d2: Viele Häuser der Stadt haben einen…",
      0.684
     ],
     [
      "d4: Die Urkunde nennt den Bau einer Ki…",
      0.684
     ]
    ]
   }
  }
 ],
 "ml-bayes": [
  {
   "typ": "bild",
   "daten": {
    "typ": "balken",
    "titel": "P(positiv) für „nicht gut gemacht“",
    "werte": [
     [
      "mit allen Wörtern",
      0.375
     ],
     [
      "ohne Stoppwörter",
      0.708
     ]
    ]
   }
  }
 ],
 "llm-ids": [
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "naumburg",
    "werte": [
     [
      "naumburg",
      false
     ]
    ]
   }
  },
  {
   "typ": "text",
   "daten": "[17] -> naumburg\n"
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "bergen",
    "werte": [
     [
      "b",
      false
     ],
     [
      "e",
      false
     ],
     [
      "rg",
      false
     ],
     [
      "en",
      false
     ]
    ]
   }
  },
  {
   "typ": "text",
   "daten": "[2, 3, 10, 13] -> bergen\n"
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "freyburg",
    "werte": [
     [
      "f",
      false
     ],
     [
      "r",
      false
     ],
     [
      "e",
      false
     ],
     [
      "y",
      false
     ],
     [
      "burg",
      false
     ]
    ]
   }
  },
  {
   "typ": "text",
   "daten": "[0, 7, 3, 0, 12] -> <unk>re<unk>burg\n"
  }
 ],
 "llm-bigramm": [
  {
   "typ": "bild",
   "daten": {
    "typ": "balken",
    "titel": "P(nächstes Token | „die“)",
    "werte": [
     [
      "urkunde",
      0.25
     ],
     [
      "stadt",
      0.25
     ],
     [
      "archivarin",
      0.25
     ],
     [
      "kirche",
      0.25
     ]
    ]
   }
  },
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "Immer das wahrscheinlichste Token",
    "werte": [
     [
      "die",
      false
     ],
     [
      "urkunde",
      false
     ],
     [
      "nennt",
      false
     ],
     [
      "den",
      false
     ],
     [
      "bau",
      false
     ],
     [
      "einer",
      false
     ],
     [
      "kirche",
      false
     ],
     [
      "und",
      false
     ],
     [
      "urkunden",
      false
     ],
     [
      "aus",
      false
     ],
     [
      "stein",
      false
     ]
    ]
   }
  }
 ],
 "dh-norm": [
  {
   "typ": "bild",
   "daten": {
    "typ": "tabelle",
    "kopf": [
     "Quelle",
     "normalisiert"
    ],
    "werte": [
     [
      "Vnd",
      "Und"
     ],
     [
      "Theil",
      "Teil"
     ],
     [
      "bey",
      "bei"
     ],
     [
      "Thurm",
      "Turm"
     ],
     [
      "seyn",
      "sein"
     ],
     [
      "Theater",
      "Teater"
     ]
    ]
   }
  }
 ],
 "dh-kwic": [
  {
   "typ": "bild",
   "daten": {
    "typ": "tabelle",
    "kopf": [
     "Dok.",
     "davor",
     "Treffer",
     "danach"
    ],
    "werte": [
     [
      "d1",
      "Das alte",
      "Haus",
      "am Markt wurde"
     ],
     [
      "d2",
      "Viele",
      "Häuser",
      "der Stadt haben"
     ],
     [
      "d4",
      "Kirche und eines",
      "Hauses",
      ""
     ]
    ]
   }
  }
 ],
 "aufgabe-1": [
  {
   "typ": "text",
   "daten": "Noch nicht: erwartet 0.8, bekommen 0\n"
  }
 ],
 "aufgabe-2": [
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "",
    "werte": [
     [
      "Buch",
      false
     ],
     [
      "gut",
      false
     ]
    ]
   }
  },
  {
   "typ": "text",
   "daten": "Noch nicht: „nicht“ fehlt.\n"
  }
 ],
 "aufgabe-3": [
  {
   "typ": "bild",
   "daten": {
    "typ": "chips",
    "titel": "",
    "werte": [
     [
      "Am",
      false
     ],
     [
      "3",
      false
     ],
     [
      ".",
      false
     ],
     [
      "Mai",
      false
     ],
     [
      "begann",
      false
     ],
     [
      "der",
      false
     ],
     [
      "Bau",
      false
     ],
     [
      ".",
      false
     ],
     [
      "Er",
      false
     ],
     [
      "endete",
      false
     ],
     [
      "1250",
      false
     ],
     [
      ".",
      false
     ]
    ]
   }
  },
  {
   "typ": "text",
   "daten": "Noch nicht: „3.“ soll ein Token sein, „1250“ und „.“ zwei.\n"
  }
 ]
};
