export default {
  "inspection": {
    "screens": {
      "plant": [
        "Op de werkvloer",
        "Productie en kwaliteit op vier lijnen",
        "Vergelijk planning en productie met het percentage dat direct door de keuring komt. Bekijk onderhoud en gebreken per leverancier."
      ],
      "orders": [
        "Partij zoeken",
        "Orders met voortgang en leverdatum",
        "Filter op lijn en bekijk geblokkeerde orders en keuringen."
      ],
      "failed": [
        "Afkeuring",
        "Klepinspectie met twee afkeuringen",
        "58 van de 60 eenheden voldoen. Het afwijkingsrapport vermeldt order, leverancier en afgekeurd aantal."
      ],
      "defect": [
        "Toewijzen",
        "Oorzaak en beheersmaatregelen",
        "Leg oorzaak en maatregelen vast en wijs het herstel toe met een einddatum."
      ],
      "correct": [
        "Controleren",
        "Voltooid en gecontroleerd werk",
        "Alle verplichte maatregelen moeten zijn gecontroleerd voordat het rapport dicht kan."
      ]
    },
    "lenses": [
      [
        "Productie per lijn",
        "Draaien staat op 84% van het plan en CNC-bewerking op 53%. Filter de orders per lijn."
      ],
      [
        "Machinestatus",
        "10 van de 16 machines draaien. De grafiek onderscheidt onderhoud, stilstand en machines zonder verbinding."
      ]
    ],
    "title": "Kwaliteit bewaken",
    "discipline": "Productie en inspectie",
    "area": [
      "Productie en kwaliteit",
      "Volg afgekeurde aantallen van productieorder tot gecontroleerde herstelmaatregel."
    ],
    "summary": "Vergelijk de productie met de planning en volg een afkeuring tot de controle van de oplossing.",
    "roles": "Planners, inspecteurs en kwaliteitsingenieurs",
    "problem": "Een partij kan de productiedoelstelling halen en toch worden afgekeurd. De fabriek moet de oorzaak en de verantwoordelijke voor het herstel kunnen vinden.",
    "story": "Een afgekeurd onderdeel",
    "insight": "Wanneer is het afgerond?",
    "detail": "Probeer het rapport direct na het herstel en na de controle te sluiten.",
    "heading": "Kwaliteit beoordelen",
    "capability": "Via de productieorder ziet het team wie de afgekeurde partij leverde en wie de volgende stap uitvoert.",
    "application": "Voor het sluiten van een rapport ziet de leidinggevende welk werk nog controle vraagt en welk probleem is opgelost."
  },
  "dispatch": {
    "screens": {
      "field": [
        "Service in beeld",
        "Dagplanning en naderend onderhoud",
        "De klantkaart verbindt bezoeken met apparaten. Het overzicht toont open opdrachten en aankomend onderhoud."
      ],
      "board": [
        "Prioriteren",
        "Werkorders per status en prioriteit",
        "Bekijk spoedwerk op het bord of in de sorteerbare tabel."
      ],
      "week": [
        "Weekplanning",
        "Week per monteur",
        "Vergelijk beschikbare tijden per monteur en week."
      ],
      "schedule": [
        "Inplannen",
        "Tijd, apparaat en taken",
        "Kies klant, apparaat, duur en taken. Overlap bij dezelfde monteur wordt geblokkeerd."
      ],
      "visit": [
        "Op locatie",
        "Gegevens van het bezoek",
        "De monteur ziet serienummer, contactpersoon en taken en werkt de status bij."
      ],
      "report": [
        "Overdracht",
        "Afdrukbaar servicerapport",
        "Het rapport neemt monteur, apparatuur en notities over uit de werkorder."
      ]
    },
    "lenses": [
      [
        "Dagplanning",
        "Eén bezoek heeft nog geen monteur. Vergelijk de vrije uren."
      ],
      [
        "Werkstatus",
        "Bekijk nieuwe en geplande opdrachten en vergelijk prioriteiten."
      ]
    ],
    "title": "Technische dienst",
    "discipline": "Service en planning",
    "area": [
      "Buitendienst",
      "Stem mensen, apparatuur en tijd op locatie af en verwerk de bezoeknotities in een rapport."
    ],
    "summary": "Breng aanvragen, agenda’s van monteurs en servicerapporten samen.",
    "roles": "Planners, monteurs en binnendienst",
    "problem": "Bij spoed wil de planner weten wie tijd heeft, welk apparaat er staat en wat er eerder is gedaan.",
    "story": "Van melding tot rapport",
    "insight": "Past er nog een bezoek bij?",
    "detail": "Om 10:00 duurt de vorige afspraak nog een halfuur. Verschuif de begintijd tot er 90 minuten vrij zijn.",
    "heading": "Bij de volgende melding",
    "capability": "Met het serienummer kan de planner eerder onderhoud opzoeken als een storing terugkeert.",
    "application": "De notities van de monteur vormen het rapport dat kantoor zonder extra navraag kan delen met de klant."
  },
  "receipt": {
    "screens": {
      "stores": [
        "Alle locaties",
        "Waarde, meldingen en voorraadmutaties",
        "Bekijk bestelsignalen en open orders. Bij verplaatsing tussen magazijnen blijft het totaal gelijk."
      ],
      "receive": [
        "36 besteld",
        "Order PO-260057 voor Modena",
        "De 36 hydrauliekslangen zijn nog niet beschikbaar voor verkoop."
      ],
      "twelve": [
        "12 ontvangen",
        "Ontvangst van 12 stuks",
        "Het ontvangen aantal wordt getoetst aan het openstaande aantal."
      ],
      "partial": [
        "24 te leveren",
        "Gedeeltelijke ontvangst",
        "Inkoop volgt de resterende 24 op met behoud van de ontvangsthistorie."
      ],
      "ledger": [
        "Terugzoeken",
        "Bijboeking van 12 stuks in Modena",
        "De mutatie verwijst naar inkooporder PO-260057."
      ],
      "sales": [
        "Reserveren",
        "Verkooporders en reserveringen",
        "Verkoop reserveert voorraad. Verzending verlaagt de fysieke voorraad en heft de reservering op."
      ]
    },
    "lenses": [
      [
        "Voorraadmutaties",
        "Vergelijk in- en uitgaande aantallen en zoek de bijbehorende mutatie."
      ],
      [
        "Waarde per categorie",
        "Filter per locatie voor de verdeling van de voorraadwaarde."
      ]
    ],
    "title": "Voorraad volgen",
    "discipline": "Inkoop en magazijn",
    "area": [
      "Voorraad en inkoop",
      "Stem deelleveringen, magazijnvoorraden en verkoopreserveringen op elkaar af."
    ],
    "summary": "Volg artikelen van de levering door de leverancier tot de reservering voor een klant.",
    "roles": "Inkopers, magazijn en verkoop",
    "problem": "Bij een levering van een derde moet inkoop de rest opvolgen en moet verkoop weten wat beschikbaar is.",
    "story": "Een levering in delen",
    "insight": "Wat kan verkoop toezeggen?",
    "detail": "Trek reserveringen af van de fysieke voorraad. Ook bij verplaatsingen en correcties blijven gereserveerde artikelen beschermd.",
    "heading": "De volgende inkoop",
    "capability": "Vergelijk lage voorraden per magazijn met openstaande leveringen voordat u bijbestelt.",
    "application": "Verplaatsingen tussen vestigingen gebruiken alleen vrije voorraad. Toezeggingen aan klanten blijven beschermd."
  },
  "documents": {
    "screens": {
      "paper": [
        "De werklijst",
        "Werkvoorraad en vervaldata",
        "Scheid openstaande en verwerkte dossiers. Zoek op leverancier, veld of tekst."
      ],
      "inbox": [
        "Ontvangen",
        "Bestanden en controleurs",
        "Filter pdf’s, afbeeldingen en tekst op categorie, status of afwijking."
      ],
      "templates": [
        "Regels",
        "Sjablonen per documentsoort",
        "Een factuur vraagt om het ordernummer, een certificaat om de vervaldatum."
      ],
      "extracted": [
        "Controleren",
        "Velden van factuur 1001",
        "900 plus 198 btw geeft 1.098. Afwijkingen en dubbele nummers blokkeren de goedkeuring."
      ],
      "approve": [
        "Beslissen",
        "Opties voor goedkeuring",
        "Vraag om correctie, motiveer de afwijzing of keur goed. Het besluit blijft bij het document."
      ],
      "expiry": [
        "Verlengen",
        "Overzicht van vervaldata",
        "Koppel een verlopen certificaat aan de vervanger."
      ]
    },
    "lenses": [
      [
        "Besluiten",
        "Vraag om een wijziging, wijs gemotiveerd af of keur goed."
      ],
      [
        "Categorieën",
        "Elk sjabloon bepaalt de velden en controles."
      ]
    ],
    "title": "Dossiers beheren",
    "discipline": "Controle en goedkeuring",
    "area": [
      "Documenten en automatisering",
      "Lees velden uit, controleer bedragen en leg afwijkingen voor. Voor wisselende formaten kunnen we AI inzetten bij de verwerking."
    ],
    "summary": "Zet bestanden om in gecontroleerde dossiers met een werklijst en een overzicht van besluiten.",
    "roles": "Administratie, controleurs en beoordelaars",
    "problem": "Een fout totaal, ontbrekend ordernummer of dubbel factuurnummer moet voor goedkeuring opvallen.",
    "story": "Een document controleren",
    "insight": "En een scan?",
    "detail": "Het sjabloon leest selecteerbare tekst. Voer gescande waarden handmatig in voor dezelfde controles.",
    "heading": "Waar automatisering helpt",
    "capability": "Een sjabloon herkent benoemde waarden in een tekst-pdf. De aandacht kan naar ontbrekende verwijzingen, afwijkende totalen en dubbele nummers.",
    "application": "Via hetzelfde proces controleert de administratie facturen en bewaakt inkoop de geldigheid van leverancierscertificaten."
  },
  "enquiry": {
    "screens": {
      "craft": [
        "In het atelier",
        "Collectie met de kat van het atelier",
        "Na de kennismaking met de maker en de kat volgt de collectie. Op telefoon en computer kan de bezoeker de selectie controleren voor het contact."
      ],
      "craftlist": [
        "Ontdekken",
        "Beeldjes per collectie en karakter",
        "Zoek via een collectie of karakter een kat die aan iemand doet denken."
      ],
      "piece": [
        "Kiezen",
        "Marmalade Siesta met prijs op aanvraag",
        "Kies een aantal en stel een kleur, maat of detail voor."
      ],
      "cart": [
        "Winkelmand",
        "Beeldje met aantal",
        "Verschillende wensen voor hetzelfde ontwerp staan op aparte regels."
      ],
      "letter": [
        "Aanvragen",
        "Selectie, bestemming en datum",
        "Controleer de stukken en geef contactgegevens, bestemming en gewenste datum op. De maker moet prijs, beschikbaarheid en planning nog bevestigen."
      ]
    },
    "lenses": [
      [
        "Selectie voor de maker",
        "Het aantal en de aanwijzingen staan bij elk stuk."
      ],
      [
        "Marmalade Siesta",
        "Vind dit beeldje via de collectie of het karakter."
      ]
    ],
    "title": "CattoCraft",
    "discipline": "Ambacht op bestelling",
    "area": [
      "Bestellen op maat",
      "Bewaar persoonlijke wensen, aantallen en bezorggegevens bij elke aanvraag."
    ],
    "summary": "We ontwierpen CattoCraft om handgemaakte kattenkunst te ontdekken, persoonlijke wensen te beschrijven en een offerte aan te vragen.",
    "roles": "Verzamelaars, cadeaukopers en organisaties",
    "problem": "De collectie bestaat uit kleine series. Een cadeau en een bestelling voor een school vragen soms om andere kleuren, aantallen en levertijden.",
    "story": "Van collectie tot aanvraag",
    "insight": "Twee cadeaus, twee wensen",
    "detail": "Voeg hetzelfde stuk tweemaal toe met verschillende aanwijzingen. Zo blijven de cadeaus herkenbaar. Dit voorbeeld verstuurt geen aanvraag.",
    "heading": "Voor de maker",
    "capability": "Het ontwerp, aantal en de wensen helpen de maker de haalbaarheid te beoordelen voor een offerte.",
    "application": "Bestemming en gewenste datum geven houvast bij de bezorging van cadeaus en groepsbestellingen."
  },
  "interiors": {
    "screens": {
      "casa": [
        "Eerst de kamer",
        "Woonkamer met verwijzing naar de collectie",
        "Via de kamer, ontwerpers en collecties zijn 24 artikelen te ontdekken."
      ],
      "sofas": [
        "Filteren",
        "Banken met materiaal- en kleurfilters",
        "Wissel taal op dezelfde pagina en filter op ontwerper, materiaal, prijs en beschikbaarheid."
      ],
      "finish": [
        "Afwerking",
        "Modulo Sofa in drie uitvoeringen",
        "Vergelijk afwerkingen, afmetingen en onderhoud voordat u kiest of bewaart."
      ],
      "bag": [
        "Winkelmand",
        "Naturel afwerking en standaardbezorging",
        "Pas het aantal per afwerking afzonderlijk aan."
      ],
      "checkout": [
        "Bezorging",
        "Overzicht van contact en levering",
        "Het overzicht blijft zichtbaar bij de controle van gegevens en bezorging. Dit voorbeeld plaatst geen bestelling en verwerkt geen betaling."
      ]
    },
    "lenses": [
      [
        "Naturel afwerking",
        "Elke afwerking van de bank heeft een eigen regel."
      ],
      [
        "Meubels kiezen",
        "Combineer materiaal, prijs en ontwerper of bewaar favorieten."
      ]
    ],
    "title": "Meubels kiezen",
    "discipline": "Meubelwinkel",
    "area": [
      "Digitale handel",
      "Verbind interieurbeelden, uitvoeringen en bezorgkeuzes in een meertalige winkel."
    ],
    "summary": "Ga van een ingerichte kamer naar een afwerking, bewaar favorieten en kies de bezorging.",
    "roles": "Meubelkopers en interieurprofessionals",
    "problem": "Bij een taalwissel of een later bezoek moeten materiaal, kleur en maat van de gekozen bank herkenbaar blijven.",
    "story": "Een kamer inrichten",
    "insight": "Wat verandert het totaal?",
    "detail": "Geef 10% korting en kies spoedbezorging. De korting geldt alleen voor de bank. De bezorgkosten blijven gelijk.",
    "heading": "Bewust kiezen",
    "capability": "Vanuit de ingerichte kamer zijn maten en onderhoudstips bereikbaar. Bewaar favorieten om later te vergelijken.",
    "application": "Aparte vermeldingen voor afwerking, korting en bezorging maken duidelijk wat de prijs omvat."
  }
}
