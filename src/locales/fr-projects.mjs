export default {
  "inspection": {
    "screens": {
      "plant": [
        "Dans l’atelier",
        "Production, état des machines et qualité de quatre lignes",
        "Le tableau de bord compare objectifs, volumes réels et taux de conformité au premier passage. La fiche machine donne accès à la maintenance et celle du fournisseur aux défauts en cours."
      ],
      "orders": [
        "Retrouver le lot",
        "Ordres de fabrication avec quantités prévues, progression et échéances",
        "La planification filtre les ordres par ligne, repère les blocages et saisit les quantités produites. Chaque ordre réunit les contrôles et les problèmes associés."
      ],
      "failed": [
        "Isoler le défaut",
        "Contrôle de vannes hydrauliques avec deux refus et création de rapport",
        "Sur 60 ensembles de vannes, le contrôleur en accepte 58 et en refuse deux. Le rapport de non-conformité reprend l’ordre, le fournisseur et la quantité refusée."
      ],
      "defect": [
        "Confier l’analyse",
        "Fiche de non-conformité avec cause, mesures immédiates et commandes de suivi",
        "Le registre couvre les défauts de matière, de dimensions et de documentation. Les ingénieurs consignent les mesures immédiates et la cause, puis désignent un responsable et une échéance."
      ],
      "correct": [
        "Vérifier la correction",
        "Registre distinguant les actions terminées des actions vérifiées",
        "Chaque tâche terminée attend encore un résultat de vérification. Le système contrôle toutes les actions obligatoires avant d’autoriser la clôture."
      ]
    },
    "lenses": [
      [
        "Production par ligne",
        "Le tournage de précision a atteint 84 % de son objectif et l’usinage CNC 53 %. Le responsable peut filtrer les ordres de la ligne à surveiller."
      ],
      [
        "État des machines",
        "Dix machines sur seize fonctionnent. Le graphique distingue les arrêts de maintenance planifiés des machines inactives ou hors ligne."
      ]
    ],
    "title": "Suivi qualité",
    "discipline": "Production et qualité",
    "area": [
      "Production et qualité",
      "Retrouvez l’origine d’un défaut. Gardez le lien entre l’ordre de fabrication, les pièces refusées et les actions correctives jusqu’à la vérification finale."
    ],
    "summary": "Comparez la production aux objectifs et suivez un défaut jusqu’à la vérification de la correction.",
    "roles": "Responsables de production, contrôleurs et ingénieurs qualité",
    "problem": "Un lot peut atteindre le volume prévu et échouer au contrôle qualité. Il faut pouvoir retrouver l’ordre de fabrication et la personne chargée de corriger le défaut.",
    "story": "Quand une pièce est refusée",
    "insight": "Quand clore le rapport ?",
    "detail": "Le technicien peut terminer la réparation avant que l’ingénieur en vérifie l’effet. Essayez de clore le rapport à chaque étape pour voir comment le système sépare ces décisions.",
    "heading": "Le bilan qualité",
    "capability": "À partir de l’ordre de fabrication, le service qualité retrouve le fournisseur du lot refusé et la personne chargée de la prochaine action.",
    "application": "Avant de clôturer un rapport, le responsable distingue les interventions à vérifier des défauts déjà corrigés et contrôlés."
  },
  "dispatch": {
    "screens": {
      "field": [
        "Vue d’ensemble",
        "Planning du jour et état des interventions",
        "La vue rassemble les missions à attribuer, le planning et la maintenance à prévoir. Les fiches clients relient les visites aux équipements. Les devis disposent de leur propre registre."
      ],
      "board": [
        "Trier les demandes",
        "Tableau des interventions classées par état",
        "Les mêmes demandes figurent dans une liste triable et sur un tableau par état. Les urgences ressortent avant même d’ouvrir la fiche."
      ],
      "week": [
        "Planifier la semaine",
        "Calendrier hebdomadaire avec une ligne par technicien",
        "Comparez les disponibilités ligne par ligne et passez d’une semaine à l’autre pour trouver une plage pour une inspection."
      ],
      "schedule": [
        "Fixer la visite",
        "Formulaire de visite avec client, heure et durée",
        "Choisissez le client et l’équipement, puis indiquez l’heure, la durée et les points à vérifier. Le système bloque tout chevauchement pour un même technicien."
      ],
      "visit": [
        "Sur place",
        "Ordre d’intervention avec équipement et notes",
        "Le bon réunit numéro de série, contact sur place, notes et liste de contrôle. Le technicien peut y modifier l’état de la mission."
      ],
      "report": [
        "Transmettre le rapport",
        "Aperçu du rapport d’intervention imprimable",
        "Le rapport reprend le technicien, l’équipement et les notes de la visite. Le bureau l’imprime sans nouvelle saisie."
      ]
    },
    "lenses": [
      [
        "Planning du jour",
        "Une intervention reste à attribuer. La planification peut comparer les créneaux avant de choisir un technicien."
      ],
      [
        "État des interventions",
        "La vue distingue les nouvelles demandes des visites planifiées. Le tableau permet de comparer les priorités."
      ]
    ],
    "title": "Service terrain",
    "discipline": "Interventions et planning",
    "area": [
      "Interventions sur site",
      "Planifiez les visites selon les équipes, les équipements et le temps sur place. Le compte rendu devient un rapport exploitable au bureau."
    ],
    "summary": "Coordonnez les demandes, le planning des techniciens et les rapports de fin d’intervention.",
    "roles": "Équipes de planification, techniciens itinérants et personnel administratif",
    "problem": "Un appel urgent bouleverse la journée. Il faut trouver un technicien disponible, identifier les équipements sur place et consulter la dernière intervention.",
    "story": "De l’appel au rapport",
    "insight": "Encore une place au planning ?",
    "detail": "La nouvelle visite débute à 10 h, une demi-heure avant la fin de la précédente. Décalez le début pour trouver 90 minutes libres.",
    "heading": "Au prochain appel",
    "capability": "Le numéro de série relie l’équipement du client à son historique. Si la panne se reproduit, le responsable consulte les interventions passées avant de choisir un technicien.",
    "application": "Les notes du technicien alimentent le rapport que le bureau peut communiquer au client sans avoir à redemander les mêmes renseignements."
  },
  "receipt": {
    "screens": {
      "stores": [
        "Tous les sites",
        "Tableau des stocks, mouvements et commandes en cours",
        "La vue réunit niveaux de stock, seuils de réapprovisionnement et commandes en cours. Elle se filtre par entrepôt. Un transfert change la répartition sans modifier le total."
      ],
      "receive": [
        "36 commandés",
        "Commande de 36 flexibles pour Modène",
        "La commande précise le fournisseur et l’entrepôt. La totalité reste à livrer. Aucun flexible de cette commande ne peut encore être réservé."
      ],
      "twelve": [
        "12 livrés",
        "Réception partielle de 12 unités",
        "Le magasinier saisit uniquement les unités à quai. Le système vérifie le solde à livrer avant de confirmer."
      ],
      "partial": [
        "24 en attente",
        "Commande mise à jour après le premier arrivage",
        "Les achats voient le solde sur la commande initiale. L’historique conserve la première réception lorsque le reste arrive."
      ],
      "ledger": [
        "Suivre l’entrée",
        "Journal avec référence à la commande d’achat",
        "Le journal affiche 12 unités de plus à Modène. Une référence relie cette hausse à la commande d’achat."
      ],
      "sales": [
        "Réserver et expédier",
        "Commandes clients et états de traitement",
        "La confirmation réserve les unités. L’expédition réduit le stock physique et libère la réservation. La clôture ne change plus le stock."
      ]
    },
    "lenses": [
      [
        "Mouvements de stock",
        "Comparez entrées et sorties puis retrouvez la transaction à l’origine de la variation dans le journal."
      ],
      [
        "Répartition du stock",
        "La valeur totale est ventilée par catégorie. Le filtre par site donne le détail d’un entrepôt."
      ]
    ],
    "title": "Stock et achats",
    "discipline": "Stocks et approvisionnement",
    "area": [
      "Stocks et achats",
      "Coordonnez achats, stocks et engagements commerciaux, même en cas de livraison partielle ou de marchandises déjà réservées."
    ],
    "summary": "Suivez les marchandises de la livraison fournisseur à la réservation client en passant par la mise à jour du stock.",
    "roles": "Acheteurs, équipes logistiques et administration des ventes",
    "problem": "Le fournisseur livre un tiers de la commande. Les achats doivent réclamer le solde, l’entrepôt mettre le stock à jour et les commerciaux savoir ce qu’ils peuvent promettre.",
    "story": "Une livraison en deux temps",
    "insight": "Que peut promettre la vente ?",
    "detail": "Le stock disponible correspond au stock physique moins les réservations. Cette règle protège les unités promises lors d’un transfert ou d’une correction d’inventaire.",
    "heading": "Préparer le prochain achat",
    "capability": "Avant de commander, l’acheteur rapproche les livraisons attendues des niveaux de stock critiques dans chaque entrepôt.",
    "application": "Les transferts entre sites portent sur les quantités encore disponibles. Les articles promis aux clients restent réservés."
  },
  "documents": {
    "screens": {
      "paper": [
        "Le poste de contrôle",
        "Volumes, catégories, traitement et échéances des documents",
        "La vue distingue les documents en attente de décision des dossiers traités. La recherche porte sur le fournisseur, les champs extraits et le texte intégral."
      ],
      "inbox": [
        "Recevoir le fichier",
        "Boîte de réception et filtres de contrôle",
        "La boîte accepte PDF, textes et images. Filtrez les dossiers par catégorie, état ou anomalie de validation."
      ],
      "templates": [
        "Choisir les règles",
        "Modèles de factures, certificats et autres documents",
        "Le modèle définit les libellés, types et champs requis. Une facture exige une référence de commande, un certificat une date d’expiration."
      ],
      "extracted": [
        "Vérifier les montants",
        "Texte de facture et valeurs extraites côte à côte",
        "Comparez le sous-total de 900 et la taxe de 198 au total de 1 098. Un numéro en double ou un total incohérent empêche l’approbation."
      ],
      "approve": [
        "Prendre une décision",
        "File de validation et commandes de correction ou de refus",
        "Le responsable peut demander une correction, motiver un refus ou valider la facture. Le document conserve l’historique des décisions."
      ],
      "expiry": [
        "Suivre les échéances",
        "Certificats expirés et renouvellements à venir",
        "La vue signale les certificats expirés et les renouvellements proches. Une référence relie le document à son remplaçant."
      ]
    },
    "lenses": [
      [
        "Commandes de validation",
        "La personne responsable peut demander une correction, motiver un refus ou approuver le document."
      ],
      [
        "Catégories de documents",
        "Chaque catégorie possède ses champs et ses contrôles. Le modèle définit les éléments à confirmer."
      ]
    ],
    "title": "Flux documentaires",
    "discipline": "Traitement et validation",
    "area": [
      "Documents et automatisation",
      "Extrayez les champs, contrôlez les chiffres et transmettez les anomalies à une personne chargée de les vérifier. Nous pouvons aussi concevoir une saisie assistée par IA si un modèle fixe ne suffit pas."
    ],
    "summary": "Transformez les fichiers reçus en données vérifiées, avec une file de contrôle et un historique des validations.",
    "roles": "Comptabilité, personnes chargées du contrôle et de la validation",
    "problem": "Une facture peut comporter un total incorrect, une référence manquante ou un numéro déjà utilisé. Le contrôle doit repérer ces erreurs avant la demande d’approbation.",
    "story": "Le contrôle d’un document",
    "insight": "Et pour un document scanné ?",
    "detail": "Un modèle repère les libellés du texte sélectionnable. Les valeurs d’un scan se saisissent à la main. Dans les deux cas, les mêmes contrôles précèdent la validation.",
    "heading": "Où automatiser ?",
    "capability": "Un modèle repère les valeurs associées aux libellés dans un PDF texte. Le contrôle peut se concentrer sur les références manquantes, les écarts de montant et les doublons.",
    "application": "Le même circuit de validation permet à la comptabilité de vérifier les factures et aux achats de surveiller les échéances des certificats fournisseurs."
  },
  "enquiry": {
    "screens": {
      "craft": [
        "Dans l’atelier",
        "Entrée illustrée de la collection avec le chat de l’atelier",
        "La boutique présente l’artisan et son chat. Sur téléphone comme sur ordinateur, on passe du récit à la collection avant de vérifier son choix et de contacter l’atelier."
      ],
      "craftlist": [
        "Parcourir la collection",
        "Collection de figurines de chats et filtres",
        "On peut parcourir une collection ou filtrer par caractère pour trouver un chat qui rappelle un proche."
      ],
      "piece": [
        "Choisir une pièce",
        "Fiche de Marmalade Siesta avec quantité et consigne",
        "Sur la fiche de Marmalade Siesta, on indique la quantité et on peut suggérer une couleur, une taille ou un détail à l’artisan."
      ],
      "cart": [
        "Garder les détails",
        "Panier avec article et consigne personnalisée",
        "Chaque pièce garde sa quantité et sa note. Des consignes différentes pour un même modèle donnent lieu à des lignes distinctes."
      ],
      "letter": [
        "Préparer la demande",
        "Sélection et formulaire de demande",
        "Après vérification, on renseigne ses coordonnées, la destination et la date de réception souhaitée. L’artisan reste chargé de confirmer la disponibilité, le prix et le délai."
      ]
    },
    "lenses": [
      [
        "Une sélection pour l’artisan",
        "Le panier indique la quantité et les consignes particulières à côté de chaque pièce."
      ],
      [
        "Marmalade Siesta",
        "On retrouve Marmalade Siesta en parcourant une collection ou en choisissant un trait de caractère."
      ]
    ],
    "title": "CattoCraft",
    "discipline": "Commandes sur mesure",
    "area": [
      "Commandes sur mesure",
      "Conservez les choix, les quantités et les souhaits de livraison jusqu’à la demande de devis."
    ],
    "summary": "Nous avons conçu CattoCraft pour mettre en valeur des créations artisanales inspirées des chats. Les visiteurs explorent la collection, précisent leurs souhaits et préparent une demande de devis.",
    "roles": "Collectionneurs, personnes à la recherche d’un cadeau et organisations",
    "problem": "La collection présente des créations en petites séries. Un cadeau personnel et une commande pour une école peuvent exiger des couleurs, des quantités et des délais différents.",
    "story": "De la découverte au devis",
    "insight": "Deux cadeaux, deux consignes",
    "detail": "Ajoutez deux fois la même pièce avec des consignes différentes pour voir comment distinguer les cadeaux. Cet exemple n’envoie aucune demande.",
    "heading": "Une demande précise",
    "capability": "Le modèle, la quantité et les souhaits particuliers sont réunis dans la demande. L’artisan peut en évaluer la faisabilité avant d’établir un devis.",
    "application": "La destination et la date souhaitée servent de point de départ pour convenir de la livraison, notamment pour les cadeaux et commandes groupées."
  },
  "interiors": {
    "screens": {
      "casa": [
        "Tout part de la pièce",
        "Accueil italien avec un séjour meublé",
        "Les liens dans la pièce, les profils des designers et les collections donnent accès aux 24 articles du catalogue."
      ],
      "sofas": [
        "Affiner la sélection",
        "Catalogue de canapés et filtres",
        "On peut changer de langue sur la même page et filtrer par designer, matière, prix et disponibilité."
      ],
      "finish": [
        "Choisir la finition",
        "Canapé Modulo, galerie et trois finitions",
        "Le canapé Modulo existe en trois finitions. Comparez les images, les dimensions et les conseils d’entretien avant de choisir une variante ou de garder un favori."
      ],
      "bag": [
        "Garder la variante",
        "Panier avec le canapé en finition naturelle",
        "Le panier identifie le canapé par produit et finition. Une autre finition crée une ligne distincte que le client peut modifier séparément."
      ],
      "checkout": [
        "Vérifier la livraison",
        "Coordonnées, livraison et récapitulatif de commande",
        "Le récapitulatif reste visible pendant la vérification des coordonnées et le choix de la livraison. Cet exemple ne crée aucune commande et ne prélève aucun paiement."
      ]
    },
    "lenses": [
      [
        "Une finition précise",
        "La finition naturelle a été choisie. Les autres finitions du même canapé restent sur des lignes distinctes."
      ],
      [
        "Sélection de mobilier",
        "Combinez les filtres de matière, de prix et de designer ou enregistrez un favori pour plus tard."
      ]
    ],
    "title": "Mobilier design",
    "discipline": "Mobilier en ligne",
    "area": [
      "Commerce en ligne",
      "Réunissez inspirations, variantes de produits et règles de livraison dans une boutique multilingue."
    ],
    "summary": "Passez d’une pièce aménagée au choix de la finition, à la sélection enregistrée et au mode de livraison.",
    "roles": "Acheteurs de mobilier et amateurs de design",
    "problem": "On découvre un meuble dans une pièce, puis on choisit matière, couleur et dimensions. Ces choix doivent rester accessibles après un changement de langue ou un retour aux favoris.",
    "story": "Aménager une pièce",
    "insight": "Comment évolue le total ?",
    "detail": "Appliquez la remise de 10 % puis choisissez la livraison express. La remise porte uniquement sur le canapé. Les frais de livraison restent inchangés.",
    "heading": "Choisir en connaissance de cause",
    "capability": "Depuis la pièce aménagée, on accède aux dimensions et aux conseils d’entretien. On peut sauvegarder ses favoris pour les comparer plus tard.",
    "application": "La finition, la remise et la livraison sont détaillées pour que l’acheteur sache à quoi correspond le prix."
  }
}
