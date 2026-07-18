import { Theme } from "@/lib/types";

export const theme2: Theme = {
  slug: "placement-mecanique",
  number: 2,
  title: "Placement et mécanique d'arbitrage",
  shortTitle: "Placement & mécanique",
  color: "from-blue-600 to-blue-800",
  icon: "Move",
  duration: "4h — 4h30 de formation",
  level: "Intermédiaire",
  wordCountApprox: 2600,
  intro:
    "Un arbitre techniquement compétent mais mal placé passera à côté des actions décisives. Le placement et la mécanique d'arbitrage — c'est-à-dire l'organisation des déplacements, des zones de responsabilité et des rotations entre officiels — constituent le cœur du métier d'arbitre. Ce module aborde l'arbitrage à un officiel (souvent utilisé dans les catégories jeunes ou les compétitions de proximité) puis, plus en détail, l'arbitrage à deux officiels, système de référence en club. L'objectif est de donner à l'arbitre les clés pour toujours avoir le meilleur angle de vue possible sur l'action, anticiper les transitions offense-défense, et coordonner ses déplacements avec son partenaire.",
  objectives: [
    "Comprendre les spécificités et limites de l'arbitrage à un seul officiel",
    "Maîtriser le système d'arbitrage à deux officiels (mécanique FIBA/FFBB)",
    "Identifier précisément les zones de responsabilité de l'arbitre meneur (Lead) et de l'arbitre suiveur (Trail)",
    "Adopter les déplacements adéquats en fonction des trajectoires du jeu",
    "Optimiser ses angles de vision pour juger les contacts et les limites de terrain",
    "Gérer efficacement les transitions rapides (contre-attaques, changements de possession)",
  ],
  summary: [
    "1. L'arbitrage à un officiel",
    "2. L'arbitrage à deux officiels : principes généraux",
    "3. Les zones de responsabilité : Lead et Trail",
    "4. Les déplacements de l'arbitre",
    "5. Les angles de vision et la lecture des contacts",
    "6. La gestion des transitions",
    "Cas pratiques",
    "Exercices et quiz",
  ],
  chapters: [
    {
      id: "un-officiel",
      title: "1. L'arbitrage à un officiel",
      content: [
        "Dans certaines compétitions de jeunes, en école de basket ou lors de manque d'effectifs d'arbitres, un seul officiel doit couvrir l'intégralité du terrain. Ce système impose des choix : l'arbitre unique doit se positionner de manière à toujours voir le porteur de balle ainsi que la zone la plus proche du cercle, quitte à sacrifier temporairement la vision d'une zone éloignée.",
        "La règle de base est de suivre une diagonale de déplacement lui permettant de rester à bonne distance de l'action (ni trop près, ce qui réduit le champ de vision, ni trop loin, ce qui empêche de juger les contacts), tout en anticipant les transitions pour ne jamais être pris à contre-pied par une contre-attaque.",
        "L'arbitre seul doit également apprendre à prioriser : il ne peut pas tout voir, donc il privilégie la zone où se trouve le ballon et les contacts physiques les plus probables (sous le panier, dans la zone restrictive), en acceptant de ne pas sanctionner certaines fautes lointaines et discrètes.",
        "Ce mode d'arbitrage reste formateur : il développe l'anticipation, le sens du placement et la gestion de l'autorité seul face à deux équipes, compétences qui serviront ensuite en duo.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Seul sur le terrain, l'arbitre privilégie systématiquement la zone du ballon et anticipe les transitions pour ne jamais se retrouver dos au jeu.",
      },
    },
    {
      id: "deux-officiels-principes",
      title: "2. L'arbitrage à deux officiels : principes généraux",
      content: [
        "Le système à deux officiels (mécanique FIBA, reprise par la FFBB) repose sur une répartition claire des rôles entre l'arbitre « Lead » — officiellement l'Arbitre de Tête, positionné près de la ligne de fond — et l'arbitre « Trail » — officiellement l'Arbitre de queue, positionné plus haut, généralement proche de la ligne médiane ou en zone arrière (terminologie du Manuel IOT FIBA — Techniques individuelles d'arbitrage ; « meneur/suiveur » restent des raccourcis pédagogiques corrects). Ces rôles s'échangent en permanence selon le sens de l'attaque.",
        "Le principe fondamental est la complémentarité des angles : pendant que le Lead observe le jeu sous le panier avec un angle rapproché, le Trail dispose d'une vision d'ensemble en hauteur, capable de juger les tirs extérieurs, les contre-attaques naissantes et les fautes plus excentrées.",
        "Principe du sandwich : à tout moment du jeu, l'action doit être « prise en sandwich » entre les deux arbitres — l'un devant, l'autre derrière le jeu — de manière à ce qu'aucune zone ne reste sans couverture. C'est le principe fondateur de toute la mécanique à deux officiels (Manuel IOT FIBA).",
        "Une bonne mécanique évite les « zones mortes » (zones non couvertes par aucun arbitre) et les doublons (deux arbitres qui regardent la même chose en délaissant une autre zone). Elle repose sur une communication non-verbale permanente : contact visuel entre les deux officiels à chaque changement de possession, signaux de rotation, et respect strict des diagonales de déplacement.",
        "Le passage du rôle de Trail à Lead (et inversement) s'effectue à chaque changement de sens d'attaque, généralement lors des transitions rapides ou lors des arrêts de jeu qui permettent une rotation contrôlée entre les deux officiels.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Lead = proche du panier, angle rapproché. Trail = en retrait, vision large. Les rôles s'échangent à chaque changement de sens du jeu.",
      },
    },
    {
      id: "zones-responsabilite",
      title: "3. Les zones de responsabilité : Lead et Trail",
      content: [
        "L'arbitre Lead se positionne le long de la ligne de fond, du côté opposé à la table de marque, à hauteur de la ligne de lancer franc environ. Sa zone de responsabilité principale couvre : les contacts sous le panier, les 3 secondes en zone restrictive, les rebonds, et les limites de la ligne de fond et de touche de son côté.",
        "L'arbitre Trail se positionne en hauteur, du côté de la table de marque, en retrait par rapport au jeu, généralement à michemin entre la ligne médiane et la ligne des 3 points du côté du ballon. Sa zone de responsabilité couvre : les tirs à mi-distance et à 3 points, le respect de la ligne médiane (règle des 8 secondes), les fautes en dehors de la zone restrictive, et les situations de contre-attaque naissante.",
        "Une zone de recouvrement existe volontairement entre Lead et Trail dans le « couloir central » près du panier, où les deux arbitres peuvent avoir une vision partielle de la même action : c'est une sécurité en cas d'obstruction visuelle de l'un des deux officiels par des joueurs.",
        "La clé d'une bonne répartition est la discipline : chaque arbitre reste responsable de sa zone même si une action semble spectaculaire ailleurs, sauf obstruction manifeste de son partenaire, auquel cas il peut intervenir en secours (« aide » entre officiels), toujours validée ensuite par une communication claire après l'action.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Chaque arbitre reste maître de sa zone. On n'empiète sur la zone du partenaire qu'en cas d'obstruction avérée de sa vision, jamais par réflexe.",
      },
    },
    {
      id: "deplacements",
      title: "4. Les déplacements de l'arbitre",
      content: [
        "Les déplacements de l'arbitre suivent des trajectoires précises appelées « diagonales » : le Trail se déplace le long d'une ligne diagonale reliant son côté de la ligne de fond à la zone proche de la ligne médiane, ajustant sa position selon l'avancée du ballon dans le camp attaquant.",
        "Le Lead, de son côté, se déplace principalement latéralement le long de la ligne de fond, glissant d'un côté à l'autre du panier pour toujours conserver un angle ouvert sur le porteur de balle et les joueurs postés bas.",
        "Les déplacements doivent toujours être effectués en '\''pas chassés'\'' (jamais dos au jeu), le regard constamment tourné vers l'action, pour ne manquer aucun développement soudain (perte de balle, faute rapide, contre-attaque).",
        "Un principe essentiel : « l'arbitre ne court jamais avec le jeu, il anticipe le jeu ». Cela signifie qu'il doit se déplacer légèrement en avance sur l'action prévisible plutôt que de réagir après coup, ce qui lui permet d'arriver en position avant que l'action décisive ne se produise.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Toujours se déplacer face au jeu, jamais dos à l'action. Anticiper la trajectoire probable du jeu plutôt que suivre le ballon a posteriori.",
      },
    },
    {
      id: "angles-de-vision",
      title: "5. Les angles de vision et la lecture des contacts",
      content: [
        "Un bon angle de vision permet de distinguer un contact réel d'un simple frôlement, une position légale de défense d'un déplacement illégal. La règle générale est de rechercher un angle qui place l'arbitre à distance suffisante (2 à 5 mètres selon la situation) et si possible perpendiculaire à la ligne de contact entre les deux joueurs concernés, plutôt que dans leur axe direct.",
        "La distance est essentielle : trop près, l'arbitre perd la vision d'ensemble et risque d'être lui-même gêné par les joueurs ; trop loin, il perd la capacité à distinguer la nature exacte du contact (bras, hanche, épaule).",
        "Le principe du « triangle de vision » aide à mémoriser la bonne posture : l'arbitre, le porteur de balle et le défenseur doivent former un triangle ouvert, jamais un alignement en ligne droite qui masquerait le contact réel.",
        "Sur les tirs extérieurs, le Trail privilégie une vision du tireur et du bloc éventuel du défenseur (possible faute sur le tir), tandis que le Lead surveille la zone sous le panier pour les rebonds et les contacts en position basse.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Rechercher systématiquement un angle perpendiculaire au contact, à distance raisonnable, jamais un alignement direct qui masque l'action.",
      },
    },
    {
      id: "transitions",
      title: "6. La gestion des transitions",
      content: [
        "Les transitions (changement rapide de possession, contre-attaque) sont les moments où les erreurs de placement sont les plus fréquentes. L'arbitre qui était Lead doit rapidement évaluer s'il devient Trail sur la nouvelle attaque, ou s'il reste en couverture de la zone qu'il vient de quitter le temps que son partenaire prenne le relais.",
        "La règle de base en transition rapide est la suivante : le premier arbitre à identifier la contre-attaque « sprinte » en zone arrière pour devenir Trail sur la nouvelle attaque, pendant que l'autre reste temporairement en couverture du reste du terrain avant de rejoindre sa position de Lead.",
        "Une communication visuelle rapide (regard, geste discret) entre les deux arbitres permet d'éviter que les deux officiels ne se retrouvent au même endroit, ou pire, qu'aucun des deux ne couvre la zone du panier en cours d'attaque.",
        "La gestion des transitions demande une bonne condition physique (développée dans le thème 5) et un travail d'anticipation qui s'acquiert avec l'expérience et le travail en binôme répété.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "En transition rapide, un arbitre sprinte pour devenir Trail sur la nouvelle attaque pendant que l'autre couvre temporairement le reste du terrain.",
      },
    },
  ],
  caseStudies: [
    {
      title: "Cas 1 — Contre-attaque après interception",
      situation:
        "L'arbitre Trail intercepte visuellement une passe interceptée par la défense qui part immédiatement en contre-attaque à l'autre bout du terrain.",
      analysis:
        "L'arbitre qui était Trail doit désormais devenir Lead sur la nouvelle attaque adverse (ou l'inverse selon sa position), ce qui implique un sprint rapide vers la ligne de fond opposée pour être en position avant l'arrivée des attaquants.",
      decision:
        "L'arbitre le mieux placé sprinte pour couvrir la zone sous le panier (nouveau Lead), tandis que son partenaire ralentit son replacement et devient Trail sur cette nouvelle séquence, en gardant un œil sur d'éventuelles fautes en zone arrière.",
    },
    {
      title: "Cas 2 — Action masquée par les joueurs",
      situation:
        "Lors d'un rebond disputé sous le panier, l'arbitre Lead se retrouve avec la vision bloquée par plusieurs joueurs regroupés, alors qu'un contact litigieux semble se produire.",
      analysis:
        "Le Trail, positionné plus haut avec un angle différent, peut avoir un aperçu partiel de l'action grâce à la zone de recouvrement prévue par la mécanique à deux officiels.",
      decision:
        "Si le Trail a une vision claire du contact et que le Lead était réellement masqué, il peut siffler la faute en secours, puis communiquer brièvement avec son partenaire pour confirmer la décision avant la reprise du jeu.",
    },
  ],
  exercises: [
    {
      question:
        "Quel arbitre (Lead ou Trail) est responsable de juger un tir à 3 points pris en angle, côté table de marque ?",
      answer:
        "Le Trail, car il dispose de l'angle de vision en hauteur nécessaire pour juger la position du pied par rapport à la ligne des 3 points sur les tirs extérieurs.",
    },
    {
      question:
        "Pourquoi un arbitre ne doit-il jamais se déplacer dos au jeu ?",
      answer:
        "Parce qu'il risque de manquer une action soudaine (perte de balle, faute, changement de possession) et de ne pas être en mesure de réagir à temps ou de perdre sa crédibilité en cas de décision manquée.",
    },
  ],
  reflectionQuestions: [
    {
      question:
        "En quoi la répartition Lead/Trail permet-elle d'éviter les zones mortes sur le terrain ?",
      guidance:
        "Pensez à la complémentarité des angles (rapproché vs. large) et à la zone de recouvrement volontaire près du cercle.",
    },
    {
      question:
        "Comment la condition physique influence-t-elle directement la qualité du placement en cours de match ?",
      guidance:
        "Un arbitre fatigué en fin de match anticipe moins bien les transitions et perd en réactivité sur ses déplacements, ce qui dégrade ses angles de vision.",
    },
  ],
  finalSummary: [
    "L'arbitrage à un officiel impose de prioriser la zone du ballon et d'anticiper les transitions.",
    "La mécanique à deux officiels repose sur une répartition claire des rôles Lead (sous le panier) et Trail (en hauteur), qui s'échangent selon le sens du jeu.",
    "Chaque arbitre reste responsable de sa zone, sauf obstruction avérée de la vision du partenaire.",
    "Les déplacements suivent des diagonales anticipées, jamais dos au jeu.",
    "Un bon angle de vision est perpendiculaire au contact, à distance raisonnable, formant un triangle ouvert.",
    "Les transitions rapides exigent une communication non-verbale immédiate pour éviter zones mortes et doublons.",
  ],
};
