export default {
  inspection: {
    screens: {
      plant: [
        'In reparto',
        'Produzione, stato delle macchine e qualità su quattro linee',
        'Il quadro di controllo confronta produzione prevista, produzione effettiva e resa al primo passaggio. Ogni macchina ha uno storico degli interventi e le schede dei fornitori mostrano i difetti aperti.',
      ],
      orders: [
        'Trova il lotto',
        'Ordini di produzione con quantità previste, avanzamento e scadenze',
        'Chi pianifica filtra per linea, individua gli ordini sospesi e registra i pezzi completati. Ogni ordine raccoglie controlli e problemi di qualità.',
      ],
      failed: [
        'Isola il difetto',
        'Controllo di valvole idrauliche con due scarti e apertura del rapporto',
        'L’ispettore accetta 58 gruppi valvola su 60 e ne scarta due. Il rapporto di non conformità riprende l’ordine, il fornitore e la quantità scartata.',
      ],
      defect: [
        'Assegna l’indagine',
        'Rapporto con causa, contenimento e comandi di avanzamento',
        'Nel registro figurano problemi di materiali, dimensioni e documentazione. I tecnici annotano le misure immediate e la causa, poi assegnano la correzione con responsabile e scadenza.',
      ],
      correct: [
        'Verifica l’esito',
        'Registro che distingue attività completate e verificate',
        'Dopo il completamento serve ancora l’esito della verifica. Prima di consentire la chiusura del rapporto, il sistema controlla tutte le azioni obbligatorie.',
      ],
    },
    lenses: [
      [
        'Produzione per linea',
        'La tornitura di precisione è all’84% del piano e la lavorazione CNC al 53%. Chi pianifica può filtrare gli ordini per la linea che richiede attenzione.',
      ],
      [
        'Stato delle macchine',
        'Dieci macchine su sedici sono in funzione. Il grafico distingue la manutenzione programmata dalle macchine inattive o scollegate.',
      ],
    ],
    title: 'Controllo qualità',
    discipline: 'Produzione e qualità',
    area: [
      'Produzione e qualità',
      'Risali all’origine di un controllo non superato. Collega l’ordine, i pezzi scartati e gli interventi correttivi fino alla verifica finale.',
    ],
    summary:
      'Confronta la produzione con il piano e segui ogni difetto fino alla verifica della correzione.',
    roles: 'Responsabili della pianificazione, ispettori e tecnici della qualità',
    problem:
      'Un lotto può raggiungere la quantità prevista e fallire il controllo qualità. Occorre risalire all’ordine di produzione e sapere chi si occuperà del difetto.',
    architecture:
      'React e TypeScript con Vite. Ordini, controlli, rapporti di non conformità e azioni condividono un archivio in localStorage nel browser.',
    limits:
      'I dati delle macchine sono illustrativi. Non ci sono sensori collegati né un database condiviso.',
    story: 'Quando un pezzo non supera il controllo',
    insight: 'Quando si può chiudere il rapporto?',
    detail:
      'Il tecnico può finire la riparazione prima che un ingegnere ne verifichi l’esito. Prova a chiudere il rapporto nelle diverse fasi per vedere come il sistema distingue le due decisioni.',
  },
  dispatch: {
    screens: {
      field: [
        'Vista operativa',
        'Panoramica con visite di oggi e stato degli interventi',
        'Chi coordina trova i lavori da assegnare, la giornata dei tecnici e le manutenzioni in scadenza. La scheda del cliente collega visite e attrezzature. I preventivi hanno un registro separato.',
      ],
      board: [
        'Valuta le urgenze',
        'Bacheca degli ordini raggruppati per stato',
        'Le richieste compaiono sia in una tabella ordinabile sia in una bacheca per stato. Le urgenze si riconoscono prima ancora di aprire la scheda.',
      ],
      week: [
        'Pianifica la settimana',
        'Agenda settimanale con una riga per tecnico',
        'Confronta le disponibilità del team riga per riga e passa da una settimana all’altra per trovare spazio per un controllo programmato.',
      ],
      schedule: [
        'Fissa la visita',
        'Modulo di prenotazione con cliente, orario e durata',
        'Seleziona cliente e attrezzatura, poi aggiungi orario, durata e lista di controllo. Il sistema impedisce di impegnare lo stesso tecnico in due visite contemporanee.',
      ],
      visit: [
        'Sul posto',
        'Ordine di lavoro con dettagli dell’attrezzatura e note',
        'Matricola, referente sul posto, note e lista di controllo si trovano nello stesso ordine. Il tecnico può aggiornarne lo stato direttamente.',
      ],
      report: [
        'Consegna il rapporto',
        'Anteprima di stampa del rapporto di intervento',
        'Il rapporto riprende tecnico assegnato, attrezzatura e note dalla visita. L’ufficio lo stampa senza ricopiare i dati.',
      ],
    },
    lenses: [
      [
        'Programma di oggi',
        'Una visita è ancora da assegnare. Chi pianifica può confrontare gli orari disponibili prima di prenotare un tecnico.',
      ],
      [
        'Stato degli interventi',
        'La panoramica separa le nuove richieste dalle visite già fissate. La bacheca permette di confrontarne le priorità.',
      ],
    ],
    title: 'Assistenza tecnica',
    discipline: 'Interventi e pianificazione',
    area: [
      'Assistenza sul campo',
      'Pianifica gli interventi tenendo conto di tecnici, attrezzature e tempi sul posto. Dal verbale della visita nasce un rapporto pronto per l’ufficio.',
    ],
    summary: 'Coordina richieste di assistenza, turni dei tecnici e documentazione di fine intervento.',
    roles: 'Coordinatori degli interventi, tecnici sul campo e personale amministrativo',
    problem:
      'Una chiamata urgente cambia il programma della giornata. Chi coordina deve sapere quali tecnici sono liberi, quali macchine ci sono sul posto e cosa è successo durante l’ultima visita.',
    architecture:
      'React e TypeScript con Vite. I dati restano in localStorage nel browser. Gli ordini di lavoro collegano clienti, tecnici e attrezzature tramite identificativi.',
    limits:
      'Calendario e stampe usano dati locali. Le modifiche non si sincronizzano con i dispositivi dei tecnici.',
    story: 'Dalla chiamata al rapporto',
    insight: 'C’è tempo per un altro intervento?',
    detail:
      'Due interventi possono sovrapporsi anche se iniziano a orari diversi. Il controllo confronta gli intervalli, esclude visite concluse e annullate e ignora l’appuntamento che si sta modificando.',
  },
  receipt: {
    screens: {
      stores: [
        'Tutte le sedi',
        'Quadro delle giacenze, dei movimenti e degli ordini aperti',
        'La panoramica riunisce scorte, avvisi di riordino e ordini aperti. Puoi filtrare per magazzino. I trasferimenti tra sedi mantengono invariata la quantità complessiva.',
      ],
      receive: [
        '36 ordinati',
        'Ordine di acquisto di 36 tubi per Modena',
        'L’ordine identifica fornitore e magazzino di destinazione. La quantità è ancora tutta da ricevere e non può essere impegnata per una vendita.',
      ],
      twelve: [
        '12 consegnati',
        'Finestra di ricezione parziale con 12 unità',
        'L’operatore registra solo i pezzi arrivati. Prima della conferma il sistema verifica la quantità ancora da ricevere.',
      ],
      partial: [
        '24 in attesa',
        'Ordine aggiornato dopo la prima consegna',
        'Gli acquisti vedono il residuo nell’ordine originale. La cronologia conserva la prima consegna anche quando arriva il resto.',
      ],
      ledger: [
        'Segui l’entrata',
        'Movimenti con riferimento all’ordine di acquisto',
        'Il registro mostra 12 unità in più a Modena. Il riferimento collega l’aumento all’ordine di acquisto.',
      ],
      sales: [
        'Riserva e spedisci',
        'Ordini di vendita e relativi stati',
        'La conferma riserva le unità. La spedizione riduce la giacenza e libera la prenotazione. La chiusura non modifica il saldo.',
      ],
    },
    lenses: [
      [
        'Movimenti di magazzino',
        'Confronta entrate e uscite, poi risali alla singola operazione nel registro.',
      ],
      [
        'Composizione delle scorte',
        'Il valore delle scorte è suddiviso per categoria. Filtrando per sede si ottiene il dato del singolo magazzino.',
      ],
    ],
    title: 'Registro scorte',
    discipline: 'Magazzino e acquisti',
    area: [
      'Magazzino e acquisti',
      'Allinea ordini, giacenze e impegni di vendita, anche in caso di consegne parziali o merce già riservata.',
    ],
    summary:
      'Segui la merce dalla consegna del fornitore all’aggiornamento delle giacenze e alla prenotazione per un cliente.',
    roles: 'Ufficio acquisti, magazzinieri e addetti alle vendite',
    problem:
      'Arriva un terzo dell’ordine. Gli acquisti devono sollecitare il resto, il magazzino aggiornare le quantità e le vendite capire cosa si può promettere.',
    architecture:
      'React e TypeScript con Vite e localStorage nel browser. Ogni operazione aggiorna il saldo della sede e crea un movimento. Gli importi sono espressi in centesimi interi.',
    limits:
      'Le giacenze restano nel browser. Non ci sono collegamenti attivi con fornitori, corrieri o contabilità.',
    story: 'Una consegna in due parti',
    insight: 'Quanto si può vendere?',
    detail:
      'La disponibilità è la giacenza fisica meno le prenotazioni. La stessa regola protegge i pezzi impegnati nei trasferimenti tra sedi e nelle rettifiche d’inventario.',
  },
  documents: {
    screens: {
      paper: [
        'Il banco di verifica',
        'Panoramica di volumi, categorie, scadenze e stato di lavorazione',
        'La panoramica distingue i documenti in attesa di una decisione da quelli già elaborati. Nell’archivio puoi cercare per fornitore, campi estratti o testo.',
      ],
      inbox: [
        'Ricevi il file',
        'Posta in arrivo con filtri e documenti da verificare',
        'La coda accetta PDF, file di testo e immagini. Si filtra per categoria, stato o errore di validazione.',
      ],
      templates: [
        'Scegli le regole',
        'Modelli per fatture, certificati e altri documenti',
        'Il modello definisce etichette, tipi di dati e campi obbligatori. Una fattura richiede l’ordine di acquisto, un certificato la scadenza.',
      ],
      extracted: [
        'Controlla le cifre',
        'Testo della fattura accanto ai valori estratti',
        'Confronta l’imponibile di 900 e l’imposta di 198 con il totale di 1.098. Un numero di fattura duplicato o un totale errato blocca l’approvazione.',
      ],
      approve: [
        'Decidi l’esito',
        'Coda di approvazione con richieste di correzione e rifiuto',
        'Puoi chiedere una correzione, motivare il rifiuto o approvare. La cronologia registra i cambi di stato. I metadati approvati si esportano in CSV o JSON.',
      ],
      expiry: [
        'Segui i rinnovi',
        'Certificati scaduti e prossime scadenze',
        'La vista mostra certificati scaduti e rinnovi imminenti. Un riferimento collega ogni documento al suo sostituto.',
      ],
    },
    lenses: [
      [
        'Comandi di approvazione',
        'Chi approva può chiedere una correzione, rifiutare il documento con una motivazione o accettarlo.',
      ],
      [
        'Categorie di documenti',
        'Ogni categoria ha campi e controlli specifici. Cambiando modello cambia ciò che va confermato.',
      ],
    ],
    title: 'Gestione documenti',
    discipline: 'Elaborazione e approvazione',
    area: [
      'Documenti e automazione',
      'Estrai i dati dai file, controlla le cifre e assegna le anomalie a un revisore. Se i modelli fissi non bastano, possiamo progettare un’acquisizione assistita dall’IA.',
    ],
    summary:
      'Trasforma i file in arrivo in dati verificati, con una coda di revisione e uno storico delle approvazioni.',
    roles: 'Contabilità, addetti alla verifica e responsabili dell’approvazione',
    problem:
      'Una fattura può avere un totale errato, un riferimento mancante o un numero già usato. Chi la verifica deve intercettare questi problemi prima di inoltrarla per l’approvazione.',
    architecture:
      'React, TypeScript e Vite. PDF.js legge il testo selezionabile. IndexedDB conserva i file, localStorage i metadati e i modelli. L’estrazione usa regole sulle etichette.',
    limits:
      'Le scansioni richiedono l’inserimento manuale, senza OCR né IA. Otto dei quaranta record di esempio includono PDF generati.',
    story: 'La verifica di un documento',
    insight: 'Cosa succede a una scansione?',
    detail:
      'I modelli riconoscono le etichette nel testo selezionabile. Per le scansioni i valori si inseriscono a mano. I controlli successivi sono identici in entrambi i casi.',
  },
  enquiry: {
    screens: {
      craft: [
        'Una piccola bottega',
        'Pagina della bottega con presentazione e ceramiche artigianali',
        'La vetrina in italiano e inglese presenta l’artigiano e accompagna i visitatori alla collezione di oggetti fatti a mano.',
      ],
      craftlist: [
        'Sfoglia la collezione',
        'Collezione con statuine di gatti e filtri',
        'I filtri per collezione, categoria e atmosfera si combinano. L’indirizzo conserva la selezione per ritrovarla in seguito.',
      ],
      piece: [
        'Scegli un pezzo',
        'Scheda di Marmalade Siesta con quantità e nota',
        'Il prezzo di Marmalade Siesta è su richiesta. Il cliente indica la quantità e aggiunge una nota senza che venga mostrato un prezzo definitivo.',
      ],
      cart: [
        'Conserva i dettagli',
        'Carrello con articolo e istruzioni personalizzate',
        'Ogni riga conserva articolo, opzioni e nota. Istruzioni diverse creano righe separate. Un pezzo unico si può ordinare una sola volta.',
      ],
      letter: [
        'Prepara la richiesta',
        'Riepilogo della selezione e modulo di richiesta',
        'Il cliente verifica pezzi, destinazione, data desiderata e recapiti. I controlli precedono la conferma locale.',
      ],
    },
    lenses: [
      [
        'Una selezione per l’artigiano',
        'Il carrello conserva articolo, quantità e nota fino alla preparazione della richiesta.',
      ],
      [
        'Marmalade Siesta',
        'I filtri per collezione e atmosfera offrono due modi per scoprire questa statuina fatta a mano.',
      ],
    ],
    title: 'Bottega artigiana',
    discipline: 'Ordini personalizzati',
    area: [
      'Ordini su misura',
      'Conserva scelte, quantità ed esigenze di consegna dalla selezione alla richiesta di preventivo.',
    ],
    summary: 'Raccogli preferenze e richieste di consegna prima che l’artigiano prepari un preventivo.',
    roles: 'Acquirenti e artigiani indipendenti',
    problem:
      'Per un pezzo fatto a mano occorre spesso concordare disponibilità, tempi e prezzo. Il negozio deve raccogliere fin dall’inizio le richieste precise del cliente.',
    architecture:
      'Next.js App Router, React e TypeScript. Dati localizzati, un reducer per il carrello e la memoria del browser conservano la selezione.',
    limits: 'La conferma è simulata. Nessun messaggio, pagamento o prenotazione arriva all’artigiano.',
    story: 'Una richiesta per l’artigiano',
    insight: 'Quando il prezzo è da concordare',
    detail:
      'Il carrello distingue prezzi fissi, prezzi di partenza e prezzi su richiesta. Il riepilogo raggruppa gli importi noti per valuta e lascia all’artigiano le voci da definire.',
  },
  interiors: {
    screens: {
      casa: [
        'Si parte dalla stanza',
        'Vetrina italiana con una zona giorno arredata',
        'Punti interattivi nelle stanze, pagine dei designer e collezioni editoriali offrono accessi diversi a un catalogo bilingue di 24 oggetti.',
      ],
      sofas: [
        'Affina la scelta',
        'Catalogo con divani e filtri di ricerca',
        'Il cliente cambia da italiano a inglese sulla stessa pagina. La ricerca riconosce entrambe le lingue e combina designer, materiale, prezzo e disponibilità.',
      ],
      finish: [
        'Scegli la finitura',
        'Divano Modulo con tre finiture e galleria',
        'Il divano Modulo ha tre finiture. Si possono confrontare le foto, leggere dimensioni e istruzioni per la cura, poi salvare un preferito o scegliere una variante.',
      ],
      bag: [
        'Mantieni la variante',
        'Carrello con il divano in finitura naturale',
        'Il carrello identifica il divano per prodotto e finitura. Una finitura diversa crea una riga separata, modificabile in modo indipendente.',
      ],
      checkout: [
        'Verifica la consegna',
        'Contatti, consegna e riepilogo dell’ordine',
        'La simulazione separa recapiti, modalità di consegna e verifica finale. Il riepilogo accompagna il cliente nelle tre fasi.',
      ],
    },
    lenses: [
      [
        'Una finitura precisa',
        'Il cliente ha scelto la finitura naturale. Le altre finiture dello stesso divano occupano righe separate.',
      ],
      [
        'La selezione di arredi',
        'Combina filtri per materiale, prezzo e designer o salva un preferito per ritrovarlo in seguito.',
      ],
    ],
    title: 'Arredi di design',
    discipline: 'Mercato dell’arredo',
    area: [
      'Commercio digitale',
      'Combina ambientazioni editoriali, varianti di prodotto e regole di consegna in un’esperienza di acquisto multilingue.',
    ],
    summary:
      'Passa da un ambiente arredato alla scelta della finitura, al salvataggio della selezione e alla consegna.',
    roles: 'Chi acquista mobili e oggetti di design',
    problem:
      'Un arredo si scopre in una stanza, ma si sceglie per materiale, colore e dimensioni. Queste scelte devono restare disponibili anche cambiando lingua o tornando ai preferiti.',
    architecture:
      'Esportazione statica Next.js, TypeScript e React Context. Dati localizzati, filtri nell’URL e stato del browser con controllo di versione.',
    limits:
      'Il catalogo è fittizio e usa immagini illustrative di repertorio. Il pagamento è simulato in memoria, senza transazioni, spedizioni o account reali.',
    story: 'Arredare una stanza',
    insight: 'Cosa resta nel carrello al ritorno?',
    detail:
      'Al ritorno il negozio verifica identificativi, varianti e quantità salvate rispetto al catalogo. Prezzi, sconti e consegna si calcolano in centesimi. I recapiti non vengono salvati in modo permanente.',
  },
}
