export default {
  "inspection": {
    "screens": {
      "plant": [
        "In der Fertigung",
        "Ausstoß, Maschinenstatus und Qualität von vier Fertigungslinien",
        "Die Übersicht zeigt Soll- und Ist-Mengen sowie den Anteil der Teile, die beim ersten Mal bestehen. Maschinendetails führen zur Wartungshistorie, Lieferantendaten zu offenen Mängeln."
      ],
      "orders": [
        "Los ermitteln",
        "Fertigungsaufträge mit Planmengen, Fortschritt und Terminen",
        "Die Planung filtert nach Linie, erkennt gesperrte Aufträge und erfasst fertige Stückzahlen. Jeder Auftrag bündelt die zugehörigen Prüfungen und Mängel."
      ],
      "failed": [
        "Fehler eingrenzen",
        "Prüfung von Hydraulikventilen mit zwei abgelehnten Teilen und Berichtsfunktion",
        "Von 60 Ventilbaugruppen bestehen 58 die Prüfung. Zwei werden abgelehnt. Der Abweichungsbericht übernimmt Auftrag, Lieferant und Ausschussmenge."
      ],
      "defect": [
        "Ursache klären",
        "Abweichungsbericht mit Ursache, Sofortmaßnahmen und Bearbeitungsschritten",
        "Das Register umfasst Material-, Maß- und Dokumentationsfehler. Fachkräfte erfassen Sofortmaßnahmen und Ursachen und legen Zuständigkeiten und Fristen fest."
      ],
      "correct": [
        "Wirkung prüfen",
        "Getrennte Anzeige erledigter und geprüfter Maßnahmen",
        "Zu einer erledigten Aufgabe fehlt noch das Prüfergebnis. Erst wenn alle vorgeschriebenen Maßnahmen geprüft sind, lässt sich der Bericht schließen."
      ]
    },
    "lenses": [
      [
        "Produktion je Linie",
        "Die Präzisionsdreherei hat 84 % des Plans erreicht, die CNC-Bearbeitung 53 %. Die Planung kann die Aufträge einer einzelnen Linie herausfiltern."
      ],
      [
        "Maschinenstatus",
        "Zehn von sechzehn Maschinen laufen. Das Diagramm unterscheidet geplante Wartung von Leerlauf und fehlender Verbindung."
      ]
    ],
    "title": "Digitale Fertigung",
    "discipline": "Fertigung und Qualität",
    "area": [
      "Fertigung und Qualität",
      "Verfolgen Sie Fehler bis zu ihrem Ursprung. Fertigungsauftrag, Ausschuss und Korrekturmaßnahmen bleiben bis zur Abschlussprüfung miteinander verknüpft."
    ],
    "summary": "Vergleichen Sie Plan und Ist in der Fertigung und verfolgen Sie einen Fehler bis zur geprüften Korrektur.",
    "roles": "Produktionsplanung, Prüfpersonal und Qualitätssicherung",
    "problem": "Ein Los kann das Mengenziel erreichen und trotzdem die Prüfung nicht bestehen. Das Werk muss Ausschuss einem Auftrag zuordnen und erkennen können, wer den Fehler behebt.",
    "story": "Wenn ein Teil die Prüfung nicht besteht",
    "insight": "Wann ist der Fall erledigt?",
    "detail": "Eine Reparatur kann fertig sein, bevor die Qualitätsprüfung das Ergebnis bestätigt. Versuchen Sie in jedem Schritt, den Bericht zu schließen. So wird die Trennung der beiden Entscheidungen sichtbar.",
    "heading": "Qualität beurteilen",
    "capability": "Über den Fertigungsauftrag findet das Qualitätsteam den Lieferanten einer beanstandeten Charge und die Person, die für den nächsten Schritt zuständig ist.",
    "application": "Vor dem Abschluss eines Berichts sieht die Leitung, welche Maßnahmen noch zu prüfen sind und welche Mängel nachweislich behoben wurden."
  },
  "dispatch": {
    "screens": {
      "field": [
        "Einsätze im Blick",
        "Tagesplan und Status der Serviceaufträge",
        "Die Übersicht zeigt offene Zuweisungen, Tagespläne und fällige Wartungen. Die Kundenakte verbindet Einsätze und Geräte. Angebote haben ein eigenes Verzeichnis."
      ],
      "board": [
        "Priorität prüfen",
        "Auftragstafel nach Bearbeitungsstatus",
        "Anfragen erscheinen als sortierbare Tabelle und auf einer Tafel nach Status. Dringende Aufträge fallen schon vor dem Öffnen auf."
      ],
      "week": [
        "Woche planen",
        "Wochenkalender mit einer Zeile pro Fachkraft",
        "Die Zeilen zeigen, wer wann Zeit hat. Der Wochenwechsel hilft, einen Termin für eine geplante Prüfung zu finden."
      ],
      "schedule": [
        "Termin buchen",
        "Einsatzformular mit Kundendaten, Beginn und Dauer",
        "Nach der Auswahl von Kunde und Gerät folgen Beginn, Dauer und Checkliste. Überschneidungen bei derselben Fachkraft werden blockiert."
      ],
      "visit": [
        "Vor Ort",
        "Arbeitsauftrag mit Gerätedaten und Notizen",
        "Seriennummer, Kontaktperson, Hinweise und Checkliste stehen im Auftrag. Der Außendienst kann dort den Status ändern."
      ],
      "report": [
        "Bericht übergeben",
        "Druckansicht des Serviceberichts",
        "Der Bericht übernimmt Fachkraft, Gerät und Notizen aus dem Einsatz. Der Innendienst kann ihn ohne erneute Eingabe drucken."
      ]
    },
    "lenses": [
      [
        "Heutige Termine",
        "Ein Einsatz ist noch nicht zugewiesen. Die Disposition vergleicht freie Zeiten, bevor sie eine Fachkraft einplant."
      ],
      [
        "Auftragsstatus",
        "Die Übersicht trennt neue Anfragen von geplanten Besuchen. Auf der Auftragstafel lassen sich Prioritäten vergleichen."
      ]
    ],
    "title": "Mobiler Service",
    "discipline": "Außendienst und Einsatzplanung",
    "area": [
      "Außendienst",
      "Planen Sie Einsätze nach Personal, Geräten und Zeit vor Ort. Aus dem Einsatzprotokoll entsteht ein Bericht für den Innendienst."
    ],
    "summary": "Koordinieren Sie Serviceanfragen, Einsatzpläne und Abschlussberichte.",
    "roles": "Disposition, Servicetechnik und Innendienst",
    "problem": "Ein dringender Anruf ändert den Tagesplan. Die Disposition muss wissen, wer Zeit hat, welche Geräte vor Ort stehen und was beim letzten Besuch geschah.",
    "story": "Vom Anruf zum Bericht",
    "insight": "Passt noch ein Einsatz?",
    "detail": "Der neue Termin beginnt um 10 Uhr, eine halbe Stunde vor dem Ende des vorherigen Einsatzes. Verschieben Sie den Beginn, bis volle 90 Minuten frei sind.",
    "heading": "Beim nächsten Anruf",
    "capability": "Die Seriennummer verknüpft die Anlage mit ihrer Wartungshistorie. Tritt eine Störung erneut auf, kann die Einsatzplanung frühere Arbeiten vor der Zuweisung prüfen.",
    "application": "Die Notizen aus dem Einsatz fließen in den Servicebericht ein. Das Büro kann ihn ohne weitere Rückfragen an den Kunden weitergeben."
  },
  "receipt": {
    "screens": {
      "stores": [
        "Alle Standorte",
        "Lagerübersicht mit Bestand, Bewegungen und offenen Bestellungen",
        "Die Übersicht bündelt Bestände, Nachbestellhinweise und offene Aufträge je Lager. Umlagerungen ändern die Verteilung, die Gesamtmenge bleibt gleich."
      ],
      "receive": [
        "36 bestellt",
        "Bestellung über 36 Schläuche für Modena",
        "Die Bestellung nennt Lieferant und Ziellager. Da die gesamte Menge aussteht, lässt sich noch keiner dieser Schläuche für einen Verkauf reservieren."
      ],
      "twelve": [
        "12 geliefert",
        "Teileingang von zwölf Stück",
        "Das Lager erfasst nur die eingetroffenen Stücke. Vor der Annahme prüft das System die noch offene Bestellmenge."
      ],
      "partial": [
        "24 ausstehend",
        "Aktualisierte Bestellung nach dem ersten Eingang",
        "Der Einkauf sieht die Restmenge in der Bestellung. Der erste Eingang bleibt auch nach der nächsten Lieferung im Verlauf sichtbar."
      ],
      "ledger": [
        "Eingang verfolgen",
        "Buchungsjournal mit Bestellreferenz",
        "Das Journal weist für Modena einen Zugang von 12 Stück aus. Eine Referenz verbindet ihn mit der Bestellung."
      ],
      "sales": [
        "Ware reservieren",
        "Verkaufsaufträge mit Bearbeitungsstatus",
        "Die Bestätigung reserviert die Ware. Der Versand verringert den Bestand und hebt die Reservierung auf. Der Abschluss ändert die Menge nicht mehr."
      ]
    },
    "lenses": [
      [
        "Warenbewegungen",
        "Vergleichen Sie Zu- und Abgänge und suchen Sie die zugehörige Buchung im Journal."
      ],
      [
        "Bestandsstruktur",
        "Das Diagramm zeigt den Warenwert nach Kategorie. Der Standortfilter grenzt die Ansicht auf ein Lager ein."
      ]
    ],
    "title": "Lager & Einkauf",
    "discipline": "Bestand und Beschaffung",
    "area": [
      "Lager und Einkauf",
      "Stimmen Sie Bestellungen, Bestände und Verkaufszusagen auch bei Teillieferungen und reservierter Ware ab."
    ],
    "summary": "Verfolgen Sie Waren vom Eingang über den Lagerbestand bis zur Reservierung für einen Kunden.",
    "roles": "Einkauf, Lager und Vertrieb",
    "problem": "Nur ein Drittel der Bestellung trifft ein. Der Einkauf muss nachfassen, das Lager braucht genaue Mengen und der Vertrieb muss wissen, was er zusagen kann.",
    "story": "Eine Lieferung in zwei Teilen",
    "insight": "Was ist noch verfügbar?",
    "detail": "Vom tatsächlichen Bestand gehen die Reservierungen ab. Diese Regel schützt zugesagte Mengen auch bei Umlagerungen und Bestandskorrekturen.",
    "heading": "Den Einkauf planen",
    "capability": "Vor einer Bestellung kann der Einkauf niedrige Bestände je Lager mit ausstehenden Lieferungen abgleichen.",
    "application": "Für Umlagerungen steht nur die freie Menge zur Verfügung. Bereits zugesagte Ware bleibt für Kunden reserviert."
  },
  "documents": {
    "screens": {
      "paper": [
        "Die Prüfstelle",
        "Dokumentenmenge, Kategorien, Bearbeitungsverlauf und Fristen",
        "Die Übersicht trennt offene Entscheidungen von bearbeiteten Dokumenten. Die Suche erfasst Lieferantennamen, ausgelesene Felder und Dokumenttexte."
      ],
      "inbox": [
        "Datei empfangen",
        "Posteingang mit Filtern und Prüffällen",
        "Der Eingang nimmt PDFs, Textdateien und Bilder an. Das Team filtert nach Kategorie, Status oder Prüffehler."
      ],
      "templates": [
        "Regeln wählen",
        "Vorlagen für Rechnungen, Zertifikate und weitere Dokumente",
        "Die Vorlage definiert Feldnamen, Datentypen und Pflichtangaben. Eine Rechnung braucht einen Bestellbezug, ein Zertifikat ein Ablaufdatum."
      ],
      "extracted": [
        "Beträge prüfen",
        "Rechnungstext neben den erkannten Feldern",
        "Zum Nettobetrag von 900 kommen 198 Steuer. Die Summe muss 1.098 ergeben. Eine doppelte Rechnungsnummer oder eine falsche Summe blockiert die Freigabe."
      ],
      "approve": [
        "Entscheidung treffen",
        "Freigabeliste mit Korrektur und Ablehnung",
        "Die zuständige Person kann eine Korrektur anfordern, eine Ablehnung begründen oder die Rechnung freigeben. Alle Entscheidungen bleiben am Dokument nachvollziehbar."
      ],
      "expiry": [
        "Fristen verfolgen",
        "Abgelaufene Zertifikate und anstehende Verlängerungen",
        "Die Fristenansicht zeigt abgelaufene Zertifikate und bevorstehende Verlängerungen. Eine Referenz verbindet das alte Dokument mit seinem Nachfolger."
      ]
    },
    "lenses": [
      [
        "Freigabeoptionen",
        "Verantwortliche können Korrekturen anfordern, eine Ablehnung begründen oder das Dokument freigeben."
      ],
      [
        "Dokumentarten",
        "Jede Kategorie hat eigene Felder und Prüfungen. Die Vorlage bestimmt, was bestätigt werden muss."
      ]
    ],
    "title": "Digitale Akten",
    "discipline": "Dokumente und Freigaben",
    "area": [
      "Dokumente und Automatisierung",
      "Erfassen Sie Felder, prüfen Sie Zahlen und leiten Sie Abweichungen zur Prüfung weiter. Wo feste Vorlagen nicht ausreichen, entwickeln wir auch KI-gestützte Lösungen."
    ],
    "summary": "Aus eingehenden Dateien werden geprüfte Datensätze mit Warteschlange und nachvollziehbaren Freigaben.",
    "roles": "Buchhaltung, Prüfer und Freigabeverantwortliche",
    "problem": "Eine Rechnung kann eine falsche Summe, einen fehlenden Bestellbezug oder eine doppelte Nummer enthalten. Solche Fehler müssen vor der Freigabe auffallen.",
    "story": "Ein Dokument prüfen",
    "insight": "Was passiert mit einem Scan?",
    "detail": "Vorlagen erkennen Feldnamen im auswählbaren Text. Bei einem Scan gibt ein Mensch die Werte ein. Danach durchlaufen beide Fälle dieselben Prüfungen.",
    "heading": "Sinnvoll automatisieren",
    "capability": "Eine Vorlage erkennt beschriftete Werte in Text-PDFs. Bei der Prüfung stehen fehlende Verweise, abweichende Summen und mögliche Dubletten im Mittelpunkt.",
    "application": "Im selben Prüfverfahren kontrolliert die Buchhaltung Rechnungsbeträge und der Einkauf die Gültigkeit von Lieferantenzertifikaten."
  },
  "enquiry": {
    "screens": {
      "craft": [
        "In der Werkstatt",
        "Illustrierter Einstieg in die Kollektion mit der Werkstattkatze",
        "Die Website stellt die Werkstatt und ihre Katze vor. Auf dem Smartphone wie am großen Bildschirm führt der Weg von der Geschichte zur Kollektion und vor der Kontaktaufnahme zur Übersicht der Auswahl."
      ],
      "craftlist": [
        "Kollektion ansehen",
        "Katzenfiguren mit Katalogfiltern",
        "Über die Kollektion oder den Charakter finden Besucher eine Katze, die sie an jemanden erinnert."
      ],
      "piece": [
        "Stück auswählen",
        "Marmalade Siesta mit Menge und Hinweisfeld",
        "Bei Marmalade Siesta lässt sich die Stückzahl wählen und ein Wunsch zur Farbe, Größe oder Ausführung hinterlassen."
      ],
      "cart": [
        "Details behalten",
        "Warenkorb mit Artikel und persönlichen Hinweisen",
        "Menge und Hinweis gehören zum jeweiligen Stück. Verschiedene Wünsche zum selben Modell erscheinen in getrennten Positionen."
      ],
      "letter": [
        "Anfrage vorbereiten",
        "Auswahl und Anfrageformular",
        "Nach der Prüfung folgen Kontaktdaten, Lieferort und Wunschtermin. Verfügbarkeit, Preis und Zeitrahmen sind mit der Werkstatt abzustimmen."
      ]
    },
    "lenses": [
      [
        "Auswahl für die Werkstatt",
        "Im Warenkorb stehen Menge und besondere Wünsche direkt beim ausgewählten Stück."
      ],
      [
        "Marmalade Siesta",
        "Marmalade Siesta lässt sich über die Kollektion oder den Charakter der Katze finden."
      ]
    ],
    "title": "CattoCraft",
    "discipline": "Individuelle Bestellungen",
    "area": [
      "Sonderanfertigungen",
      "Übernehmen Sie Wünsche, Mengen und Lieferanforderungen direkt in die Anfrage für eine Maßanfertigung."
    ],
    "summary": "Für CattoCraft haben wir eine Website für handgefertigte Katzenkunst gestaltet. Besucher können die Kollektion erkunden, persönliche Wünsche beschreiben und ein Angebot anfragen.",
    "roles": "Sammler, Geschenksuchende und Organisationen",
    "problem": "Die Kollektion zeigt Kunsthandwerk in kleinen Serien. Bei einem persönlichen Geschenk und einer Bestellung für eine Schule unterscheiden sich oft Farben, Stückzahlen und Lieferzeiten.",
    "story": "Vom Stöbern zur Anfrage",
    "insight": "Zwei Geschenke, zwei Wünsche",
    "detail": "Fügen Sie dasselbe Stück zweimal mit unterschiedlichen Hinweisen hinzu. So lassen sich die Geschenke auseinanderhalten. Dieses Beispiel versendet keine Anfrage.",
    "heading": "Eine klare Anfrage",
    "capability": "Modell, Menge und Sonderwünsche stehen in einer Anfrage. So kann die Werkstatt die Machbarkeit vor der Angebotserstellung prüfen.",
    "application": "Zielort und Wunschtermin erleichtern die Absprache zur Lieferung, besonders bei Geschenken und Sammelbestellungen."
  },
  "interiors": {
    "screens": {
      "casa": [
        "Der Raum zuerst",
        "Italienische Startseite mit eingerichtetem Wohnraum",
        "Verknüpfungen im Raum, Designerprofile und Kollektionen erschließen die 24 Stücke des Katalogs."
      ],
      "sofas": [
        "Auswahl eingrenzen",
        "Sofakatalog mit Suchfiltern",
        "Auf derselben Seite lässt sich die Sprache wechseln und nach Designer, Material, Preis und Verfügbarkeit filtern."
      ],
      "finish": [
        "Ausführung wählen",
        "Sofa Modulo mit drei Ausführungen und Bildergalerie",
        "Das Sofa Modulo gibt es in drei Ausführungen. Bilder, Maße und Pflegehinweise helfen bei der Auswahl. Die Variante lässt sich wählen oder als Favorit merken."
      ],
      "bag": [
        "Variante behalten",
        "Warenkorb mit dem Sofa in Natur",
        "Der Warenkorb erkennt das Sofa anhand von Produkt und Ausführung. Eine andere Ausführung erhält eine eigene Position, die sich separat anpassen lässt."
      ],
      "checkout": [
        "Lieferung prüfen",
        "Kontakt, Lieferung und Bestellübersicht",
        "Die Übersicht bleibt während der Prüfung der Kontaktdaten und der Lieferauswahl sichtbar. Dieses Beispiel löst weder Bestellung noch Zahlung aus."
      ]
    },
    "lenses": [
      [
        "Eine bestimmte Ausführung",
        "Gewählt ist die Ausführung Natur. Andere Ausführungen desselben Sofas erscheinen in getrennten Positionen."
      ],
      [
        "Die Möbelauswahl",
        "Kombinieren Sie Material, Preis und Designer oder merken Sie sich ein Lieblingsstück für später."
      ]
    ],
    "title": "Raum & Möbel",
    "discipline": "Möbelmarktplatz",
    "area": [
      "Digitaler Handel",
      "Verbinden Sie redaktionelle Inhalte, Produktvarianten und Lieferregeln zu einem mehrsprachigen Einkaufserlebnis."
    ],
    "summary": "Vom eingerichteten Raum zur passenden Oberfläche, zur gespeicherten Auswahl und zur Lieferart.",
    "roles": "Möbelkäufer und Designinteressierte",
    "problem": "Ein Möbelstück fällt im Raum auf. Beim Kauf zählen Material, Farbe und Maße. Diese Auswahl muss beim Sprachwechsel und bei der Rückkehr zur Merkliste erhalten bleiben.",
    "story": "Einen Raum einrichten",
    "insight": "Was ändert den Preis?",
    "detail": "Wenden Sie 10 % Rabatt an und wählen Sie den Expressversand. Der Rabatt gilt nur für das Sofa. Die Versandkosten bleiben gleich.",
    "heading": "Möbel vergleichen",
    "capability": "Vom eingerichteten Raum geht es zu Maßen und Pflegehinweisen. Favoriten lassen sich für einen späteren Vergleich vormerken.",
    "application": "Ausführung, Rabatt und Lieferkosten sind einzeln ausgewiesen. So ist ersichtlich, was der Preis umfasst."
  }
}
