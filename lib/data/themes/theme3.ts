import { Theme } from "@/lib/types";

export const theme3: Theme = {
  slug: "violations-fautes-sanctions",
  number: 3,
  title: "Violations, fautes et sanctions",
  shortTitle: "Violations & fautes",
  color: "from-red-600 to-orange-600",
  icon: "AlertTriangle",
  duration: "5h de formation",
  level: "Intermédiaire",
  wordCountApprox: 2900,
  intro:
    "C'est le cœur technique du métier d'arbitre : distinguer une violation d'une faute, qualifier correctement une faute personnelle, technique, antisportive ou disqualifiante, et appliquer la sanction juste. Une erreur de qualification peut totalement dénaturer une rencontre. Ce module détaille l'ensemble des violations de temps et de manipulation du ballon (marcher, reprise de dribble, 3/5/8/24 secondes) ainsi que les quatre grandes catégories de fautes prévues par le règlement FIBA, avec leurs conséquences précises sur le déroulement du jeu.",
  objectives: [
    "Distinguer clairement une violation d'une faute",
    "Identifier et sanctionner un marcher et une reprise de dribble",
    "Maîtriser les règles des 3, 5, 8 et 24 secondes",
    "Qualifier une faute personnelle et connaître ses conséquences",
    "Reconnaître une faute technique et appliquer la procédure adéquate",
    "Distinguer une faute antisportique d'une faute disqualifiante",
    "Comprendre les sanctions cumulées (fautes d'équipe, disqualification, exclusion)",
  ],
  summary: [
    "1. Violation vs faute : la distinction fondamentale",
    "2. Le marcher (marching violation)",
    "3. La reprise de dribble",
    "4. La règle des 3 secondes",
    "5. La règle des 5 secondes",
    "6. La règle des 8 secondes",
    "7. La règle des 24 secondes",
    "8. La faute personnelle",
    "9. La faute technique",
    "10. La faute antisportive",
    "11. La faute disqualifiante",
    "Cas pratiques",
    "Exercices et quiz",
  ],
  chapters: [
    {
      id: "violation-vs-faute",
      title: "1. Violation vs faute : la distinction fondamentale",
      content: [
        "Une violation est une infraction aux règles qui n'implique pas de contact illégal entre joueurs : elle concerne la manipulation du ballon, les déplacements, ou le respect des délais de jeu. Sa sanction est presque toujours la perte du ballon au profit de l'équipe adverse, sans autre conséquence disciplinaire.",
        "Une faute, en revanche, implique un contact illégal avec un adversaire (ou un comportement antisportif), et entraîne des conséquences cumulatives : elle est comptabilisée individuellement au joueur, collectivement à l'équipe, et peut déboucher sur des lancers francs selon le nombre de fautes d'équipe déjà commises dans la période.",
        "Cette distinction est essentielle car elle détermine le vocabulaire gestuel de l'arbitre (voir thème 4), la procédure de reprise du jeu, et la manière dont la table de marque doit enregistrer l'incident sur la feuille de marque.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Violation = pas de contact, perte de balle uniquement. Faute = contact illégal ou comportement antisportif, avec conséquences cumulatives (fautes de joueur, d'équipe, lancers francs).",
      },
    },
    {
      id: "marcher",
      title: "2. Le marcher (marching violation)",
      content: [
        "Le marcher se produit lorsqu'un joueur en possession du ballon, sur une surface de jeu, se déplace illégalement avec un ou les deux pieds au-delà des limites autorisées par les règles de pivot. Le concept clé est le « pied de pivot » : une fois établi (au moment de l'arrêt), ce pied ne peut plus être levé et reposé au sol tant que le joueur n'a pas lâché le ballon (passe ou tir).",
        "Depuis les clarifications FIBA sur le « gather step » (temps de rassemblement), un joueur qui attrape le ballon en mouvement dispose de deux appuis supplémentaires avant de devoir dribbler, passer ou tirer, ce qui a complexifié l'appréciation visuelle du marcher pour les arbitres, en particulier sur les phases de pénétration rapide.",
        "L'arbitre doit observer précisément le moment où le joueur prend le contrôle du ballon (le moment du « gather ») pour déterminer combien d'appuis lui sont encore autorisés. Un marcher est souvent plus facile à détecter lorsqu'un joueur glisse ou traîne le pied de pivot au sol, ou lorsqu'il change de pied de pivot en cours d'action.",
        "La sanction est une perte de balle : remise en jeu pour l'équipe adverse au point le plus proche de l'infraction (hors zone interdite derrière le panneau).",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Le pied de pivot ne peut pas être levé puis reposé sans que le ballon soit lâché. Le « gather step » autorise deux appuis supplémentaires après la prise de contrôle du ballon en mouvement.",
      },
    },
    {
      id: "reprise-dribble",
      title: "3. La reprise de dribble",
      content: [
        "Un joueur qui a terminé son dribble (ballon tenu à deux mains ou stabilisé dans une main sans contact du sol) ne peut pas recommencer à dribbler tant qu'il n'a pas perdu le contrôle du ballon suite à un tir, une passe touchée par un adversaire, ou un contact d'un adversaire ayant fait perdre le contrôle du ballon.",
        "La reprise de dribble est une violation fréquente chez les jeunes joueurs qui, après avoir arrêté leur dribble pour se protéger du ballon, tentent de repartir en dribble pour éviter la défense. L'arbitre doit clairement identifier le moment où le dribble s'est arrêté (contrôle des deux mains, ou ballon posé dans une main de façon stable) avant de sanctionner la reprise.",
        "Un dribble légal peut être interrompu par un contact de l'adversaire (contre, déviation) sans que cela constitue la fin du dribble : le joueur peut alors reprendre normalement son dribble, ce n'est pas une violation.",
        "La sanction, comme pour le marcher, est la perte du ballon au profit de l'équipe adverse.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Une fois le dribble terminé (contrôle établi), impossible de redribbler sans passe, tir, ou contact adverse ayant fait perdre le contrôle du ballon.",
      },
    },
    {
      id: "3-secondes",
      title: "4. La règle des 3 secondes",
      content: [
        "Un joueur attaquant ne peut pas rester plus de 3 secondes consécutives dans la zone restrictive adverse (la « raquette ») pendant que son équipe est en possession du ballon vivant dans son camp d'attaque. Le décompte s'arrête si le joueur quitte la zone (un pied entièrement à l'extérieur) ou si sa propre équipe perd le contrôle du ballon (tir tenté, perte de balle, faute sifflée).",
        "Une tolérance raisonnable est accordée par les arbitres lorsque le joueur est activement en train de sortir de la zone dans le temps réglementaire ou lorsqu'un tir est sur le point d'être tenté, afin de ne pas sanctionner de manière trop mécanique une fraction de seconde de dépassement.",
        "La sanction est une perte de balle immédiate pour l'équipe attaquante, avec remise en jeu pour l'équipe défensive depuis la ligne de touche la plus proche.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "3 secondes maximum dans la raquette adverse pour un attaquant, décompte remis à zéro dès qu'il sort ou que sa possession se termine.",
      },
    },
    {
      id: "5-secondes",
      title: "5. La règle des 5 secondes",
      content: [
        "La règle des 5 secondes s'applique à plusieurs situations distinctes : la remise en jeu (le joueur doit lâcher le ballon dans les 5 secondes suivant sa mise à disposition), le joueur étroitement marqué (un attaquant tenant le ballon, marqué à moins d'un mètre par un défenseur, doit passer, dribbler ou tirer dans les 5 secondes), et certaines situations d'entre-deux.",
        "Le « marquage étroit » nécessite une vigilance particulière de l'arbitre : il doit évaluer en continu la distance entre l'attaquant et son défenseur, et déclencher mentalement le décompte dès que cette proximité est établie alors que le joueur est immobile ou en position de triple menace sans action.",
        "La sanction, dans tous les cas, est une perte de balle au profit de l'équipe adverse.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "5 secondes pour : remettre en jeu, agir en cas de marquage étroit sur porteur de balle immobile. Sanction : perte de balle.",
      },
    },
    {
      id: "8-secondes",
      title: "6. La règle des 8 secondes",
      content: [
        "Une équipe qui obtient le contrôle du ballon dans sa zone arrière (son propre camp défensif) dispose de 8 secondes pour faire franchir intégralement la ligne médiane au ballon et amener le jeu en zone avant. Le décompte démarre dès que le ballon est touché par un joueur dans le camp arrière (remise en jeu, interception, rebond).",
        "Le ballon doit être totalement passé la ligne médiane (le ballon ET les deux pieds du joueur porteur, ou le ballon seul en cas de passe) pour que la règle soit respectée ; un pied encore sur ou derrière la ligne alors que le ballon est en zone avant maintient la violation potentielle.",
        "L'arbitre en position de Trail est généralement responsable du décompte visuel de cette règle, la ligne médiane étant dans sa zone de responsabilité principale (voir thème 2).",
        "La sanction est une perte de balle immédiate pour l'équipe fautive, avec remise en jeu pour l'équipe défensive sur la ligne de touche à hauteur de la ligne médiane.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "8 secondes pour faire franchir intégralement le ballon en zone avant depuis la zone arrière. Zone de responsabilité principale : l'arbitre Trail.",
      },
    },
    {
      id: "24-secondes",
      title: "7. La règle des 24 secondes",
      content: [
        "Une équipe en possession du ballon dispose de 24 secondes pour tenter un tir qui touche l'anneau (le tir doit quitter la main du tireur avant l'expiration du délai, et le ballon doit toucher l'arceau, sinon la violation est sifflée dès que le chronomètre affiche zéro sans contact avec l'anneau).",
        "Comme évoqué dans le thème 1, un rebond offensif conservé par l'attaque après un tir ayant touché l'anneau entraîne une réinitialisation de l'horloge à 14 secondes (si elle affichait plus de 14 secondes), et non à 24 secondes complètes.",
        "L'arbitre doit être attentif au geste de la table de marque signalant l'expiration du temps (signal sonore distinct), mais reste seul juge en cas de tir proche de l'expiration : si le ballon a quitté la main du tireur avant le signal, le panier est validé même si le buzzer retentit avant que le ballon ne touche l'anneau.",
        "La sanction en cas de violation est une perte de balle pour l'équipe fautive, remise en jeu accordée à l'équipe adverse.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "24 secondes pour tenter un tir touchant l'anneau ; 14 secondes en cas de rebond offensif conservé après un tir ayant touché l'arceau. Le geste du tireur avant le buzzer prime sur le signal sonore.",
      },
    },
    {
      id: "faute-personnelle",
      title: "8. La faute personnelle",
      content: [
        "Une faute personnelle est un contact illégal entre deux adversaires pouvant survenir en attaque comme en défense : blocage illégal, poussette, tenue de maillot, charge offensive, main tenue, etc. Elle est individuellement attribuée au joueur fautif et comptabilisée dans son capital de fautes personnelles (5 fautes = exclusion en FIBA senior, sauf variantes selon compétitions).",
        "Elle est également comptabilisée comme faute d'équipe sur la période en cours : à partir de la 5e faute d'équipe dans un quart-temps, chaque faute personnelle supplémentaire de la défense (dite « faute de bonus » ou « situation de bonus ») donne lieu à des lancers francs pour l'attaquant, même en l'absence de tir.",
        "Sur une faute commise pendant un tir réussi, le panier est validé et un lancer franc supplémentaire est accordé. Sur une faute pendant un tir manqué, 2 ou 3 lancers francs sont accordés selon la zone de tir (2 points ou 3 points).",
        "L'arbitre doit qualifier précisément le type de contact (main, corps, bras) pour appliquer la sanction exacte et utiliser le bon signal gestuel (voir thème 4).",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "5 fautes personnelles = exclusion du joueur (FIBA senior). À partir de la 5e faute d'équipe sur la période, chaque faute défensive supplémentaire entraîne des lancers francs (situation de bonus).",
      },
    },
    {
      id: "faute-technique",
      title: "9. La faute technique",
      content: [
        "La faute technique sanctionne un comportement antisportif sans contact physique avec un adversaire : contestation véhémente d'une décision, langage injurieux, geste déplacé, retard délibéré du jeu, ou non-respect des procédures (entrée sur le terrain sans autorisation, par exemple).",
        "Elle peut être sifflée à l'encontre d'un joueur, d'un remplaçant, d'un entraîneur ou d'un membre du banc. Elle entraîne systématiquement 2 lancers francs pour l'équipe adverse (1 lancer franc dans certaines compétitions jeunes) suivis de la reprise du jeu au point où il avait été interrompu, avec possession accordée à l'équipe non fautive dans la plupart des configurations.",
        "Deux fautes techniques cumulées par la même personne dans un même match entraînent automatiquement son exclusion (disqualification) de la rencontre.",
        "L'arbitre doit rester factuel et mesuré dans l'attribution d'une faute technique : elle sanctionne un comportement, pas une simple contestation raisonnable et respectueuse d'une décision (voir thème 6 sur la gestion de l'autorité).",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Faute technique = comportement antisportif sans contact. 2 lancers francs + possession. Deux fautes techniques cumulées = exclusion automatique.",
      },
    },
    {
      id: "faute-antisportive",
      title: "10. La faute antisportive",
      content: [
        "Une faute antisportive est un contact illégal jugé excessif, disproportionné, ou commis sans réelle intention de jouer le ballon (par exemple : une faute délibérée par-derrière sur un joueur en position de marquer facilement, un coup porté avec une intensité disproportionnée par rapport à l'enjeu du jeu).",
        "Elle entraîne toujours 2 lancers francs (ou 3 si le contact intervient pendant une tentative de tir à 3 points) suivis de la possession du ballon en zone avant pour l'équipe non fautive, quelle que soit l'issue des lancers francs — une sanction nettement plus lourde qu'une faute personnelle classique.",
        "Deux fautes antisportives cumulées par le même joueur entraînent son exclusion automatique de la rencontre.",
        "L'arbitre doit distinguer la faute antisportive d'une faute personnelle dure mais légitime dans l'action de jeu : le critère central est l'intention de jouer réellement le ballon et la proportionnalité du contact avec la situation de jeu.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Faute antisportive = contact excessif ou sans intention de jouer le ballon. 2 ou 3 lancers francs + possession. Deux fautes antisportives cumulées = exclusion.",
      },
    },
    {
      id: "faute-disqualifiante",
      title: "11. La faute disqualifiante",
      content: [
        "La faute disqualifiante sanctionne un comportement d'une extrême gravité : geste violent, comportement antisportif flagrant, propos ou gestes discriminatoires, agression envers un officiel, un joueur ou un spectateur. Elle entraîne l'exclusion immédiate et définitive de la personne concernée pour le reste de la rencontre.",
        "Elle s'accompagne de 2 lancers francs pour l'équipe adverse et de la possession du ballon, comme pour une faute antisportive, mais sans possibilité de retour en jeu pour la personne exclue, qui doit quitter l'enceinte de jeu (vestiaires) sous escorte si nécessaire.",
        "Une faute disqualifiante peut être signalée par n'importe quel arbitre de la rencontre, y compris rétroactivement dans certains cas de comportement gravissime constaté après coup par le biais d'un rapport disciplinaire transmis à la commission compétente.",
        "L'arbitre doit rester calme et procédural dans l'application de cette sanction extrême, en s'assurant de la sécurité de tous les acteurs présents avant de reprendre le jeu (voir thème 5 sur la gestion des tensions).",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Faute disqualifiante = exclusion immédiate et définitive pour comportement extrêmement grave. 2 lancers francs + possession pour l'équipe adverse.",
      },
    },
  ],
  caseStudies: [
    {
      title: "Cas 1 — Marcher sur pénétration rapide",
      situation:
        "Un attaquant reçoit une passe en pleine course, effectue deux appuis puis un troisième avant de tirer en suspension.",
      analysis:
        "Le « gather step » autorise un temps de rassemblement suivi de deux appuis avant de devoir agir. Un troisième appui avant le tir constitue un marcher si le ballon n'a pas encore quitté les mains du joueur.",
      decision:
        "L'arbitre siffle le marcher et accorde le ballon à l'équipe défensive pour une remise en jeu au point le plus proche.",
    },
    {
      title: "Cas 2 — Faute sur tir à 3 points raté avec bonus d'équipe",
      situation:
        "Un joueur tire à 3 points, rate son tir, et subit une faute manifeste du défenseur pendant le geste de tir. L'équipe défensive avait déjà 6 fautes d'équipe dans le quart-temps.",
      analysis:
        "Il s'agit d'une faute personnelle sur tireur à 3 points manqué : 3 lancers francs sont accordés, indépendamment de la situation de bonus d'équipe qui ne s'applique qu'en l'absence de tir.",
      decision:
        "L'arbitre accorde 3 lancers francs au joueur fautif, sans lien avec le bonus d'équipe puisque celui-ci concerne uniquement les fautes hors action de tir.",
    },
    {
      title: "Cas 3 — Contestation véhémente d'un entraîneur",
      situation:
        "Après une décision arbitrale contestée, un entraîneur se lève brusquement, hausse le ton et pointe du doigt l'arbitre en marchant vers le terrain.",
      analysis:
        "Ce comportement dépasse la contestation raisonnable admise (voir thème 6) et constitue une faute technique à l'encontre du banc.",
      decision:
        "L'arbitre siffle une faute technique, l'annonce clairement à la table et aux deux bancs, accorde 2 lancers francs à l'équipe adverse suivis de la possession du ballon.",
    },
  ],
  exercises: [
    {
      question:
        "Un attaquant reste 4 secondes dans la raquette adverse mais en sort avant que l'arbitre ne siffle. Que doit faire l'arbitre ?",
      answer:
        "Il doit tout de même siffler la violation des 3 secondes : la sortie de zone après dépassement du délai ne rend pas l'infraction caduque, l'arbitre siffle dès qu'il constate le dépassement.",
    },
    {
      question:
        "Un joueur commet sa 2e faute technique du match. Quelle est la conséquence ?",
      answer:
        "Il est automatiquement exclu (disqualifié) du reste de la rencontre, en plus des lancers francs accordés à chaque faute technique.",
    },
    {
      question:
        "Quelle est la différence de sanction en lancers francs entre une faute personnelle classique hors tir et une faute antisportive hors tir ?",
      answer:
        "Une faute personnelle hors tir ne donne des lancers francs que si l'équipe est en situation de bonus (5 fautes d'équipe ou plus). Une faute antisportive donne systématiquement 2 lancers francs (ou 3 si le contact a lieu pendant un tir à 3 points), quelle que soit la situation de bonus, suivis de la possession du ballon.",
    },
  ],
  reflectionQuestions: [
    {
      question:
        "Pourquoi la distinction entre faute personnelle dure et faute antisportive est-elle l'une des décisions les plus délicates pour un arbitre ?",
      guidance:
        "Réfléchissez au critère d'intention de jouer le ballon et de proportionnalité, qui reste une appréciation humaine et non un fait purement mécanique.",
    },
    {
      question:
        "Comment le \"gather step\" a-t-il complexifié la lecture du marcher pour les arbitres formés avant son introduction ?",
      guidance:
        "Pensez à l'évolution du jeu moderne (joueurs plus athlétiques, actions plus rapides) et à la nécessité d'adapter la lecture visuelle du moment de prise de contrôle du ballon.",
    },
  ],
  finalSummary: [
    "Une violation entraîne une simple perte de balle ; une faute entraîne des conséquences cumulatives (fautes de joueur, d'équipe, lancers francs).",
    "Le marcher se juge sur le respect du pied de pivot et du \"gather step\".",
    "La reprise de dribble est interdite une fois le dribble terminé, sauf déviation adverse.",
    "Les règles de temps (3, 5, 8, 24 secondes) structurent le rythme du jeu et exigent une vigilance constante de l'arbitre.",
    "La faute personnelle est individuelle et cumulative (5 fautes = exclusion) ; à partir de la 5e faute d'équipe, chaque faute défensive entraîne des lancers francs.",
    "La faute technique sanctionne un comportement antisportif sans contact ; deux fautes techniques cumulées entraînent l'exclusion.",
    "La faute antisportive sanctionne un contact excessif ou sans intention de jouer le ballon, avec une sanction plus lourde que la faute personnelle classique.",
    "La faute disqualifiante entraîne l'exclusion immédiate et définitive pour un comportement d'une extrême gravité.",
  ],
};
