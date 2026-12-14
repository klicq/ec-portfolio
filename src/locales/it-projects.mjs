export default {
  "inspection": {
    "screens": {
      "plant": [
        "In reparto",
        "Produzione, stato delle macchine e qualità su quattro linee",
        "Il quadro di controllo confronta produzione prevista, produzione effettiva e resa al primo passaggio. Ogni macchina ha uno storico degli interventi e le schede dei fornitori mostrano i difetti aperti."
      ],
      "orders": [
        "Trova il lotto",
        "Ordini di produzione con quantità previste, avanzamento e scadenze",
        "Chi pianifica filtra per linea, individua gli ordini sospesi e registra i pezzi completati. Ogni ordine raccoglie controlli e problemi di qualità."
      ],
      "failed": [
        "Isola il difetto",
        "Controllo di valvole idrauliche con due scarti e apertura del rapporto",
        "L’ispettore accetta 58 gruppi valvola su 60 e ne scarta due. Il rapporto di non conformità riprende l’ordine, il fornitore e la quantità scartata."
      ],
      "defect": [
        "Assegna l’indagine",
        "Rapporto con causa, contenimento e comandi di avanzamento",
        "Nel registro figurano problemi di materiali, dimensioni e documentazione. I tecnici annotano le misure immediate e la causa, poi assegnano la correzione con responsabile e scadenza."
      ],
      "correct": [
        "Verifica l’esito",
        "Registro che distingue attività completate e verificate",
        "Dopo il completamento serve ancora l’esito della verifica. Prima di consentire la chiusura del rapporto, il sistema controlla tutte le azioni obbligatorie."
      ]
    },
    "lenses": [
      [
        "Produzione per linea",
        "La tornitura di precisione è all’84% del piano e la lavorazione CNC al 53%. Chi pianifica può filtrare gli ordini per la linea che richiede attenzione."
      ],
      [
        "Stato delle macchine",
        "Dieci macchine su sedici sono in funzione. Il grafico distingue la manutenzione programmata dalle macchine inattive o scollegate."
      ]
    ],
    "title": "Controllo qualità",
    "discipline": "Produzione e qualità",
    "area": [
      "Produzione e qualità",
      "Risali all’origine di un controllo non superato. Collega l’ordine, i pezzi scartati e gli interventi correttivi fino alla verifica finale."
    ],
    "summary": "Confronta la produzione con il piano e segui ogni difetto fino alla verifica della correzione.",
    "roles": "Responsabili della pianificazione, ispettori e tecnici della qualità",
    "problem": "Un lotto può raggiungere la quantità prevista e fallire il controllo qualità. Occorre risalire all’ordine di produzione e sapere chi si occuperà del difetto.",
    "story": "Quando un pezzo non supera il controllo",
    "insight": "Quando si può chiudere il rapporto?",
    "detail": "Il tecnico può finire la riparazione prima che un ingegnere ne verifichi l’esito. Prova a chiudere il rapporto nelle diverse fasi per vedere come il sistema distingue le due decisioni.",
    "heading": "Il riesame della qualità",
    "capability": "Dall’ordine di produzione si risale al fornitore del lotto respinto e al responsabile della prossima azione.",
    "application": "Chi decide se chiudere il rapporto può distinguere un intervento ancora da verificare da un difetto risolto."
  },
  "dispatch": {
    "screens": {
      "field": [
        "Vista operativa",
        "Panoramica con visite di oggi e stato degli interventi",
        "Chi coordina trova i lavori da assegnare, la giornata dei tecnici e le manutenzioni in scadenza. La scheda del cliente collega visite e attrezzature. I preventivi hanno un registro separato."
      ],
      "board": [
        "Valuta le urgenze",
        "Bacheca degli ordini raggruppati per stato",
        "Le richieste compaiono sia in una tabella ordinabile sia in una bacheca per stato. Le urgenze si riconoscono prima ancora di aprire la scheda."
      ],
      "week": [
        "Pianifica la settimana",
        "Agenda settimanale con una riga per tecnico",
        "Confronta le disponibilità del team riga per riga e passa da una settimana all’altra per trovare spazio per un controllo programmato."
      ],
      "schedule": [
        "Fissa la visita",
        "Modulo di prenotazione con cliente, orario e durata",
        "Seleziona cliente e attrezzatura, poi aggiungi orario, durata e lista di controllo. Il sistema impedisce di impegnare lo stesso tecnico in due visite contemporanee."
      ],
      "visit": [
        "Sul posto",
        "Ordine di lavoro con dettagli dell’attrezzatura e note",
        "Matricola, referente sul posto, note e lista di controllo si trovano nello stesso ordine. Il tecnico può aggiornarne lo stato direttamente."
      ],
      "report": [
        "Consegna il rapporto",
        "Anteprima di stampa del rapporto di intervento",
        "Il rapporto riprende tecnico assegnato, attrezzatura e note dalla visita. L’ufficio lo stampa senza ricopiare i dati."
      ]
    },
    "lenses": [
      [
        "Programma di oggi",
        "Una visita è ancora da assegnare. Chi pianifica può confrontare gli orari disponibili prima di prenotare un tecnico."
      ],
      [
        "Stato degli interventi",
        "La panoramica separa le nuove richieste dalle visite già fissate. La bacheca permette di confrontarne le priorità."
      ]
    ],
    "title": "Assistenza tecnica",
    "discipline": "Interventi e pianificazione",
    "area": [
      "Assistenza sul campo",
      "Pianifica gli interventi tenendo conto di tecnici, attrezzature e tempi sul posto. Dal verbale della visita nasce un rapporto pronto per l’ufficio."
    ],
    "summary": "Coordina richieste di assistenza, turni dei tecnici e documentazione di fine intervento.",
    "roles": "Coordinatori degli interventi, tecnici sul campo e personale amministrativo",
    "problem": "Una chiamata urgente cambia il programma della giornata. Chi coordina deve sapere quali tecnici sono liberi, quali macchine ci sono sul posto e cosa è successo durante l’ultima visita.",
    "story": "Dalla chiamata al rapporto",
    "insight": "C’è tempo per un altro intervento?",
    "detail": "Il nuovo intervento inizia alle 10:00, mezz’ora prima che termini il precedente. Sposta l’inizio per trovare 90 minuti liberi.",
    "heading": "Alla prossima chiamata",
    "capability": "Il numero di serie collega la macchina del cliente allo storico degli interventi. Se il guasto si ripresenta, chi pianifica sa cosa è già stato fatto.",
    "application": "Le note del tecnico confluiscono nel rapporto che l’ufficio può condividere con il cliente senza richiedere gli stessi dati."
  },
  "receipt": {
    "screens": {
      "stores": [
        "Tutte le sedi",
        "Quadro delle giacenze, dei movimenti e degli ordini aperti",
        "La panoramica riunisce scorte, avvisi di riordino e ordini aperti. Puoi filtrare per magazzino. I trasferimenti tra sedi mantengono invariata la quantità complessiva."
      ],
      "receive": [
        "36 ordinati",
        "Ordine di acquisto di 36 tubi per Modena",
        "L’ordine identifica fornitore e magazzino di destinazione. La quantità è ancora tutta da ricevere e non può essere impegnata per una vendita."
      ],
      "twelve": [
        "12 consegnati",
        "Finestra di ricezione parziale con 12 unità",
        "L’operatore registra solo i pezzi arrivati. Prima della conferma il sistema verifica la quantità ancora da ricevere."
      ],
      "partial": [
        "24 in attesa",
        "Ordine aggiornato dopo la prima consegna",
        "Gli acquisti vedono il residuo nell’ordine originale. La cronologia conserva la prima consegna anche quando arriva il resto."
      ],
      "ledger": [
        "Segui l’entrata",
        "Movimenti con riferimento all’ordine di acquisto",
        "Il registro mostra 12 unità in più a Modena. Il riferimento collega l’aumento all’ordine di acquisto."
      ],
      "sales": [
        "Riserva e spedisci",
        "Ordini di vendita e relativi stati",
        "La conferma riserva le unità. La spedizione riduce la giacenza e libera la prenotazione. La chiusura non modifica il saldo."
      ]
    },
    "lenses": [
      [
        "Movimenti di magazzino",
        "Confronta entrate e uscite, poi risali alla singola operazione nel registro."
      ],
      [
        "Composizione delle scorte",
        "Il valore delle scorte è suddiviso per categoria. Filtrando per sede si ottiene il dato del singolo magazzino."
      ]
    ],
    "title": "Registro scorte",
    "discipline": "Magazzino e acquisti",
    "area": [
      "Magazzino e acquisti",
      "Allinea ordini, giacenze e impegni di vendita, anche in caso di consegne parziali o merce già riservata."
    ],
    "summary": "Segui la merce dalla consegna del fornitore all’aggiornamento delle giacenze e alla prenotazione per un cliente.",
    "roles": "Ufficio acquisti, magazzinieri e addetti alle vendite",
    "problem": "Arriva un terzo dell’ordine. Gli acquisti devono sollecitare il resto, il magazzino aggiornare le quantità e le vendite capire cosa si può promettere.",
    "story": "Una consegna in due parti",
    "insight": "Quanto si può vendere?",
    "detail": "La disponibilità è la giacenza fisica meno le prenotazioni. La stessa regola protegge i pezzi impegnati nei trasferimenti tra sedi e nelle rettifiche d’inventario.",
    "heading": "Il prossimo acquisto",
    "capability": "Prima di ordinare, l’ufficio acquisti può confrontare le consegne in sospeso con le scorte in esaurimento in ogni sede.",
    "application": "Un trasferimento tra magazzini può utilizzare solo la quantità ancora disponibile, salvaguardando le unità prenotate per i clienti."
  },
  "documents": {
    "screens": {
      "paper": [
        "Il banco di verifica",
        "Panoramica di volumi, categorie, scadenze e stato di lavorazione",
        "La panoramica distingue i documenti in attesa di una decisione da quelli già elaborati. Nell’archivio puoi cercare per fornitore, campi estratti o testo."
      ],
      "inbox": [
        "Ricevi il file",
        "Posta in arrivo con filtri e documenti da verificare",
        "La coda accetta PDF, file di testo e immagini. Si filtra per categoria, stato o errore di validazione."
      ],
      "templates": [
        "Scegli le regole",
        "Modelli per fatture, certificati e altri documenti",
        "Il modello definisce etichette, tipi di dati e campi obbligatori. Una fattura richiede l’ordine di acquisto, un certificato la scadenza."
      ],
      "extracted": [
        "Controlla le cifre",
        "Testo della fattura accanto ai valori estratti",
        "Confronta l’imponibile di 900 e l’imposta di 198 con il totale di 1.098. Un numero di fattura duplicato o un totale errato blocca l’approvazione."
      ],
      "approve": [
        "Decidi l’esito",
        "Coda di approvazione con richieste di correzione e rifiuto",
        "Chi approva può chiedere una correzione, motivare un rifiuto o accettare la fattura. Lo storico delle decisioni accompagna il documento."
      ],
      "expiry": [
        "Segui i rinnovi",
        "Certificati scaduti e prossime scadenze",
        "La vista mostra certificati scaduti e rinnovi imminenti. Un riferimento collega ogni documento al suo sostituto."
      ]
    },
    "lenses": [
      [
        "Comandi di approvazione",
        "Chi approva può chiedere una correzione, rifiutare il documento con una motivazione o accettarlo."
      ],
      [
        "Categorie di documenti",
        "Ogni categoria ha campi e controlli specifici. Cambiando modello cambia ciò che va confermato."
      ]
    ],
    "title": "Gestione documenti",
    "discipline": "Elaborazione e approvazione",
    "area": [
      "Documenti e automazione",
      "Estrai i dati dai file, controlla le cifre e assegna le anomalie a un revisore. Se i modelli fissi non bastano, possiamo progettare un’acquisizione assistita dall’IA."
    ],
    "summary": "Trasforma i file in arrivo in dati verificati, con una coda di revisione e uno storico delle approvazioni.",
    "roles": "Contabilità, addetti alla verifica e responsabili dell’approvazione",
    "problem": "Una fattura può avere un totale errato, un riferimento mancante o un numero già usato. Chi la verifica deve intercettare questi problemi prima di inoltrarla per l’approvazione.",
    "story": "La verifica di un documento",
    "insight": "Cosa succede a una scansione?",
    "detail": "I modelli riconoscono le etichette nel testo selezionabile. Per le scansioni i valori si inseriscono a mano. I controlli successivi sono identici in entrambi i casi.",
    "heading": "Cosa automatizzare",
    "capability": "Un modello individua i valori associati alle etichette nei PDF con testo selezionabile. Chi verifica può concentrarsi su riferimenti mancanti, totali errati e duplicati.",
    "application": "La contabilità controlla le cifre delle fatture e gli acquisti seguono le scadenze dei certificati dei fornitori con lo stesso processo di revisione."
  },
  "enquiry": {
    "screens": {
      "craft": [
        "In bottega",
        "Ingresso illustrato alla collezione con il gatto della bottega",
        "Il sito presenta l’artigiano e il gatto di casa. Da telefono o computer si passa dal racconto alla collezione per poi rivedere la scelta prima del contatto."
      ],
      "craftlist": [
        "Sfoglia la collezione",
        "Collezione con statuine di gatti e filtri",
        "Si può partire dalla collezione o filtrare per carattere per trovare un gatto che ricorda qualcuno."
      ],
      "piece": [
        "Scegli un pezzo",
        "Scheda di Marmalade Siesta con quantità e nota",
        "Nella scheda di Marmalade Siesta si sceglie la quantità e si possono suggerire all’artigiano colori, dimensioni o altri dettagli."
      ],
      "cart": [
        "Conserva i dettagli",
        "Carrello con articolo e istruzioni personalizzate",
        "Ogni pezzo conserva quantità e nota. Istruzioni diverse per lo stesso modello restano su righe distinte."
      ],
      "letter": [
        "Prepara la richiesta",
        "Riepilogo della selezione e modulo di richiesta",
        "Dopo aver ricontrollato i pezzi si indicano recapiti, destinazione e data di arrivo desiderata. Disponibilità, prezzo e tempi restano da concordare con l’artigiano."
      ]
    },
    "lenses": [
      [
        "Una selezione per l’artigiano",
        "Nel carrello ogni pezzo è accompagnato dalla quantità e dalle indicazioni speciali."
      ],
      [
        "Marmalade Siesta",
        "Si può trovare Marmalade Siesta esplorando una collezione o scegliendo un carattere."
      ]
    ],
    "title": "CattoCraft",
    "discipline": "Ordini personalizzati",
    "area": [
      "Ordini su misura",
      "Conserva scelte, quantità ed esigenze di consegna dalla selezione alla richiesta di preventivo."
    ],
    "summary": "Abbiamo progettato CattoCraft come vetrina di creazioni artigianali ispirate ai gatti. Chi visita il sito può esplorare la collezione, indicare le personalizzazioni e chiedere un preventivo.",
    "roles": "Collezionisti, chi cerca un regalo e organizzazioni",
    "problem": "La collezione comprende opere realizzate in piccole serie. Un regalo e una commissione per una scuola possono richiedere colori, quantità e tempi diversi.",
    "story": "Dalla scoperta alla richiesta",
    "insight": "Due regali, due note",
    "detail": "Aggiungi lo stesso pezzo due volte con istruzioni diverse e osserva come si distinguono i due regali. Questo esempio non invia richieste.",
    "heading": "Indicazioni per l’artigiano",
    "capability": "La richiesta riunisce modello, quantità e preferenze. L’artigiano può così valutare la fattibilità prima di preparare il preventivo.",
    "application": "Destinazione e data desiderata aiutano a concordare la consegna, soprattutto per regali e ordini di gruppo."
  },
  "interiors": {
    "screens": {
      "casa": [
        "Si parte dalla stanza",
        "Vetrina italiana con una zona giorno arredata",
        "I collegamenti nella stanza, i profili dei designer e le collezioni guidano alla scoperta dei 24 pezzi in catalogo."
      ],
      "sofas": [
        "Affina la scelta",
        "Catalogo con divani e filtri di ricerca",
        "Si può cambiare lingua sulla stessa pagina e filtrare per designer, materiale, prezzo e disponibilità."
      ],
      "finish": [
        "Scegli la finitura",
        "Divano Modulo con tre finiture e galleria",
        "Il divano Modulo ha tre finiture. Si possono confrontare le foto, leggere dimensioni e istruzioni per la cura, poi salvare un preferito o scegliere una variante."
      ],
      "bag": [
        "Mantieni la variante",
        "Carrello con il divano in finitura naturale",
        "Il carrello identifica il divano per prodotto e finitura. Una finitura diversa crea una riga separata, modificabile in modo indipendente."
      ],
      "checkout": [
        "Verifica la consegna",
        "Contatti, consegna e riepilogo dell’ordine",
        "Il riepilogo resta visibile durante il controllo dei recapiti e la scelta della consegna. L’esempio non genera ordini né addebiti."
      ]
    },
    "lenses": [
      [
        "Una finitura precisa",
        "Il cliente ha scelto la finitura naturale. Le altre finiture dello stesso divano occupano righe separate."
      ],
      [
        "La selezione di arredi",
        "Combina filtri per materiale, prezzo e designer o salva un preferito per ritrovarlo in seguito."
      ]
    ],
    "title": "Arredi di design",
    "discipline": "Mercato dell’arredo",
    "area": [
      "Commercio digitale",
      "Combina ambientazioni editoriali, varianti di prodotto e regole di consegna in un’esperienza di acquisto multilingue."
    ],
    "summary": "Passa da un ambiente arredato alla scelta della finitura, al salvataggio della selezione e alla consegna.",
    "roles": "Chi acquista mobili e oggetti di design",
    "problem": "Un arredo si scopre in una stanza, ma si sceglie per materiale, colore e dimensioni. Queste scelte devono restare disponibili anche cambiando lingua o tornando ai preferiti.",
    "story": "Arredare una stanza",
    "insight": "Cosa cambia il totale?",
    "detail": "Applica il 10% di sconto e scegli la consegna espressa. Lo sconto vale solo sul divano e il costo della consegna resta invariato.",
    "heading": "Scegliere con cura",
    "capability": "Dalla stanza arredata si passa alle misure e alle istruzioni per la cura, salvando i preferiti da confrontare più avanti.",
    "application": "Finitura, sconto e spese di consegna sono indicati separatamente per chiarire cosa comprende il prezzo."
  }
}
