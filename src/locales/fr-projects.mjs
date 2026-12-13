export default {
  inspection: {
    screens: {
      plant: [
        'Dans l’atelier',
        'Production, état des machines et qualité de quatre lignes',
        'Le tableau de bord compare objectifs, volumes réels et taux de conformité au premier passage. La fiche machine donne accès à la maintenance et celle du fournisseur aux défauts en cours.',
      ],
      orders: [
        'Retrouver le lot',
        'Ordres de fabrication avec quantités prévues, progression et échéances',
        'La planification filtre les ordres par ligne, repère les blocages et saisit les quantités produites. Chaque ordre réunit les contrôles et les problèmes associés.',
      ],
      failed: [
        'Isoler le défaut',
        'Contrôle de vannes hydrauliques avec deux refus et création de rapport',
        'Sur 60 ensembles de vannes, le contrôleur en accepte 58 et en refuse deux. Le rapport de non-conformité reprend l’ordre, le fournisseur et la quantité refusée.',
      ],
      defect: [
        'Confier l’analyse',
        'Fiche de non-conformité avec cause, mesures immédiates et commandes de suivi',
        'Le registre couvre les défauts de matière, de dimensions et de documentation. Les ingénieurs consignent les mesures immédiates et la cause, puis désignent un responsable et une échéance.',
      ],
      correct: [
        'Vérifier la correction',
        'Registre distinguant les actions terminées des actions vérifiées',
        'Chaque tâche terminée attend encore un résultat de vérification. Le système contrôle toutes les actions obligatoires avant d’autoriser la clôture.',
      ],
    },
    lenses: [
      [
        'Production par ligne',
        'Le tournage de précision a atteint 84 % de son objectif et l’usinage CNC 53 %. Le responsable peut filtrer les ordres de la ligne à surveiller.',
      ],
      [
        'État des machines',
        'Dix machines sur seize fonctionnent. Le graphique distingue les arrêts de maintenance planifiés des machines inactives ou hors ligne.',
      ],
    ],
    title: 'Suivi qualité',
    discipline: 'Production et qualité',
    area: [
      'Production et qualité',
      'Retrouvez l’origine d’un défaut. Gardez le lien entre l’ordre de fabrication, les pièces refusées et les actions correctives jusqu’à la vérification finale.',
    ],
    summary:
      'Comparez la production aux objectifs et suivez un défaut jusqu’à la vérification de la correction.',
    roles: 'Responsables de production, contrôleurs et ingénieurs qualité',
    problem:
      'Un lot peut atteindre le volume prévu et échouer au contrôle qualité. Il faut pouvoir retrouver l’ordre de fabrication et la personne chargée de corriger le défaut.',
    architecture:
      'React et TypeScript avec Vite. Les ordres, contrôles, rapports de non-conformité et actions partagent un espace de stockage localStorage dans le navigateur.',
    limits:
      'Les mesures des machines sont fictives. Aucun capteur ni base de données commune à l’usine n’est connecté.',
    story: 'Quand une pièce est refusée',
    insight: 'Quand clore le rapport ?',
    detail:
      'Le technicien peut terminer la réparation avant que l’ingénieur en vérifie l’effet. Essayez de clore le rapport à chaque étape pour voir comment le système sépare ces décisions.',
  },
  dispatch: {
    screens: {
      field: [
        'Vue d’ensemble',
        'Planning du jour et état des interventions',
        'La vue rassemble les missions à attribuer, le planning et la maintenance à prévoir. Les fiches clients relient les visites aux équipements. Les devis disposent de leur propre registre.',
      ],
      board: [
        'Trier les demandes',
        'Tableau des interventions classées par état',
        'Les mêmes demandes figurent dans une liste triable et sur un tableau par état. Les urgences ressortent avant même d’ouvrir la fiche.',
      ],
      week: [
        'Planifier la semaine',
        'Calendrier hebdomadaire avec une ligne par technicien',
        'Comparez les disponibilités ligne par ligne et passez d’une semaine à l’autre pour trouver une plage pour une inspection.',
      ],
      schedule: [
        'Fixer la visite',
        'Formulaire de visite avec client, heure et durée',
        'Choisissez le client et l’équipement, puis indiquez l’heure, la durée et les points à vérifier. Le système bloque tout chevauchement pour un même technicien.',
      ],
      visit: [
        'Sur place',
        'Ordre d’intervention avec équipement et notes',
        'Le bon réunit numéro de série, contact sur place, notes et liste de contrôle. Le technicien peut y modifier l’état de la mission.',
      ],
      report: [
        'Transmettre le rapport',
        'Aperçu du rapport d’intervention imprimable',
        'Le rapport reprend le technicien, l’équipement et les notes de la visite. Le bureau l’imprime sans nouvelle saisie.',
      ],
    },
    lenses: [
      [
        'Planning du jour',
        'Une intervention reste à attribuer. La planification peut comparer les créneaux avant de choisir un technicien.',
      ],
      [
        'État des interventions',
        'La vue distingue les nouvelles demandes des visites planifiées. Le tableau permet de comparer les priorités.',
      ],
    ],
    title: 'Service terrain',
    discipline: 'Interventions et planning',
    area: [
      'Interventions sur site',
      'Planifiez les visites selon les équipes, les équipements et le temps sur place. Le compte rendu devient un rapport exploitable au bureau.',
    ],
    summary: 'Coordonnez les demandes, le planning des techniciens et les rapports de fin d’intervention.',
    roles: 'Équipes de planification, techniciens itinérants et personnel administratif',
    problem:
      'Un appel urgent bouleverse la journée. Il faut trouver un technicien disponible, identifier les équipements sur place et consulter la dernière intervention.',
    architecture:
      'React et TypeScript avec Vite. Le navigateur conserve les données dans localStorage. Chaque ordre relie clients, techniciens et équipements par identifiant.',
    limits:
      'Le calendrier et les impressions utilisent les données locales. Les modifications ne sont pas synchronisées avec les appareils des techniciens.',
    story: 'De l’appel au rapport',
    insight: 'Encore une place au planning ?',
    detail:
      'Deux interventions peuvent se chevaucher même si elles commencent à des heures différentes. Le contrôle compare les plages horaires et exclut les visites terminées, annulées ou en cours de modification.',
  },
  receipt: {
    screens: {
      stores: [
        'Tous les sites',
        'Tableau des stocks, mouvements et commandes en cours',
        'La vue réunit niveaux de stock, seuils de réapprovisionnement et commandes en cours. Elle se filtre par entrepôt. Un transfert change la répartition sans modifier le total.',
      ],
      receive: [
        '36 commandés',
        'Commande de 36 flexibles pour Modène',
        'La commande précise le fournisseur et l’entrepôt. La totalité reste à livrer. Aucun flexible de cette commande ne peut encore être réservé.',
      ],
      twelve: [
        '12 livrés',
        'Réception partielle de 12 unités',
        'Le magasinier saisit uniquement les unités à quai. Le système vérifie le solde à livrer avant de confirmer.',
      ],
      partial: [
        '24 en attente',
        'Commande mise à jour après le premier arrivage',
        'Les achats voient le solde sur la commande initiale. L’historique conserve la première réception lorsque le reste arrive.',
      ],
      ledger: [
        'Suivre l’entrée',
        'Journal avec référence à la commande d’achat',
        'Le journal affiche 12 unités de plus à Modène. Une référence relie cette hausse à la commande d’achat.',
      ],
      sales: [
        'Réserver et expédier',
        'Commandes clients et états de traitement',
        'La confirmation réserve les unités. L’expédition réduit le stock physique et libère la réservation. La clôture ne change plus le stock.',
      ],
    },
    lenses: [
      [
        'Mouvements de stock',
        'Comparez entrées et sorties puis retrouvez la transaction à l’origine de la variation dans le journal.',
      ],
      [
        'Répartition du stock',
        'La valeur totale est ventilée par catégorie. Le filtre par site donne le détail d’un entrepôt.',
      ],
    ],
    title: 'Stock et achats',
    discipline: 'Stocks et approvisionnement',
    area: [
      'Stocks et achats',
      'Coordonnez achats, stocks et engagements commerciaux, même en cas de livraison partielle ou de marchandises déjà réservées.',
    ],
    summary:
      'Suivez les marchandises de la livraison fournisseur à la réservation client en passant par la mise à jour du stock.',
    roles: 'Acheteurs, équipes logistiques et administration des ventes',
    problem:
      'Le fournisseur livre un tiers de la commande. Les achats doivent réclamer le solde, l’entrepôt mettre le stock à jour et les commerciaux savoir ce qu’ils peuvent promettre.',
    architecture:
      'React et TypeScript avec Vite et localStorage. Chaque transaction met à jour le stock du site et ajoute un mouvement. Les montants sont calculés en centimes entiers.',
    limits:
      'Les stocks restent dans le navigateur. Aucun lien actif avec les fournisseurs, les transporteurs ou la comptabilité.',
    story: 'Une livraison en deux temps',
    insight: 'Que peut promettre la vente ?',
    detail:
      'Le stock disponible correspond au stock physique moins les réservations. Cette règle protège les unités promises lors d’un transfert ou d’une correction d’inventaire.',
  },
  documents: {
    screens: {
      paper: [
        'Le poste de contrôle',
        'Volumes, catégories, traitement et échéances des documents',
        'La vue distingue les documents en attente de décision des dossiers traités. La recherche porte sur le fournisseur, les champs extraits et le texte intégral.',
      ],
      inbox: [
        'Recevoir le fichier',
        'Boîte de réception et filtres de contrôle',
        'La boîte accepte PDF, textes et images. Filtrez les dossiers par catégorie, état ou anomalie de validation.',
      ],
      templates: [
        'Choisir les règles',
        'Modèles de factures, certificats et autres documents',
        'Le modèle définit les libellés, types et champs requis. Une facture exige une référence de commande, un certificat une date d’expiration.',
      ],
      extracted: [
        'Vérifier les montants',
        'Texte de facture et valeurs extraites côte à côte',
        'Comparez le sous-total de 900 et la taxe de 198 au total de 1 098. Un numéro en double ou un total incohérent empêche l’approbation.',
      ],
      approve: [
        'Prendre une décision',
        'File de validation et commandes de correction ou de refus',
        'Demandez une correction, refusez avec un motif ou approuvez. L’historique suit les changements d’état. Les métadonnées validées s’exportent en CSV ou JSON.',
      ],
      expiry: [
        'Suivre les échéances',
        'Certificats expirés et renouvellements à venir',
        'La vue signale les certificats expirés et les renouvellements proches. Une référence relie le document à son remplaçant.',
      ],
    },
    lenses: [
      [
        'Commandes de validation',
        'La personne responsable peut demander une correction, motiver un refus ou approuver le document.',
      ],
      [
        'Catégories de documents',
        'Chaque catégorie possède ses champs et ses contrôles. Le modèle définit les éléments à confirmer.',
      ],
    ],
    title: 'Flux documentaires',
    discipline: 'Traitement et validation',
    area: [
      'Documents et automatisation',
      'Extrayez les champs, contrôlez les chiffres et transmettez les anomalies à une personne chargée de les vérifier. Nous pouvons aussi concevoir une saisie assistée par IA si un modèle fixe ne suffit pas.',
    ],
    summary:
      'Transformez les fichiers reçus en données vérifiées, avec une file de contrôle et un historique des validations.',
    roles: 'Comptabilité, personnes chargées du contrôle et de la validation',
    problem:
      'Une facture peut comporter un total incorrect, une référence manquante ou un numéro déjà utilisé. Le contrôle doit repérer ces erreurs avant la demande d’approbation.',
    architecture:
      'React, TypeScript et Vite. PDF.js lit le texte sélectionnable. IndexedDB conserve les fichiers et localStorage les métadonnées et modèles. Des règles basées sur les libellés extraient les champs.',
    limits:
      'Les scans exigent une saisie manuelle, sans OCR ni IA. Huit des quarante fiches d’exemple comportent un PDF généré.',
    story: 'Le contrôle d’un document',
    insight: 'Et pour un document scanné ?',
    detail:
      'Un modèle repère les libellés du texte sélectionnable. Les valeurs d’un scan se saisissent à la main. Dans les deux cas, les mêmes contrôles précèdent la validation.',
  },
  enquiry: {
    screens: {
      craft: [
        'Un petit atelier',
        'Accueil de l’atelier avec présentation et céramiques artisanales',
        'La boutique en anglais et en italien présente l’artisan puis guide les visiteurs vers ses collections d’objets faits main.',
      ],
      craftlist: [
        'Parcourir la collection',
        'Collection de figurines de chats et filtres',
        'Les filtres par collection, catégorie et ambiance se combinent. L’adresse conserve la sélection pour retrouver les mêmes pièces.',
      ],
      piece: [
        'Choisir une pièce',
        'Fiche de Marmalade Siesta avec quantité et consigne',
        'Le prix de Marmalade Siesta est sur demande. La fiche permet de préciser la quantité et de laisser une consigne avant le devis.',
      ],
      cart: [
        'Garder les détails',
        'Panier avec article et consigne personnalisée',
        'Chaque ligne réunit la pièce, ses options et sa consigne. Des instructions différentes créent des lignes distinctes. Un exemplaire unique est limité à une unité.',
      ],
      letter: [
        'Préparer la demande',
        'Sélection et formulaire de demande',
        'Le client vérifie la sélection, la destination, la date souhaitée et ses coordonnées. La validation précède la confirmation locale.',
      ],
    },
    lenses: [
      [
        'Une sélection pour l’artisan',
        'Le panier conserve la pièce, la quantité et la consigne du client jusqu’à la demande.',
      ],
      [
        'Marmalade Siesta',
        'Les filtres par collection et par ambiance offrent deux façons de découvrir cette figurine artisanale.',
      ],
    ],
    title: 'Atelier créatif',
    discipline: 'Commandes sur mesure',
    area: [
      'Commandes sur mesure',
      'Conservez les choix, les quantités et les souhaits de livraison jusqu’à la demande de devis.',
    ],
    summary: 'Recueillez les choix et les souhaits de livraison avant que l’artisan établisse son devis.',
    roles: 'Clients et artisans indépendants',
    problem:
      'Disponibilité, délai et prix d’une pièce artisanale se discutent souvent. La boutique doit recueillir dès le départ les souhaits précis du client.',
    architecture:
      'Next.js App Router, React et TypeScript. Le catalogue traduit, un réducteur de panier et le stockage du navigateur préservent la sélection.',
    limits: 'La confirmation est simulée. Aucun message, paiement ou réservation ne parvient à l’artisan.',
    story: 'Une demande pour l’artisan',
    insight: 'Quand le prix se discute',
    detail:
      'Le panier distingue prix fixes, prix de départ et prix sur demande. Le récapitulatif groupe les montants connus par devise et laisse à l’artisan le soin de préciser le reste.',
  },
  interiors: {
    screens: {
      casa: [
        'Tout part de la pièce',
        'Accueil italien avec un séjour meublé',
        'Les points interactifs dans les pièces, les pages de designers et les collections éditoriales ouvrent sur un catalogue bilingue de 24 objets.',
      ],
      sofas: [
        'Affiner la sélection',
        'Catalogue de canapés et filtres',
        'Le passage de l’italien à l’anglais conserve la page. La recherche reconnaît les deux langues et combine designer, matière, prix et disponibilité.',
      ],
      finish: [
        'Choisir la finition',
        'Canapé Modulo, galerie et trois finitions',
        'Le canapé Modulo existe en trois finitions. Comparez les images, les dimensions et les conseils d’entretien avant de choisir une variante ou de garder un favori.',
      ],
      bag: [
        'Garder la variante',
        'Panier avec le canapé en finition naturelle',
        'Le panier identifie le canapé par produit et finition. Une autre finition crée une ligne distincte que le client peut modifier séparément.',
      ],
      checkout: [
        'Vérifier la livraison',
        'Coordonnées, livraison et récapitulatif de commande',
        'La simulation sépare coordonnées, mode de livraison et vérification finale. Le récapitulatif du panier reste visible pendant les trois étapes.',
      ],
    },
    lenses: [
      [
        'Une finition précise',
        'La finition naturelle a été choisie. Les autres finitions du même canapé restent sur des lignes distinctes.',
      ],
      [
        'Sélection de mobilier',
        'Combinez les filtres de matière, de prix et de designer ou enregistrez un favori pour plus tard.',
      ],
    ],
    title: 'Mobilier design',
    discipline: 'Mobilier en ligne',
    area: [
      'Commerce en ligne',
      'Réunissez inspirations, variantes de produits et règles de livraison dans une boutique multilingue.',
    ],
    summary:
      'Passez d’une pièce aménagée au choix de la finition, à la sélection enregistrée et au mode de livraison.',
    roles: 'Acheteurs de mobilier et amateurs de design',
    problem:
      'On découvre un meuble dans une pièce, puis on choisit matière, couleur et dimensions. Ces choix doivent rester accessibles après un changement de langue ou un retour aux favoris.',
    architecture:
      'Export statique Next.js, TypeScript et React Context. Données localisées, filtres dans l’URL et état versionné dans le navigateur.',
    limits:
      'Le catalogue fictif utilise des photos d’illustration. La commande reste en mémoire, sans paiement, expédition ni service de compte.',
    story: 'Aménager une pièce',
    insight: 'Que retrouve-t-on au retour ?',
    detail:
      'Au retour, la boutique compare références, variantes et quantités au catalogue. Prix, remises et livraison se calculent en centimes. Les coordonnées ne sont pas conservées durablement.',
  },
}
