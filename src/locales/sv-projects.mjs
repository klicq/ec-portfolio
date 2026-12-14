export default {
  "inspection": {
    "screens": {
      "plant": [
        "I fabriken",
        "Produktion och kvalitet på fyra linjer",
        "Jämför plan och utfall med andelen godkända vid första kontrollen. Se underhåll och öppna fel per leverantör."
      ],
      "orders": [
        "Hitta partiet",
        "Order med utfall och slutdatum",
        "Filtrera på linje och granska pausade order och kontroller."
      ],
      "failed": [
        "Avgränsa felet",
        "Ventilkontroll med två underkända enheter",
        "58 av 60 enheter godkänns. Avvikelserapporten får med order, leverantör och underkänt antal."
      ],
      "defect": [
        "Fördela ansvar",
        "Orsak och begränsningsåtgärder",
        "Ange orsak och omedelbara åtgärder samt ansvarig och tidsfrist."
      ],
      "correct": [
        "Kontrollera",
        "Utfört och kontrollerat arbete",
        "Alla obligatoriska åtgärder måste kontrolleras innan rapporten stängs."
      ]
    },
    "lenses": [
      [
        "Produktion per linje",
        "Precisionssvarvningen når 84 % av planen och CNC-bearbetningen 53 %. Filtrera order per linje."
      ],
      [
        "Maskinstatus",
        "10 av 16 maskiner körs. Diagrammet skiljer på underhåll, stillestånd och frånkopplade maskiner."
      ]
    ],
    "title": "Kvalitet i fokus",
    "discipline": "Produktion och kontroll",
    "area": [
      "Tillverkning och kvalitet",
      "Knyt kasserat antal till order och åtgärder tills resultatet har kontrollerats."
    ],
    "summary": "Jämför produktionen med planen och följ ett fel till verifierad åtgärd.",
    "roles": "Produktionsplanerare, kontrollanter och kvalitetsingenjörer",
    "problem": "Ett parti kan nå produktionsmålet men ändå underkännas. Fabriken behöver spåra felet och fördela ansvaret.",
    "story": "När en del underkänns",
    "insight": "När är arbetet klart?",
    "detail": "Prova att stänga rapporten direkt efter reparationen och sedan efter kontrollen.",
    "heading": "Inför kvalitetsmötet",
    "capability": "Från tillverkningsordern hittar teamet leverantören av det underkända partiet och den som ansvarar för nästa åtgärd.",
    "application": "Innan rapporten stängs ser arbetsledaren vilka åtgärder som väntar på kontroll och vilka fel som är avhjälpta."
  },
  "dispatch": {
    "screens": {
      "field": [
        "Dagens service",
        "Dagens besök och kommande underhåll",
        "Översikten visar lediga uppdrag och underhållsbehov. Kundkortet knyter besök till utrustning."
      ],
      "board": [
        "Prioritera",
        "Arbetsorder per status och prioritet",
        "Se akuta jobb i tabellen eller på tavlan."
      ],
      "week": [
        "Planera veckan",
        "Veckoschema per tekniker",
        "Jämför lediga tider mellan personer och veckor."
      ],
      "schedule": [
        "Boka",
        "Tid, utrustning och uppgifter",
        "Välj kund, utrustning, tidsåtgång och uppgifter. Dubbelbokningar för samma tekniker stoppas."
      ],
      "visit": [
        "På plats",
        "Uppgifter om besöket",
        "Teknikern ser serienummer, kontaktperson och checklista och uppdaterar status."
      ],
      "report": [
        "Rapportera",
        "Utskrivbar servicerapport",
        "Rapporten hämtar tekniker, utrustning och anteckningar från besöket."
      ]
    },
    "lenses": [
      [
        "Dagens schema",
        "Ett besök saknar tekniker. Jämför lediga tider."
      ],
      [
        "Ärendestatus",
        "Skilj nya uppdrag från bokade besök och jämför prioritet."
      ]
    ],
    "title": "Mobil service",
    "discipline": "Service och planering",
    "area": [
      "Fältservice",
      "Samordna personal, utrustning och tid på plats och använd besöksanteckningarna i rapporten."
    ],
    "summary": "Samla serviceärenden, teknikernas scheman och rapporter från besöken.",
    "roles": "Planerare, tekniker och administratörer",
    "problem": "Ett akut ärende kräver besked om vem som är ledig, vilken utrustning kunden har och vad som gjordes senast.",
    "story": "Från samtal till rapport",
    "insight": "Ryms ett besök till?",
    "detail": "Klockan 10:00 återstår en halvtimme av förra besöket. Flytta starten tills 90 minuter är lediga.",
    "heading": "Vid nästa samtal",
    "capability": "Om felet återkommer kan planeraren hitta tidigare service via serienumret innan en tekniker utses.",
    "application": "Teknikerns anteckningar blir underlag för rapporten som kontoret kan lämna till kunden utan att fråga igen."
  },
  "receipt": {
    "screens": {
      "stores": [
        "Alla lager",
        "Värde, påfyllnad och rörelser",
        "Se öppna order och påfyllnadsbehov. Flyttar mellan lager påverkar inte det totala antalet."
      ],
      "receive": [
        "36 beställda",
        "Order PO-260057 till Modena",
        "De 36 hydraulslangarna kan ännu inte säljas."
      ],
      "twelve": [
        "12 mottagna",
        "Registrering av 12 enheter",
        "Antalet jämförs med det som återstår att leverera."
      ],
      "partial": [
        "24 återstår",
        "Delvis mottagen order",
        "Inköp följer upp resterande 24 med första leveransen kvar i historiken."
      ],
      "ledger": [
        "Spåra",
        "Ökning med 12 i Modena",
        "Posten länkar de 12 enheterna till inköpsorder PO-260057."
      ],
      "sales": [
        "Reservera",
        "Kundorder och reservationer",
        "Försäljning reserverar enheter. Vid leverans minskar lagret och reservationen släpps."
      ]
    },
    "lenses": [
      [
        "Lagerrörelser",
        "Jämför inkommande och utgående antal och hitta den bakomliggande transaktionen."
      ],
      [
        "Värde per kategori",
        "Filtrera på lager för att se fördelningen av lagervärdet."
      ]
    ],
    "title": "Lager & inköp",
    "discipline": "Inköp och lager",
    "area": [
      "Lager och inköp",
      "Håll ihop delleveranser, lagersaldon och reservationer för försäljning."
    ],
    "summary": "Följ varorna från leverantörens leverans till kundens reservation.",
    "roles": "Inköpare, lagerpersonal och säljare",
    "problem": "När en tredjedel kommer behöver inköp följa upp resten och säljarna veta vad de kan lova.",
    "story": "En leverans i två delar",
    "insight": "Vad kan säljarna lova?",
    "detail": "Dra av reservationerna från det fysiska saldot. Samma regel skyddar varorna vid flytt och inventering.",
    "heading": "Nästa inköp",
    "capability": "Jämför väntade leveranser med låga saldon på varje lager före nästa inköp.",
    "application": "Bara fria enheter kan flyttas mellan lager. Reserverade varor finns kvar för kunden."
  },
  "documents": {
    "screens": {
      "paper": [
        "För granskning",
        "Ärenden och giltighetstider",
        "Se väntande och klara dokument och sök på leverantör, fält eller text."
      ],
      "inbox": [
        "Ta emot",
        "Filer och granskare",
        "Filtrera PDF, bilder och text på kategori, status eller avvikelse."
      ],
      "templates": [
        "Välj regler",
        "Dokumentmallar",
        "En faktura behöver en orderreferens och ett intyg ett slutdatum."
      ],
      "extracted": [
        "Kontrollera",
        "Fält från faktura 1001",
        "900 plus 198 i moms blir 1 098. Avvikelser och dubbletter stoppar attest."
      ],
      "approve": [
        "Besluta",
        "Alternativ för attest",
        "Begär rättelse, ange skäl för avslag eller godkänn. Beslutet följer dokumentet."
      ],
      "expiry": [
        "Förnya",
        "Kalender för giltighetstider",
        "Knyt intyget till dokumentet som ersätter det."
      ]
    },
    "lenses": [
      [
        "Beslut",
        "Begär rättelse, motivera ett avslag eller godkänn."
      ],
      [
        "Kategorier",
        "Varje mall anger fält och kontroller."
      ]
    ],
    "title": "Digital granskning",
    "discipline": "Granskning och godkännande",
    "area": [
      "Dokument och automatisering",
      "Läs in fält, kontrollera belopp och lämna avvikelser till en granskare. För varierande format kan vi utveckla AI-stöd."
    ],
    "summary": "Gör filer till kontrollerade underlag med granskningskö och beslutshistorik.",
    "roles": "Ekonomer, granskare och attestanter",
    "problem": "Felsummor, saknade orderreferenser och upprepade nummer behöver upptäckas före attest.",
    "story": "Granska ett dokument",
    "insight": "Vad händer med en skanning?",
    "detail": "Mallen läser markerbar text. Värden på en skannad sida matas in för hand och kontrolleras på samma sätt.",
    "heading": "Vad kan automatiseras?",
    "capability": "En mall läser märkta värden i en textbaserad PDF. Granskaren kan fokusera på saknade referenser, avvikelser och dubbletter.",
    "application": "Samma flöde hjälper ekonomi att kontrollera fakturor och inköp att bevaka leverantörernas intyg."
  },
  "enquiry": {
    "screens": {
      "craft": [
        "I ateljén",
        "Ateljéns katt och ingången till kollektionen",
        "Berättelsen om skaparen och katten leder till kollektionen. På både mobil och dator kan besökaren granska urvalet före kontakt."
      ],
      "craftlist": [
        "Utforska",
        "Figurer efter kollektion och personlighet",
        "Sök efter en katt som påminner om någon genom att välja kollektion eller personlighet."
      ],
      "piece": [
        "Välj föremål",
        "Marmalade Siesta med pris på förfrågan",
        "Ange antal och föreslå färg, storlek eller andra detaljer."
      ],
      "cart": [
        "Varukorg",
        "Figur med antal",
        "Olika instruktioner för samma modell får egna rader."
      ],
      "letter": [
        "Förfrågan",
        "Urval, destination och datum",
        "Granska urvalet och ange kontaktuppgifter, destination och önskat datum. Skaparen får bekräfta tillgänglighet, pris och tid."
      ]
    },
    "lenses": [
      [
        "Urval till skaparen",
        "Antal och instruktioner visas vid varje föremål."
      ],
      [
        "Marmalade Siesta",
        "Hitta figuren via en kollektion eller ett personlighetsdrag."
      ]
    ],
    "title": "CattoCraft",
    "discipline": "Hantverk på beställning",
    "area": [
      "Specialbeställningar",
      "Samla önskemål, antal och leveransbehov i en förfrågan."
    ],
    "summary": "Vi utformade CattoCraft för den som vill upptäcka handgjord kattkonst, ange personliga önskemål och förbereda en offertförfrågan.",
    "roles": "Samlare, presentköpare och organisationer",
    "problem": "Kollektionen består av små serier. En present och en beställning för en skola kan kräva olika färger, antal och leveranstider.",
    "story": "Från fynd till förfrågan",
    "insight": "Två presenter, två önskemål",
    "detail": "Lägg till samma föremål två gånger med olika instruktioner för att skilja gåvorna åt. Exemplet skickar ingen förfrågan.",
    "heading": "Underlag för skaparen",
    "capability": "Modell, antal och önskemål gör det lättare att bedöma vad som är möjligt före offert.",
    "application": "Destination och önskat datum ger underlag för leverans av presenter och gruppbeställningar."
  },
  "interiors": {
    "screens": {
      "casa": [
        "Rummet först",
        "Vardagsrum med länk till kollektionen",
        "Länkar i rummet, formgivarprofiler och kollektioner leder till 24 produkter."
      ],
      "sofas": [
        "Filtrera",
        "Soffor med material- och färgfilter",
        "Byt språk på samma sida och filtrera på formgivare, material, pris och tillgänglighet."
      ],
      "finish": [
        "Utförande",
        "Modulo Sofa i tre utföranden",
        "Jämför de tre alternativen, måtten och skötselråden innan du sparar eller väljer."
      ],
      "bag": [
        "Varukorg",
        "Naturfärg och standardleverans",
        "Ändra antal för varje utförande för sig."
      ],
      "checkout": [
        "Leverans",
        "Sammanställning av köp och leverans",
        "Översikten syns när du granskar kontaktuppgifter och frakt. Exemplet lägger ingen order och tar inte betalt."
      ]
    },
    "lenses": [
      [
        "Naturfärgat utförande",
        "Varje utförande av soffan får en egen rad."
      ],
      [
        "Möbelurval",
        "Kombinera material, pris och formgivare eller spara favoriter."
      ]
    ],
    "title": "Utvalda möbler",
    "discipline": "Möbelhandel",
    "area": [
      "Digital handel",
      "Knyt ihop inredningsbilder, varianter och fraktval i en flerspråkig butik."
    ],
    "summary": "Gå från ett möblerat rum till ett utförande, spara favoriter och välj leverans.",
    "roles": "Möbelköpare och inredare",
    "problem": "Material, färg och mått behöver följa med när köparen byter språk eller återvänder till sina val.",
    "story": "Inred ett rum",
    "insight": "Vad ändrar summan?",
    "detail": "Ge 10 % rabatt och välj expressfrakt. Rabatten gäller bara soffan, så fraktpriset är oförändrat.",
    "heading": "Ett genomtänkt val",
    "capability": "Gå från rummet till mått och skötsel och spara favoriter att jämföra senare.",
    "application": "Separata uppgifter om utförande, rabatt och leverans visar vad priset omfattar."
  }
}
