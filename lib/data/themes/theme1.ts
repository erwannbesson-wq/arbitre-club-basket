import { Theme } from "@/lib/types";

export const theme1: Theme = {
  slug: "regles-fondamentales",
  number: 1,
  title: "Règles fondamentales du basket-ball",
  shortTitle: "Règles fondamentales",
  color: "from-orange-500 to-orange-600",
  icon: "BookOpen",
  duration: "3h30 — 4h de formation",
  level: "Débutant",
  wordCountApprox: 2400,
  intro:
    "Avant de pouvoir siffler un match dans de bonnes conditions, tout arbitre doit maîtriser parfaitement le socle réglementaire du basket-ball : les dimensions du terrain, le matériel homologué, la structure du temps de jeu et les mécanismes qui rythment une rencontre (remplacements, entre-deux, remises en jeu, temps morts, chronométrage). Ces règles, définies par la Fédération Internationale de Basketball (FIBA) et reprises par la Fédération Française de Basketball (FFBB), constituent le langage commun de tous les acteurs du jeu : joueurs, entraîneurs, table de marque et officiels. Ce module pose les fondations indispensables à tous les modules suivants : on ne peut pas juger un marcher, un 3 secondes ou un dépassement de temps si l'on ne connaît pas précisément le cadre dans lequel ces règles s'appliquent.",
  objectives: [
    "Connaître avec précision les dimensions et le tracé du terrain de basket-ball",
    "Identifier le matériel réglementaire (ballon, panneaux, maillots, chronomètres)",
    "Maîtriser la structure du temps de jeu (quarts-temps, prolongations, arrêts de jeu)",
    "Comprendre les procédures de remplacement et leurs conditions de validité",
    "Savoir gérer un entre-deux et la flèche de possession alternée",
    "Maîtriser les règles de remise en jeu et les délais associés",
    "Connaître les règles relatives aux temps morts (nombre, durée, moment)",
    "Comprendre les différents chronométrages (jeu, 24 secondes, 8 secondes, 5 secondes, 3 secondes)",
  ],
  summary: [
    "1. Le terrain de jeu et ses lignes",
    "2. Le matériel réglementaire",
    "3. La structure du temps de jeu",
    "4. Les remplacements",
    "5. L'entre-deux et la flèche de possession alternée",
    "6. Les remises en jeu",
    "7. Les temps morts",
    "8. Le chronométrage et ses différentes horloges",
    "Cas pratiques",
    "Exercices et quiz",
  ],
  chapters: [
    {
      id: "terrain",
      title: "1. Le terrain de jeu et ses lignes",
      content: [
        "Le terrain de basket-ball réglementaire FIBA mesure 28 mètres de long sur 15 mètres de large, mesurés à l'intérieur des lignes de délimitation. Ces lignes sont larges de 5 cm.",
        "Point réglementaire important : les lignes de délimitation du terrain (ligne de touche, ligne de fond) NE font PAS partie du terrain de jeu. Un joueur est hors des limites du terrain dès qu'une partie de son corps touche le sol sur la ligne ou en dehors (Règlement Officiel du Basketball, Règle 5). « Sur la ligne » = « hors du terrain », et non l'inverse. Attention à ne pas confondre : cette règle concerne uniquement les lignes de délimitation extérieures (touche, fond). Les lignes intérieures (ligne à 3 points, ligne de lancer-franc, lignes de la zone restrictive hors ligne de fond) appartiennent, elles, à la zone qu'elles délimitent.",
        "La ligne médiane partage le terrain en deux moitiés égales et déborde de 15 cm de chaque côté. Un cercle central de 1,80 m de rayon matérialise la zone où se déroule l'entre-deux initial.",
        "Les lignes de la zone restrictive (ne dites plus « la raquette » à l'oral — utilisez le terme officiel) délimitent une zone rectangulaire de 4,90 m de large (2,45 m de part et d'autre de l'axe du panier), entre la ligne de fond et la ligne de lancer franc, cette dernière étant tracée à 5,80 m de la face intérieure de la ligne de fond. Depuis la réforme FIBA, cette zone est un rectangle sur tous les terrains : l'ancien tracé en trapèze n'existe plus.",
        "La ligne à 3 points se trouve à 6,75 m du point projeté au sol du centre du panier, sur tout son tracé, y compris sur les côtés : c'est un demi-cercle de rayon constant relié à deux lignes parallèles à 0,90 m des lignes de touche (Règle 2). Toute réussite tirée avec un pied intégralement derrière cette ligne au moment du tir vaut 3 points.",
        "Les paniers sont installés à 3,05 m de hauteur, avec un panneau de 1,80 m de large sur 1,05 m de haut, positionné à 1,20 m de la ligne de fond. Le cercle a un diamètre intérieur de 45 cm.",
        "Pour l'arbitre, la connaissance précise de ces repères est essentielle : elle permet de juger instantanément un pied sur la ligne des 3 points, un pas dans la zone restrictive, ou un joueur hors des limites lors d'une remise en jeu. Ces repères visuels doivent devenir des automatismes de lecture du terrain.",
      ],
      newRuleBoxes: [
        {
          article: "Art. 2.5 — Le terrain de jeu",
          motif: "Plus grande souplesse dans le choix des couleurs des lignes, pour intégrer l'image de marque d'un événement, tout en gardant des exigences de visibilité et d'équité.",
          points: [
            "Toutes les lignes gardent 5 cm de largeur et doivent rester clairement visibles, avec un fort contraste.",
            "Les lignes de délimitation (touche, fond, remise en jeu, banc d'équipe) doivent toutes être de la même couleur.",
            "Le marquage doit être identique sur les deux demi-terrains (zone restrictive, demi-cercles de lancer-franc, ligne de lancer-franc, ligne à 3 points, demi-cercles de non-charge).",
            "La ligne médiane et le cercle central peuvent avoir une couleur différente des autres lignes.",
          ],
        },
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Les lignes de délimitation du terrain (touche, fond) N'appartiennent PAS au terrain : être dessus = être hors du terrain. La zone restrictive est un rectangle de 4,90 m de large. Le tir à 3 points se juge à 6,75 m sur tout le tracé, au moment de l'impulsion et du lâcher de balle, pas à la réception.",
      },
    },
    {
      id: "materiel",
      title: "2. Le matériel réglementaire",
      content: [
        "Le ballon de basket homologué en compétition senior masculine est de taille 7 (circonférence 74,9 à 78 cm, poids 567 à 650 g), tandis que la compétition féminine senior utilise une taille 6 (circonférence 72,4 à 73,7 cm). Les catégories jeunes (poussins, benjamins) utilisent généralement une taille 5, voire 3 pour le mini-basket.",
        "Chaque joueur porte un maillot numéroté de manière visible dans le dos et sur la poitrine. Les numéros autorisés en FIBA vont de 0, 00 à 99. Deux joueurs d'une même équipe ne peuvent pas porter le même numéro. Les équipements dangereux (bijoux, attelles rigides non protégées, casques durs) sont interdits ; l'arbitre effectue un contrôle visuel avant chaque match.",
        "La table de marque dispose d'un chronomètre de jeu, d'un appareil des 24 secondes (si le gymnase en est équipé — ce n'est pas systématique en club), d'une feuille de marque (ou logiciel FFBB), et de panneaux de fautes d'équipe. Le matériel de la table de marque conditionne directement le travail de l'arbitre : c'est avec elle qu'il coordonne les arrêts de jeu, les fautes, et les remplacements.",
        "Le panneau et le cercle doivent répondre à des normes strictes de rigidité et de fixation pour la sécurité des joueurs, en particulier lors des dunks ou des contacts avec la structure.",
        "Précision (Art. 1) : chaque fois que le règlement mentionne un « commissaire », cela s'applique désormais aussi au « délégué technique ». Peu d'impact au niveau club, où ces fonctions ne sont généralement pas présentes.",
      ],
      newRuleBoxes: [
        {
          article: "Art. 4.3 — Tenues",
          motif: "La suppression de l'obligation de rendre les chaussettes visibles/uniformes reflète les réalités pratiques de l'équipement moderne et réduit les interruptions administratives.",
          points: [
            "Maillots de la même couleur dominante devant/derrière (comme les shorts), manches courtes uniquement, maillot rentré dans le short. Les tenues « tout-en-un » sont autorisées.",
            "Chaussettes de la même couleur dominante pour tous les membres de l'équipe (l'exigence stricte de visibilité est assouplie).",
          ],
        },
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Avant chaque rencontre, l'arbitre principal contrôle le terrain, les paniers, les ballons homologués et l'équipement des joueurs. Ce contrôle fait partie intégrante de sa responsabilité et sera détaillé dans le thème 5.",
      },
    },
    {
      id: "temps-de-jeu",
      title: "3. La structure du temps de jeu",
      content: [
        "Un match FIBA senior international se joue en 4 quarts-temps de 10 minutes, avec une pause de 2 minutes entre les 1er/2e et 3e/4e quarts-temps, et 15 minutes de mi-temps. Dans notre club (comité Grand Est), les formats réellement appliqués selon la catégorie sont les suivants :",
        "U11 : 8 x 4 minutes, 1 minute de pause entre chaque quart-temps, 5 minutes de mi-temps.",
        "U13 : 4 x 8 minutes, 2 minutes entre Q1/Q2 et Q3/Q4, 5 minutes de mi-temps.",
        "U15 : 4 x 9 minutes, 2 minutes entre Q1/Q2 et Q3/Q4, 5 minutes de mi-temps.",
        "U18 à Séniors / Loisirs : 4 x 10 minutes, 2 minutes entre Q1/Q2 et Q3/Q4, 10 minutes de mi-temps (et non 15 minutes, qui est la référence FIBA senior internationale).",
        "Si le score est à égalité à l'issue du temps réglementaire, une prolongation de 5 minutes est jouée, précédée d'un entre-deux et d'une pause de 2 minutes. Autant de prolongations que nécessaire sont disputées jusqu'à ce qu'une équipe soit menante à l'issue d'une période.",
        "Le temps de jeu ne s'écoule que lorsque le ballon est « vivant » : dès qu'un arbitre siffle (faute, violation, ballon sorti, temps mort), le chronomètre est stoppé par la table de marque, sur signal de l'arbitre. La reprise du jeu (remise en jeu, lancer franc) redémarre le chronomètre au contact du ballon par un joueur sur le terrain, ou dès l'action de lancer pour les lancers francs.",
        "Exception « jeu rapide » (U11, U13, U15) : sur une remise en jeu en zone arrière, l'arbitre ne touche pas le ballon (il n'intervient pas pour le donner physiquement au joueur) : cela permet de fluidifier le jeu et de ne pas casser une transition rapide.",
        "L'arbitre a la responsabilité de vérifier constamment la concordance entre son propre décompte mental du temps et celui affiché à la table, notamment en fin de quart-temps où une erreur de chronométrage peut avoir des conséquences importantes sur le résultat.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "4x10 minutes en référence FIBA senior, mais des formats différents par catégorie au club : la mi-temps U18-Séniors-Loisirs est de 10 minutes, pas 15. Le chrono de jeu ne tourne que ballon vivant. Chez les jeunes (U11/U13/U15), l'arbitre ne touche pas le ballon sur une remise en zone arrière (jeu rapide).",
      },
    },
    {
      id: "remplacements",
      title: "4. Les remplacements",
      content: [
        "Un remplacement ne peut avoir lieu que lorsque le ballon est mort et le chronomètre arrêté, avant le signal de reprise du jeu donné par l'arbitre. Le remplaçant doit se présenter à la table de marque, s'asseoir ou se tenir dans la zone de remplacement, et attendre le signal sonore de l'officiel de table ainsi que l'autorisation de l'arbitre pour entrer sur le terrain.",
        "Les demandes de remplacement sont acceptées à tout moment où le jeu est arrêté, sauf exceptions prévues par le règlement (par exemple, après qu'un panier a été marqué contre l'équipe qui n'a pas demandé le temps mort, seule l'équipe adverse peut alors demander un remplacement). De plus, dans les catégories jeunes concernées par la règle du jeu rapide (U11, U13, U15), aucun remplacement ne peut avoir lieu sur une remise en jeu en zone arrière.",
        "L'arbitre le plus proche de la table gère l'autorisation d'entrée : il vérifie que le remplaçant est correctement équipé, que la table a bien enregistré le changement, puis autorise l'entrée d'un geste clair. Un remplacement non autorisé ou réalisé hors procédure peut donner lieu à une faute technique si un joueur entre sur le terrain sans autorisation alors que le jeu est encore vivant.",
        "En cas de blessure, un remplacement peut être imposé si le joueur blessé ne peut reprendre le jeu dans un délai de 15 secondes de jeu arrêté, afin de ne pas retarder indûment la rencontre.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Pas de remplacement pendant que le ballon est vivant, ni sur une remise en jeu en zone arrière pour les catégories U11/U13/U15. La procédure passe toujours par la table de marque et l'autorisation explicite de l'arbitre. Un joueur blessé qui ne peut reprendre après 15 secondes de jeu arrêté doit être remplacé.",
      },
    },
    {
      id: "entre-deux",
      title: "5. L'entre-deux et la flèche de possession alternée",
      content: [
        "Historiquement, chaque situation de ballon disputé (« jump ball ») donnait lieu à un entre-deux physique entre deux joueurs adverses. Depuis les évolutions réglementaires FIBA, seul l'entre-deux initial en tout début de match (et en début de chaque prolongation) est réalisé physiquement, au centre du terrain, entre deux joueurs désignés par leur équipe.",
        "Pour toutes les autres situations de ballon disputé en cours de match (double possession, ballon sorti simultanément par deux joueurs adverses, sortie de balle après un contact simultané), c'est la flèche de possession alternée qui détermine quelle équipe remet en jeu. La flèche, positionnée sur la table de marque, s'inverse après chaque utilisation.",
        "La direction de la flèche est déterminée pour la première fois par l'équipe qui n'a pas gagné l'entre-deux initial : celle-ci obtiendra la possession lors du premier ballon disputé suivant. À chaque utilisation, la flèche change de sens automatiquement, garantissant une alternance équitable sur toute la rencontre.",
        "L'arbitre doit identifier rapidement une situation de flèche : contact simultané des deux mains sur le ballon, double marcher simultané, ou toute situation où l'arbitre ne peut attribuer clairement la possession à une équipe. Le sifflet est immédiat, suivi du geste réglementaire (bras tendu, poing fermé, pointant la direction de l'attaque de l'équipe bénéficiaire).",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Un seul entre-deux physique par match (ou prolongation) : au début. Toutes les autres situations disputées se règlent par la flèche de possession alternée, qui s'inverse à chaque utilisation.",
      },
    },
    {
      id: "remises-en-jeu",
      title: "6. Les remises en jeu",
      content: [
        "Une remise en jeu s'effectue depuis l'extérieur du terrain, au point le plus proche de l'endroit où s'est produit l'incident (sortie de balle, faute, violation), sauf zones interdites derrière le panneau. Le joueur chargé de la remise dispose de 5 secondes pour se libérer du ballon après l'avoir reçu de l'arbitre ou l'avoir récupéré.",
        "Le joueur ne doit pas franchir la ligne de touche avec un pied tant qu'il n'a pas relâché le ballon, ni faire progresser le ballon latéralement de plus d'un mètre le long de la ligne (règle de progression limitée). Il ne peut pas non plus être touché par un adversaire qui empièterait sur le terrain pour gêner la remise. Rappel : pour les catégories U11/U13/U15, sur une remise en jeu en zone arrière, l'arbitre ne remet pas physiquement le ballon au joueur et aucun remplacement n'est autorisé à ce moment précis.",
        "Sur une remise en jeu consécutive à un panier marqué, le jeu redémarre depuis n'importe quel point derrière la ligne de fond, et l'équipe dispose de 8 secondes pour franchir la ligne médiane avec le ballon en zone avant (voir thème 3 pour les violations de temps).",
        "L'arbitre qui accorde la remise doit compter mentalement les 5 secondes, se positionner pour avoir une vision dégagée du porteur de balle et des défenseurs, et être prêt à siffler immédiatement toute violation de temps ou de ligne.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "5 secondes pour remettre en jeu. Le pied ne doit pas franchir la ligne avant le relâcher du ballon. Après un panier, remise possible n'importe où derrière la ligne de fond.",
      },
    },
    {
      id: "temps-morts",
      title: "7. Les temps morts",
      content: [
        "Chaque équipe dispose, en FIBA senior, de 2 temps morts en première mi-temps, 3 en seconde mi-temps (dont 2 maximum peuvent être pris dans les 2 dernières minutes du 4e quart-temps), et 1 temps mort supplémentaire par prolongation. Un temps mort dure 1 minute.",
        "La demande de temps mort doit être formulée par l'entraîneur ou l'entraîneur-adjoint (en l'absence du premier) auprès de la table de marque, à un moment où le ballon est mort et l'horloge arrêtée, ou lorsque son équipe a le contrôle du ballon (y compris pendant une remise en jeu, avant que le ballon ne soit relâché).",
        "L'officiel de table signale la demande à l'arbitre par un signal sonore distinct ; l'arbitre valide alors le temps mort par un geste réglementaire et indique à la table quelle équipe en bénéficie. Le décompte du temps mort commence dès que l'arbitre siffle et fait le geste.",
        "L'arbitre doit gérer la reprise du jeu après un temps mort : vérification des joueurs sur le terrain (5 par équipe), positionnement, et redémarrage du chronomètre uniquement au moment du contact du ballon lors de la remise en jeu.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "2 temps morts en 1ère période, 3 en 2e période (max 2 dans les 2 dernières minutes), 1 par prolongation. Chaque temps mort dure 1 minute.",
      },
    },
    {
      id: "chronometrage",
      title: "8. Le chronométrage et ses différentes horloges (arbitres confirmés)",
      content: [
        "Ce chapitre approfondit la coordination entre les 5 horloges du jeu ; il s'adresse en priorité aux arbitres confirmés, une fois les bases des chapitres précédents bien acquises.",
        "Le basket-ball moderne repose sur plusieurs chronomètres simultanés que l'arbitre doit connaître pour anticiper les situations : le chronomètre de jeu (10 minutes par quart-temps), le chronomètre des 24 secondes (temps maximum de possession pour tenter un tir), le décompte des 8 secondes (temps pour faire franchir le ballon en zone avant depuis la zone arrière), le décompte des 5 secondes (remise en jeu, joueur étroitement marqué en possession du ballon, entre-deux), et le décompte des 3 secondes (temps maximum dans la zone restrictive adverse pour un attaquant).",
        "Depuis l'évolution des règles FIBA de 2018, lorsque le ballon touche l'anneau lors d'un tir raté et reste en possession de l'attaque après un rebond offensif, l'horloge des 24 secondes est réinitialisée à 14 secondes (au lieu de 24) si elle affichait plus de 14 secondes.",
        "L'arbitre ne manipule pas directement ces chronomètres (gérés par la table de marque), mais il doit être capable de repérer une erreur d'affichage, de faire arrêter ou corriger une horloge, et de siffler immédiatement une violation de temps (24 secondes écoulées, 8 secondes dépassées, 5 secondes de remise en jeu non respectées, 3 secondes de zone). Une bonne coordination avec la table de marque, via des signaux clairs et un contact visuel régulier, est indispensable.",
        "En cas de dysfonctionnement de l'appareil des 24 secondes, l'arbitre principal peut décider de poursuivre le jeu en estimant lui-même le temps restant, en concertation avec la table, jusqu'à résolution du problème technique.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Cinq horloges à connaître : jeu (10 min), 24 secondes (ou 14 sur rebond offensif), 8 secondes (zone arrière), 5 secondes (remise/marquage/entre-deux), 3 secondes (zone restrictive). Le sifflet de l'arbitre prime toujours sur l'affichage.",
      },
    },
  ],
  caseStudies: [
    {
      title: "Cas 1 — Ballon disputé en fin de quart-temps",
      situation:
        "À 3 secondes de la fin du 2e quart-temps, deux joueuses adverses saisissent le ballon simultanément à deux mains chacune près de la ligne des 3 points. L'arbitre siffle immédiatement.",
      analysis:
        "Il s'agit d'une situation de ballon disputé (« jump ball »). Comme ce n'est pas le tout début de match ni une prolongation, aucun entre-deux physique n'est réalisé : c'est la flèche de possession alternée qui détermine l'équipe bénéficiaire.",
      decision:
        "L'arbitre regarde la flèche à la table de marque, l'annonce à voix haute, accorde la remise en jeu à l'équipe indiquée, puis fait basculer la flèche dans l'autre sens pour la prochaine situation similaire.",
    },
    {
      title: "Cas 2 — Remplacement demandé pendant un lancer franc",
      situation:
        "Un entraîneur demande un remplacement alors qu'un lancer franc est en cours de tir (les joueurs sont déjà positionnés autour de la raquette).",
      analysis:
        "Un remplacement ne peut être exécuté immédiatement pendant une séquence de lancers francs en cours si celle-ci doit se poursuivre (autres lancers à suivre) ou si le ballon reste en jeu directement après. La demande est enregistrée par la table mais son exécution est différée au prochain arrêt de jeu valable selon la situation (par exemple lorsqu'il n'y a plus de lancer franc supplémentaire et si le ballon devient mort).",
      decision:
        "L'arbitre indique à l'entraîneur et à la table que le remplacement est noté mais sera effectif au moment réglementaire suivant, sans interrompre la séquence de lancers francs en cours si les règles de la compétition l'exigent.",
    },
    {
      title: "Cas 3 — Un pied sur la ligne de touche au moment de la réception",
      situation:
        "Un joueur reçoit une passe et pose un pied exactement sur la ligne de touche, l'autre pied nettement à l'intérieur du terrain.",
      analysis:
        "Les lignes de délimitation du terrain (touche, fond) ne font pas partie du terrain de jeu : dès qu'une partie du corps touche le sol sur la ligne, le joueur est hors des limites.",
      decision:
        "L'arbitre siffle la sortie de balle/joueur hors des limites et accorde la remise en jeu à l'équipe adverse au point le plus proche.",
    },
    {
      title: "Cas 4 — Erreur d'affichage du chronomètre de jeu",
      situation:
        "En fin de 4e quart-temps, l'arbitre remarque que le chronomètre affiché à la table ne correspond pas à son propre décompte : il semble en retard de plusieurs secondes suite à un problème technique.",
      analysis:
        "L'arbitre a la responsabilité finale de la bonne tenue du temps de jeu. Il doit arrêter le jeu dès qu'il constate une anomalie manifeste, consulter la table de marque et le chronométreur, et si besoin, faire une estimation raisonnable du temps réellement écoulé en concertation avec son partenaire d'arbitrage.",
      decision:
        "L'arbitre siffle, fait corriger l'affichage sur la base des éléments disponibles (feuille de marque, décompte manuel), informe les deux bancs de la correction, puis reprend le jeu normalement.",
    },
  ],
  exercises: [
    {
      question:
        "Un joueur reçoit le ballon pour une remise en jeu sur la ligne de touche. Il piétine 6 secondes avant de faire la passe. Quelle est la sanction ?",
      answer:
        "Violation des 5 secondes de remise en jeu : le ballon est donné à l'équipe adverse pour une remise en jeu au même endroit.",
    },
    {
      question:
        "Combien de temps morts une équipe peut-elle prendre au maximum dans les deux dernières minutes du 4e quart-temps (règle FIBA) ?",
      answer:
        "2 temps morts maximum peuvent être pris dans les deux dernières minutes du 4e quart-temps, sur les 3 temps morts disponibles en seconde période.",
    },
    {
      question:
        "Lors d'un rebond offensif où le ballon touche l'anneau, l'horloge des 24 secondes affichait 18 secondes. Que doit afficher l'horloge après le rebond conservé par l'attaque ?",
      answer:
        "L'horloge doit être réinitialisée à 14 secondes, car elle affichait plus de 14 secondes avant le rebond offensif (règle FIBA 2018).",
    },
    {
      question:
        "Un joueur reçoit une passe et pose un pied exactement sur la ligne de touche, l'autre pied nettement à l'intérieur du terrain. Est-il « dans » ou « hors » du terrain ?",
      answer:
        "Il est hors du terrain : les lignes de délimitation (touche, fond) ne font pas partie de la surface de jeu. Un joueur est hors des limites dès qu'une partie de son corps touche le sol sur la ligne.",
    },
  ],
  reflectionQuestions: [
    {
      question:
        "Pourquoi la FIBA a-t-elle supprimé l'entre-deux physique pour la plupart des situations de ballon disputé en cours de match ?",
      guidance:
        "Réfléchissez aux enjeux de fluidité du jeu, de sécurité des joueurs (contacts physiques répétés) et d'équité (un joueur plus grand aurait un avantage systématique à chaque entre-deux).",
    },
    {
      question:
        "En quoi la maîtrise du chronométrage par l'arbitre influence-t-elle sa crédibilité auprès des joueurs et des entraîneurs ?",
      guidance:
        "Pensez à l'impact d'une erreur de temps en fin de match sur le résultat sportif, et à la confiance que les acteurs du jeu accordent à un arbitre rigoureux sur ces aspects.",
    },
  ],
  finalSummary: [
    "Les lignes de délimitation du terrain (touche, fond) NE font PAS partie du terrain : sur la ligne = hors du terrain.",
    "La zone restrictive est un rectangle de 4,90 m de large ; la ligne à 3 points est à 6,75 m sur tout son tracé.",
    "Le temps de jeu varie selon la catégorie au club (voir tableau du chapitre 3) ; le chrono ne s'écoule que ballon vivant.",
    "Les remplacements suivent une procédure stricte via la table de marque, avec des exceptions « jeu rapide » en U11/U13/U15.",
    "Un seul entre-deux physique par match ; toutes les autres situations disputées se règlent par la flèche de possession alternée.",
    "La remise en jeu impose un délai de 5 secondes et des règles de déplacement précises pour le joueur remettant en jeu.",
    "Les temps morts sont limités en nombre et en moment, avec des règles spécifiques en fin de match.",
    "Cinq horloges structurent le jeu (jeu, 24s/14s, 8s, 5s, 3s) : leur maîtrise conditionne la capacité de l'arbitre à sanctionner les violations de temps abordées dans le thème 3.",
    "Nouveautés 2026-2027 : souplesse des couleurs de lignes, tenue simplifiée (chaussettes), « commissaire » = aussi « délégué technique ».",
  ],
};
