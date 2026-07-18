import { Theme } from "@/lib/types";

export const theme4: Theme = {
  slug: "communication-gestuelle",
  number: 4,
  title: "Communication et gestuelle",
  shortTitle: "Communication",
  color: "from-emerald-600 to-teal-700",
  icon: "MessageCircle",
  duration: "3h30 de formation",
  level: "Intermédiaire",
  wordCountApprox: 2200,
  intro:
    "L'arbitre ne communique pas seulement avec son sifflet : sa gestuelle officielle, sa posture, le ton de sa voix et sa capacité à dialoguer avec les joueurs, les entraîneurs et la table de marque déterminent en grande partie la fluidité et le climat d'un match. Une décision juste mais mal communiquée peut créer de l'incompréhension et de la tension ; une décision bien signalée, avec autorité et clarté, est acceptée même par l'équipe pénalisée. Ce module détaille la gestuelle officielle FIBA, les signaux d'arbitrage codifiés, et les techniques de communication adaptées à chaque interlocuteur du match.",
  objectives: [
    "Maîtriser la gestuelle officielle FIBA pour chaque type de décision",
    "Connaître les signaux codifiés (fautes, violations, numéros de joueurs, points)",
    "Adopter une communication efficace et posée avec les joueurs",
    "Développer une communication constructive avec les entraîneurs",
    "Coordonner efficacement les échanges avec la table de marque",
  ],
  summary: [
    "1. Les principes de la gestuelle officielle",
    "2. Les signaux officiels — remplacements, temps-morts et violations",
    "3. Les signaux officiels — fautes, sanctions et lancers-francs",
    "4. Nouveaux signaux 2026-2027 : retard de jeu, faute disruptive, faute flagrante",
    "5. La communication avec les joueurs",
    "6. La communication avec les entraîneurs",
    "7. La communication avec la table de marque",
    "Cas pratiques",
    "Exercices et quiz",
  ],
  chapters: [
    {
      id: "principes-gestuelle",
      title: "1. Les principes de la gestuelle officielle",
      content: [
        "La gestuelle d'arbitrage a une fonction essentielle : rendre visible et compréhensible, à distance, pour tous les acteurs du jeu (joueurs, entraîneurs, table de marque, public), une décision qui vient d'être prise. Elle doit toujours être précédée du coup de sifflet, claire, ample et maintenue suffisamment longtemps pour être vue par la table de marque avant d'enchaîner les gestes suivants (par exemple : numéro du joueur fautif, puis type de faute, puis sanction).",
        "Trois qualités caractérisent une bonne gestuelle : la netteté (des mouvements francs, non ambigus), la chronologie (toujours respecter l'ordre sifflet → arrêt de jeu → identification → sanction), et la neutralité (un geste ferme mais sans démonstration excessive ni théâtralité qui pourrait être perçue comme une provocation).",
        "La gestuelle est standardisée au niveau international afin que n'importe quel arbitre, joueur ou entraîneur, quel que soit son pays, puisse comprendre instantanément une décision sans barrière de langue.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Toujours : sifflet clair, arrêt net, geste ample et maintenu, puis séquence d'identification (numéro, type d'infraction, sanction) dans cet ordre précis.",
      },
    },
    {
      id: "signaux-violations",
      title: "2. Les signaux officiels — remplacements, temps-morts et violations",
      content: [
        "Un remplacement se signale en croisant les avant-bras devant la poitrine. Un temps-mort se signale en formant un T avec les mains. Le temps-mort imputé et le temps-mort média disposent chacun d'un signal dédié.",
        "Le marcher est signalé par un mouvement circulaire des deux poings fermés tournant l'un autour de l'autre devant la poitrine. La reprise de dribble/le porter de balle se signale par un geste de la main mimant un dribble suivi d'un geste distinct.",
        "La violation des 3 secondes se signale en tendant le bras devant soi, trois doigts levés. La violation des 8 secondes se signale par les deux mains levées avec les doigts indiquant le chiffre 8. La violation des 24 secondes se signale en tapant l'épaule avec la paume de la main.",
        "Pour indiquer le numéro du joueur fautif, l'arbitre utilise une gestuelle codifiée des doigts (combinaisons pour les nombres de 0 à 99), toujours orientée vers la table de marque.",
        "La flèche de possession alternée est signalée par un bras tendu, poing fermé, pointant clairement la direction de l'attaque de l'équipe qui bénéficie de la remise en jeu.",
      ],
      images: [
        { src: "/images/gestuelle/remplacement-temps-mort.jpg", caption: "Planche officielle FIBA — Remplacement, autorisation de rentrer, temps-mort imputé, temps-mort média (Annexe A)" },
        { src: "/images/gestuelle/violations.jpg", caption: "Planche officielle FIBA — Marcher, dribble irrégulier/reprise, porter de balle, 3/5/8 secondes, chronomètre (Annexe A)" },
        { src: "/images/gestuelle/numeros-joueurs-1.jpg", caption: "Planche officielle FIBA — Signalisation des numéros de joueurs, partie 1 (Annexe A)" },
        { src: "/images/gestuelle/numeros-joueurs-2.jpg", caption: "Planche officielle FIBA — Signalisation des numéros de joueurs, partie 2 (Annexe A)" },
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Chaque violation a un geste unique et standardisé : la constance et la netteté du geste évitent toute ambiguïté pour la table de marque et les bancs.",
      },
    },
    {
      id: "signaux-fautes",
      title: "3. Les signaux officiels — fautes, sanctions et lancers-francs",
      content: [
        "Une faute personnelle est signalée en levant le poing fermé au-dessus de la tête, suivi de l'indication du numéro du joueur fautif, puis du geste précisant la nature du contact (bras tendu horizontal pour un blocage, geste de poussée pour une poussette, main sur le poignet pour une tenue de maillot, etc.).",
        "Une faute technique est signalée en formant un « T » avec les deux mains devant la poitrine. Une faute disqualifiante se signale en levant les deux poings fermés au-dessus de la tête, croisés.",
        "Un arbitre peut demander l'usage de la vidéo (Instant Replay System) dans les cas prévus par le règlement, ou accorder un challenge vidéo à un entraîneur principal (Head Coach Challenge) une fois par match dans les compétitions qui l'autorisent.",
        "Le nombre de lancers francs accordés est indiqué en levant 1, 2 ou 3 doigts, bras tendu vers le haut, orienté vers la table de marque pour confirmation, aussi bien par l'arbitre qui administre les lancers que par l'arbitre libre. Un panier réussi à 2 points est signalé par deux doigts levés bras tendu ; à 3 points, par les deux bras levés en V.",
        "Un panier refusé (non valide) est signalé par un croisement rapide des deux bras devant le corps, suivi d'une explication brève si nécessaire (voir communication avec les entraîneurs).",
      ],
      images: [
        { src: "/images/gestuelle/types-fautes.jpg", caption: "Planche officielle FIBA — Tenir, obstruction, pousser/charger sans ballon, contrôle de la main (Annexe A)" },
        { src: "/images/gestuelle/fautes-speciales.jpg", caption: "Planche officielle FIBA — Faute sur/en dehors de l'action de tir, double faute, faute technique, faute disqualifiante (Annexe A)" },
        { src: "/images/gestuelle/revisionnage-video.jpg", caption: "Planche officielle FIBA — Usage de la vidéo, challenge vidéo de l'entraîneur (Annexe A)" },
        { src: "/images/gestuelle/lancers-francs.jpg", caption: "Planche officielle FIBA — Administrer 1, 2 ou 3 lancers-francs (Annexe A)" },
      ],
      retainBox: {
        title: "À retenir",
        content:
          "La séquence complète d'une faute est : sifflet → poing levé → numéro du joueur → nature du contact → nombre de lancers francs le cas échéant, toujours orientée vers la table de marque.",
      },
    },
    {
      id: "signaux-2026",
      title: "4. Nouveaux signaux 2026-2027 : retard de jeu, faute disruptive, faute flagrante",
      content: [
        "Depuis le 1er octobre 2026, la « faute antisportive » disparaît au profit de la faute disruptive et de la faute flagrante (voir thème 3). Trois nouveaux signaux accompagnent cette réforme.",
        "Retard de jeu : le bras est tendu horizontalement puis ramené deux fois vers l'épaule, pour signaler un retard délibéré du jeu (faute technique de catégorie 2).",
        "Faute disruptive (faute d'interruption du jeu) : le poing est levé puis descend en formant un V avec l'index et le majeur, geste répété deux fois.",
        "Faute flagrante : les deux poings fermés sont levés et croisés au-dessus de la tête — un geste proche de l'ancien signal de faute disqualifiante, à ne pas confondre : la faute flagrante n'est pas une exclusion immédiate, sauf en cas de 2e faute flagrante dans le match.",
      ],
      images: [
        { src: "/images/gestuelle/2026-retard-de-jeu.jpg", caption: "NOUVEAU signal 2026-2027 — Retard de jeu (FIBA, Résumé des changements de règles)" },
        { src: "/images/gestuelle/2026-faute-disruptive.jpg", caption: "NOUVEAU signal 2026-2027 — Faute disruptive / faute d'interruption du jeu" },
        { src: "/images/gestuelle/2026-faute-flagrante.jpg", caption: "NOUVEAU signal 2026-2027 — Faute flagrante" },
      ],
      newRuleBoxes: [
        {
          article: "Annexe A — Signaux des arbitres",
          motif: "Les signaux pour le retard de jeu, la faute disruptive et la faute flagrante ont été introduits pour accompagner les nouvelles catégories de fautes (voir thème 3).",
          points: [
            "Bien différencier le signal de la faute flagrante de celui, très proche visuellement, de la faute disqualifiante : les conséquences pour le joueur sont très différentes.",
            "Nouveaux marquages sur la feuille de marque à mémoriser : DI (disruptive), FL (flagrante), T (technique catégorie 1 ou 2), C, B, BD.",
          ],
        },
      ],
      retainBox: {
        title: "À retenir",
        content:
          "3 nouveaux signaux à connaître pour la saison 2026-2027 : retard de jeu, faute disruptive, faute flagrante. Ne pas confondre le signal de la faute flagrante avec celui de la faute disqualifiante.",
      },
    },
    {
      id: "communication-joueurs",
      title: "5. La communication avec les joueurs",
      content: [
        "La communication avec les joueurs doit rester brève, factuelle et non polémique. Un arbitre qui explique longuement chaque décision perd en autorité et ralentit le jeu ; à l'inverse, un arbitre totalement silencieux peut sembler froid ou inaccessible, ce qui nuit à la confiance des joueurs.",
        "La bonne pratique consiste à utiliser des phrases courtes et descriptives (« Contact sur le bras, faute claire », « Tu as marché avant la passe ») plutôt que des justifications longues, et à toujours garder un ton calme même face à une contestation. Le contact visuel direct, sans être intimidant, renforce la crédibilité du propos.",
        "Face à une contestation modérée d'un joueur, l'arbitre peut répondre brièvement une fois, mais doit clairement signifier la fin de l'échange (geste de la main, reprise immédiate du jeu) pour éviter toute escalade. Une contestation répétée ou agressive relève de la gestion de la faute technique (voir thème 3 et thème 5).",
        "L'usage du prénom ou du numéro du joueur, quand l'arbitre le connaît, humanise l'échange sans nuire à l'autorité de la décision.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Communication brève, factuelle, calme. Un seul échange raisonnable par décision contestée, puis reprise du jeu.",
      },
    },
    {
      id: "communication-entraineurs",
      title: "6. La communication avec les entraîneurs",
      content: [
        "Les entraîneurs ont le droit de solliciter une explication sur une décision, généralement lors d'un temps mort ou d'un arrêt de jeu, et non en pleine action. L'arbitre doit distinguer une demande légitime d'explication (posture calme, question directe) d'une contestation déguisée, empreinte de mauvaise foi.",
        "Une bonne pratique consiste à se rendre disponible brièvement en bord de terrain lors des arrêts de jeu, à expliquer la règle appliquée de façon factuelle (« Faute disruptive car contact par-derrière sans jouer le ballon », à partir du 1er octobre 2026), sans entrer dans un débat sans fin sur l'appréciation subjective de l'action.",
        "L'arbitre garde toujours le dernier mot et ne doit jamais donner l'impression de négocier une décision déjà prise. Il peut cependant reconnaître, dans de rares cas, une erreur matérielle évidente (mauvais numéro de joueur signalé, erreur de score) et la corriger immédiatement via la table de marque.",
        "La gestion du ton de l'entraîneur est cruciale : un ton élevé mais respectueux peut être toléré ponctuellement, tandis qu'un comportement méprisant, des propos injurieux ou des gestes déplacés doivent être sanctionnés sans délai par une faute technique.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Explication brève et factuelle possible aux arrêts de jeu, jamais de négociation de la décision. Reconnaître et corriger uniquement les erreurs matérielles évidentes.",
      },
    },
    {
      id: "communication-table",
      title: "7. La communication avec la table de marque",
      content: [
        "La table de marque (marqueur, chronométreur, opérateur des 24 secondes) est un partenaire essentiel de l'arbitre : c'est elle qui enregistre les fautes, gère les chronomètres et signale les demandes de temps mort ou de remplacement. Une communication claire et anticipée avec elle limite les erreurs administratives.",
        "Nouveaux marquages à connaître (voir thème 3) : DI (faute disruptive), FL (faute flagrante), T (faute technique catégorie 1 ou 2), C (faute technique catégorie 1 de l'entraîneur), B (faute technique catégorie 1 du banc), BD (faute technique catégorie 1 pour faute disqualifiante d'un accompagnant).",
        "L'arbitre doit toujours orienter ses gestes de décision vers la table (numéro de joueur, type de sanction, nombre de lancers francs) pour s'assurer qu'ils sont bien perçus et enregistrés, en marquant une pause suffisante après chaque geste avant d'enchaîner.",
        "En cas de désaccord ou d'anomalie constatée par la table (score erroné, faute mal enregistrée), l'arbitre principal doit s'arrêter, vérifier l'information avec calme auprès de l'officiel de table, et corriger si nécessaire avant la reprise du jeu.",
        "Une relation de confiance et de respect mutuel avec la table de marque, construite en amont du match lors du contrôle administratif (voir thème 5), facilite grandement la gestion fluide de la rencontre.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Toujours orienter ses gestes vers la table de marque et marquer une pause après chaque signal pour garantir un enregistrement correct.",
      },
    },
  ],
  caseStudies: [
    {
      title: "Cas 1 — Contestation d'un joueur après une faute sifflée",
      situation:
        "Un joueur, mécontent d'une faute personnelle sifflée à son encontre, lève les bras et proteste verbalement mais sans excès en direction de l'arbitre.",
      analysis:
        "Il s'agit d'une contestation modérée, encore acceptable si elle reste ponctuelle et respectueuse. L'arbitre peut répondre une phrase brève mais doit rapidement clore l'échange.",
      decision:
        "L'arbitre répond calmement « Contact clair sur le bras, la décision est maintenue », détourne le regard et relance immédiatement la procédure de jeu (lancers francs ou remise en jeu).",
    },
    {
      title: "Cas 2 — Entraîneur demandant une explication au temps mort",
      situation:
        "Pendant un temps mort, un entraîneur s'approche calmement de l'arbitre pour demander pourquoi une faute disruptive a été sifflée plutôt qu'une faute personnelle simple.",
      analysis:
        "C'est une demande légitime dans un cadre approprié (arrêt de jeu). L'arbitre doit y répondre factuellement sans se braquer.",
      decision:
        "L'arbitre explique brièvement le critère retenu (contact par-derrière, sans intention de jouer le ballon), remercie l'entraîneur pour son calme, et retourne à sa position pour la reprise du jeu.",
    },
    {
      title: "Cas 3 — Retard de jeu délibéré",
      situation:
        "Après un panier encaissé, un joueur touche délibérément le ballon pour ralentir la remise en jeu adverse.",
      analysis:
        "Depuis le 1er octobre 2026, ce comportement reste une faute technique de catégorie 2, désormais accompagnée d'un signal dédié « retard de jeu ».",
      decision:
        "L'arbitre siffle, effectue le signal de retard de jeu, inflige la faute technique et accorde 1 lancer-franc à l'équipe adverse.",
    },
  ],
  exercises: [
    {
      question:
        "Quel geste signale une faute flagrante depuis le 1er octobre 2026 ?",
      answer:
        "Les deux poings fermés levés et croisés au-dessus de la tête — attention à ne pas le confondre avec l'ancien signal, très proche, de la faute disqualifiante.",
    },
    {
      question:
        "Pourquoi l'arbitre doit-il toujours orienter ses gestes vers la table de marque ?",
      answer:
        "Pour garantir que la décision (numéro de joueur, type de sanction, nombre de lancers francs) est correctement perçue et enregistrée sur la feuille de marque, évitant ainsi les erreurs administratives.",
    },
  ],
  reflectionQuestions: [
    {
      question:
        "En quoi une gestuelle standardisée au niveau international facilite-t-elle l'arbitrage de matchs impliquant des nationalités différentes ?",
      guidance:
        "Pensez aux compétitions internationales où joueurs, entraîneurs et arbitres ne partagent pas nécessairement la même langue parlée.",
    },
    {
      question:
        "Pourquoi un excès d'explications verbales peut-il nuire à l'autorité d'un arbitre ?",
      guidance:
        "Réfléchissez à la perception de fermeté et de confiance en soi que dégage un arbitre qui applique la règle sans se justifier excessivement.",
    },
  ],
  finalSummary: [
    "La gestuelle officielle doit être nette, séquencée (sifflet → arrêt → identification → sanction) et toujours orientée vers la table de marque.",
    "Chaque violation et chaque faute dispose d'un signal codifié standardisé au niveau international — les planches officielles complètes sont illustrées dans ce module.",
    "NOUVEAU 2026-2027 : 3 signaux à apprendre — retard de jeu, faute disruptive, faute flagrante — qui remplacent en partie l'ancien signal unique de faute antisportive.",
    "Nouveaux marquages sur la feuille de marque : DI, FL, T (catégorie 1/2), C, B, BD.",
    "La communication avec les joueurs doit rester brève, factuelle et calme, avec un seul échange raisonnable par décision contestée.",
    "La communication avec les entraîneurs se fait aux arrêts de jeu, de façon factuelle, sans jamais donner l'impression de négocier la décision.",
    "La table de marque est un partenaire essentiel : une communication claire et anticipée avec elle limite les erreurs administratives.",
  ],
};
