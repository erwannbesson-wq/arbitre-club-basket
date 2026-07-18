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
    "C'est le cœur technique du métier d'arbitre : distinguer une violation d'une faute, qualifier correctement une faute personnelle, technique, disruptive, flagrante ou disqualifiante, et appliquer la sanction juste. Une erreur de qualification peut totalement dénaturer une rencontre. Ce module détaille l'ensemble des violations de temps et de manipulation du ballon (marcher, reprise de dribble, 3/5/8/24 secondes) ainsi que les grandes catégories de fautes prévues par le règlement FIBA, avec leurs conséquences précises sur le déroulement du jeu. Il intègre la refonte majeure des fautes graves applicable à partir de la saison 2026-2027.",
  objectives: [
    "Distinguer clairement une violation d'une faute",
    "Identifier et sanctionner un marcher et une reprise de dribble",
    "Maîtriser les règles des 3, 5, 8 et 24 secondes",
    "Reconnaître l'action de tir (AOS) pour qualifier une faute sur tireur",
    "Qualifier une faute personnelle et connaître ses conséquences",
    "Reconnaître une faute technique (catégorie 1 ou 2) et appliquer la procédure adéquate",
    "Distinguer une faute disruptive d'une faute flagrante et d'une faute disqualifiante",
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
    "8. L'action de tir (AOS)",
    "9. La faute personnelle",
    "10. Les fautes techniques",
    "11. Les fautes graves : disruptive et flagrante",
    "12. La faute disqualifiante",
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
        "Précision officielle (Règle 5) : quand un joueur attrape le ballon en mouvement ou en fin de dribble, il peut faire 2 pas pour s'arrêter, passer ou tirer. Le 1er pas est fait quand un pied (ou les deux) touche le sol après la prise de contrôle du ballon ; le 2e pas est fait quand l'autre pied touche le sol (ou les deux simultanément). Le joueur doit lâcher le ballon avant que le 2e pas ne soit posé pour amorcer un nouveau dribble — c'est ce qu'on appelle familièrement le « gather step ».",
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
      newRuleBoxes: [
        {
          article: "Art. 24.2 — Dribble",
          motif: "La formulation précédente pouvait être interprétée de façon incohérente selon les arbitres ; la nouvelle version liste clairement les 3 seules situations où un joueur peut redribbler.",
          points: [
            "Un joueur ne peut pas dribbler une seconde fois après la fin de son premier dribble, sauf s'il a perdu le contrôle d'un ballon vivant pour l'une de ces raisons précises : il tire au panier ; le ballon est touché par un adversaire ; sur une passe ou un ballon échappé, le ballon touche ou est touché par un autre joueur.",
          ],
        },
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Une fois le dribble terminé (contrôle établi), impossible de redribbler sauf : tir tenté, ballon touché par un adversaire, ou ballon touché par un autre joueur sur passe/ballon échappé.",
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
      id: "action-de-tir",
      title: "8. L'action de tir (AOS)",
      content: [
        "Pour bien qualifier une faute sur tireur (voir chapitres suivants), l'arbitre doit savoir précisément reconnaître quand un joueur est « en action de tir ».",
        "Il n'existe aucun rapport entre le nombre de pas légaux effectués et l'action de tir. Si, après avoir subi une faute pendant une action de tir, le joueur fait une passe ou change complètement de direction/action, il n'est plus considéré en action de tir.",
      ],
      newRuleBoxes: [
        {
          article: "Art. 15 — Joueur en action de tir (AOS)",
          motif: "Une définition plus précise du mouvement continu et de l'action de tir était nécessaire, car les joueurs manipulent de plus en plus les situations pour provoquer des fautes sur tir.",
          points: [
            "Tir en suspension ou autre tir en mouvement : l'action de tir commence quand le joueur entame le mouvement des épaules et du ballon vers le haut en direction du panier adverse ; elle se termine quand le ballon quitte la ou les main(s) du joueur (ou quand une action de tir entièrement nouvelle commence), et pour un tireur en l'air, quand ses deux pieds sont revenus au sol.",
            "Pénétration vers le panier (drive) : l'action de tir commence quand le joueur a saisi le ballon (à l'issue d'un dribble ou d'une réception en l'air) et poursuit le mouvement de tir précédant le lâcher du ballon ; elle se termine dans les mêmes conditions que ci-dessus.",
            "Pour être en action de tir, le joueur doit normalement se trouver dans sa zone avant (exception : fin de quart-temps/prolongation ou expiration des 24 secondes, où l'action de tir commence dès la prise de contrôle du ballon, où que soit le joueur sur le terrain).",
          ],
        },
      ],
      retainBox: {
        title: "À retenir",
        content:
          "L'action de tir commence au mouvement vers le panier (tir en suspension) ou dès la prise de contrôle du ballon en fin de pénétration, et se termine quand le ballon quitte les mains du joueur (ou pieds au sol pour un tireur en l'air).",
      },
    },
    {
      id: "faute-personnelle",
      title: "9. La faute personnelle",
      content: [
        "Une faute personnelle est un contact illégal entre deux adversaires pouvant survenir en attaque comme en défense : blocage illégal, poussette, tenue de maillot, charge offensive, main tenue, etc. Elle est individuellement attribuée au joueur fautif et comptabilisée dans son capital de fautes personnelles (5 fautes = exclusion en FIBA senior, sauf variantes selon compétitions).",
        "Terminologie officielle : on parle de « situation de sanction de fautes d'équipe », et non de « bonus » (terme NBA/NCAA absent du règlement FIBA). Une équipe est en situation de sanction dès qu'elle a commis 4 fautes d'équipe dans le quart-temps : la 5e faute d'équipe (et toutes les suivantes) donne des lancers francs, même hors action de tir. Note FFBB : pour les rencontres jouées en 2x20 minutes, cette situation s'applique après la 7e faute d'équipe de la mi-temps.",
        "Sur une faute commise pendant un tir réussi, le panier est validé et un lancer franc supplémentaire est accordé. Sur une faute pendant un tir manqué, 2 ou 3 lancers francs sont accordés selon la zone de tir (2 points ou 3 points).",
        "L'arbitre doit qualifier précisément le type de contact (main, corps, bras) pour appliquer la sanction exacte et utiliser le bon signal gestuel (voir thème 4).",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "5 fautes personnelles = exclusion du joueur (FIBA senior). Dès la 5e faute d'équipe sur la période (« situation de sanction de fautes d'équipe », pas « bonus »), chaque faute défensive supplémentaire entraîne des lancers francs.",
      },
    },
    {
      id: "faute-technique",
      title: "10. Les fautes techniques",
      content: [
        "La faute technique sanctionne un comportement antisportif sans contact physique avec un adversaire : contestation véhémente d'une décision, langage injurieux, geste déplacé, retard délibéré du jeu, ou non-respect des procédures (entrée sur le terrain sans autorisation, par exemple).",
        "Elle peut être sifflée à l'encontre d'un joueur, d'un remplaçant, d'un entraîneur ou d'un membre du banc. Elle entraîne 1 seul lancer-franc pour l'équipe adverse, suivi de la reprise du jeu par l'équipe qui avait (ou devait avoir) le contrôle du ballon au moment où la faute technique a été sifflée (Règle 6).",
        "L'arbitre doit rester factuel et mesuré dans l'attribution d'une faute technique : elle sanctionne un comportement, pas une simple contestation raisonnable et respectueuse d'une décision (voir thème 6 sur la gestion de l'autorité).",
      ],
      newRuleBoxes: [
        {
          article: "Art. 36 — Faute technique",
          motif: "L'ancienne règle de disqualification (2 fautes techniques, ou 2 antisportives, ou 1 de chaque) était jugée trop sévère. Les fautes techniques sont désormais réparties en deux catégories selon leur gravité.",
          points: [
            "Catégorie 1 (compte pour la disqualification du match) : comportement irrespectueux envers arbitres/officiels/adversaires, langage ou gestes offensants envers le public, provocation d'un adversaire, gêner la vision d'un adversaire, balancer excessivement les coudes, simuler une faute.",
            "Catégorie 2 (ne compte pas pour la disqualification) : retarder le jeu (toucher le ballon après un panier, retarder une remise en jeu ou un lancer-franc, arriver en retard sur le terrain), se suspendre à l'anneau sans raison valable, goaltending d'un défenseur sur le dernier lancer-franc.",
            "Un joueur est disqualifié après 2 fautes techniques de catégorie 1, ou 2 fautes flagrantes (voir chapitre suivant), ou 1 faute technique de catégorie 1 + 1 faute flagrante.",
            "Un entraîneur principal est disqualifié après 2 fautes techniques de catégorie 1 « C » (comportement personnel), ou 3 fautes techniques de catégorie 1 (toutes « B », ou l'une d'elles « C ») venant du banc.",
          ],
        },
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Faute technique = comportement antisportif sans contact. 1 seul lancer franc + reprise par l'équipe qui avait le ballon. À partir du 1er octobre 2026 : catégorie 1 (compte pour la disqualification) et catégorie 2 (ne compte pas).",
      },
    },
    {
      id: "faute-antisportive",
      title: "11. Les fautes graves : de la faute antisportive aux fautes disruptive et flagrante",
      content: [
        "Règle en vigueur jusqu'au 30 septembre 2026 : une faute antisportive est un contact illégal jugé excessif, disproportionné, ou commis sans réelle intention de jouer le ballon (par exemple : une faute délibérée par-derrière sur un joueur en position de marquer facilement, ou un contact dur et excessif dans une tentative de jouer le ballon). Elle entraîne 2 lancers francs (3 si le contact intervient sur un tir à 3 points manqué) suivis de la possession en zone avant pour l'équipe non fautive. Deux fautes antisportives cumulées par le même joueur entraînent son exclusion automatique.",
        "Comment faire la différence sur le terrain ? Posez-vous la question : le contact est-il seulement gênant/tactique (pas de réelle violence, juste pour casser une transition) → faute disruptive. Le contact est-il dangereux, dur, disproportionné ou clairement hors de toute action de jeu légitime → faute flagrante. C'est le même exercice d'appréciation qu'avant (l'ancienne « faute antisportive »), mais il faut désormais choisir entre deux niveaux de gravité au lieu d'un seul.",
      ],
      newRuleBoxes: [
        {
          article: "Art. 37 et 38 — Faute disruptive et faute flagrante (remplacent la faute antisportive)",
          motif: "L'ancienne règle de disqualification (2 fautes antisportives, ou 2 techniques, ou 1 de chaque) était jugée trop sévère. La notion de « faute antisportive » disparaît du règlement et est remplacée par deux fautes bien distinctes, selon la gravité réelle du contact.",
          points: [
            "FAUTE DISRUPTIVE (faute d'interruption du jeu) — la moins grave, ne compte PAS pour la disqualification du match. Elle concerne : un contact inutile d'un défenseur pour arrêter une contre-attaque sans chercher à jouer le ballon (jusqu'au début de l'action de tir de l'attaquant) ; un contact inutile pour arrêter le chrono de jeu/des tirs en fin de période ; un contact illégal par-derrière ou latéralement sur un joueur qui progresse seul vers le panier.",
            "Sanction de la faute disruptive : comptée comme faute d'équipe, lancers francs accordés au joueur fautif (2 si hors tir ; le panier compte + 1 lancer-franc s'il est marqué pendant l'action de tir ; 2 ou 3 lancers-francs si le tir est manqué), suivis d'une remise en jeu en zone avant, côté opposé à la table.",
            "FAUTE FLAGRANTE — la plus grave, COMPTE pour la disqualification du match (comme l'ancienne faute antisportive la plus sévère). Elle concerne : une action non-légitime de basketball (avec ou sans ballon) ; un acte imprudent, violent ou dangereux pouvant blesser un adversaire ; un contact excessif et dur dans une tentative de jouer le ballon ou l'adversaire.",
            "Sanction de la faute flagrante : identique à la faute disruptive en lancers francs, mais un joueur est disqualifié dès sa 2e faute flagrante (ou 1 faute flagrante + 1 faute technique de catégorie 1).",
            "Nouveaux marquages sur la feuille de marque : DI (faute disruptive), FL (faute flagrante). Toute faute comptant pour la disqualification du match est désormais entourée d'un cercle sur la feuille de marque, pour plus de clarté.",
          ],
        },
      ],
      retainBox: {
        title: "À retenir (à partir du 1er octobre 2026)",
        content:
          "La faute antisportive n'existe plus : elle est remplacée par la faute disruptive (moins grave, ne compte pas pour la disqualification, marquage DI) et la faute flagrante (grave, compte pour la disqualification, marquage FL). Le nombre de lancers francs reste calculé de la même façon que l'ancienne faute antisportive.",
      },
    },
    {
      id: "faute-disqualifiante",
      title: "12. La faute disqualifiante",
      content: [
        "La faute disqualifiante sanctionne un comportement d'une extrême gravité : geste violent, propos ou gestes discriminatoires, agression envers un officiel, un joueur ou un spectateur. Elle entraîne l'exclusion immédiate et définitive de la personne concernée pour le reste de la rencontre. Ce type de faute reste heureusement très rare au niveau club.",
        "Elle s'accompagne de 2 lancers francs pour l'équipe adverse et de la possession du ballon, mais sans possibilité de retour en jeu pour la personne exclue, qui doit quitter l'enceinte de jeu (vestiaires) sous escorte si nécessaire.",
        "Une faute disqualifiante peut être signalée par n'importe quel arbitre de la rencontre, y compris rétroactivement dans certains cas de comportement gravissime constaté après coup par le biais d'un rapport disciplinaire transmis à la commission compétente. Le nouveau marquage « BD » est utilisé pour une faute technique de catégorie 1 pour faute disqualifiante d'un membre accompagnant la délégation.",
        "L'arbitre doit rester calme et procédural dans l'application de cette sanction extrême, en s'assurant de la sécurité de tous les acteurs présents avant de reprendre le jeu (voir thème 5 sur la gestion des tensions).",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Faute disqualifiante = exclusion immédiate et définitive pour comportement extrêmement grave. 2 lancers francs + possession pour l'équipe adverse. Très rare en club.",
      },
    },
  ],
  caseStudies: [
    {
      title: "Cas 1 — Marcher sur pénétration rapide",
      situation:
        "Un attaquant reçoit une passe en pleine course, effectue un 1er appui, un 2e appui, puis un 3e avant de tirer en suspension.",
      analysis:
        "Le joueur dispose de 2 appuis (1er pas, 2e pas) après avoir pris le contrôle du ballon. Un 3e appui avant le tir constitue un marcher si le ballon n'a pas encore quitté les mains du joueur.",
      decision:
        "L'arbitre siffle le marcher et accorde le ballon à l'équipe défensive pour une remise en jeu au point le plus proche.",
    },
    {
      title: "Cas 2 — Faute sur tir à 3 points raté en situation de sanction d'équipe",
      situation:
        "Un joueur tire à 3 points, rate son tir, et subit une faute manifeste du défenseur pendant le geste de tir. L'équipe défensive avait déjà 6 fautes d'équipe dans le quart-temps.",
      analysis:
        "Il s'agit d'une faute personnelle sur tireur à 3 points manqué : 3 lancers francs sont accordés, indépendamment de la situation de sanction de fautes d'équipe qui ne s'applique qu'en l'absence de tir.",
      decision:
        "L'arbitre accorde 3 lancers francs au joueur fautif, sans lien avec la situation de sanction d'équipe puisque celle-ci concerne uniquement les fautes hors action de tir.",
    },
    {
      title: "Cas 3 — Contestation véhémente d'un entraîneur",
      situation:
        "Après une décision arbitrale contestée, un entraîneur se lève brusquement, hausse le ton et pointe du doigt l'arbitre en marchant vers le terrain.",
      analysis:
        "Ce comportement dépasse la contestation raisonnable admise (voir thème 6) et constitue une faute technique de catégorie 1 à l'encontre du banc.",
      decision:
        "L'arbitre siffle une faute technique, l'annonce clairement à la table et aux deux bancs, accorde 1 lancer-franc à l'équipe adverse suivi de la reprise du jeu par l'équipe qui avait le ballon.",
    },
    {
      title: "Cas 4 — Contact par-derrière sur contre-attaque",
      situation:
        "Un défenseur, seul entre le panier et un attaquant lancé en contre-attaque, le tire par le maillot par-derrière sans chercher à jouer le ballon, avant l'action de tir.",
      analysis:
        "Ce contact, inutile et destiné uniquement à stopper la transition, correspond aux critères de la faute disruptive : pas de violence ni de danger, juste un arrêt illégal de la progression.",
      decision:
        "L'arbitre siffle une faute disruptive (DI), accorde les lancers francs correspondants et la remise en jeu en zone avant. Si le contact avait été violent ou dangereux, ce serait une faute flagrante (FL).",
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
        "Combien de lancers francs accompagnent une faute technique ?",
      answer:
        "1 seul lancer-franc pour l'équipe adverse, suivi de la reprise du jeu par l'équipe qui avait le contrôle du ballon (et non 2, comme parfois enseigné à tort).",
    },
    {
      question:
        "Depuis le 1er octobre 2026, quelle faute remplace l'ancienne « faute antisportive » lorsqu'un défenseur commet un contact dur et dangereux, sans lien avec le jeu du ballon ?",
      answer:
        "La faute flagrante (FL), qui compte pour la disqualification du match — contrairement à la faute disruptive, réservée aux contacts tactiques moins graves.",
    },
    {
      question:
        "À partir de combien de fautes d'équipe dans un quart-temps une équipe est-elle en situation de sanction de fautes d'équipe ?",
      answer:
        "Après sa 4e faute d'équipe : c'est donc la 5e faute (et les suivantes) qui déclenche des lancers francs, même hors action de tir.",
    },
  ],
  reflectionQuestions: [
    {
      question:
        "Pourquoi la FIBA a-t-elle choisi de scinder l'ancienne « faute antisportive » en deux catégories distinctes (disruptive / flagrante) plutôt que de garder une seule catégorie ?",
      guidance:
        "Pensez à la proportionnalité des sanctions : une faute tactique pour casser une contre-attaque n'est pas de la même gravité qu'un geste dangereux.",
    },
    {
      question:
        "En quoi la notion d'action de tir (AOS) influence-t-elle directement le nombre de lancers francs accordés sur une faute ?",
      guidance:
        "Réfléchissez à la différence entre une faute sur un joueur qui n'est pas encore en action de tir et une faute pendant l'action de tir elle-même.",
    },
  ],
  finalSummary: [
    "Une violation entraîne une simple perte de balle ; une faute entraîne des conséquences cumulatives (fautes de joueur, d'équipe, lancers francs).",
    "Le marcher se juge sur le respect du pied de pivot et des 2 appuis autorisés (1er pas / 2e pas).",
    "La reprise de dribble est interdite une fois le dribble terminé, sauf tir, contact adverse, ou ballon touché sur passe/ballon échappé.",
    "Les règles de temps (3, 5, 8, 24 secondes) structurent le rythme du jeu et exigent une vigilance constante de l'arbitre.",
    "L'action de tir (AOS) est précisément définie pour les tirs en suspension et les pénétrations.",
    "La situation de sanction de fautes d'équipe (pas « bonus ») démarre à la 5e faute d'équipe de la période.",
    "Une faute technique donne 1 seul lancer-franc ; catégorie 1 (compte pour la disqualification) / catégorie 2 (ne compte pas), à partir du 1er octobre 2026.",
    "NOUVEAU MAJEUR (1er octobre 2026) : la faute antisportive disparaît, remplacée par la faute disruptive (DI, ne compte pas pour la disqualification) et la faute flagrante (FL, compte pour la disqualification).",
    "La faute disqualifiante entraîne l'exclusion immédiate et définitive pour un comportement d'une extrême gravité — très rare en club.",
  ],
};
