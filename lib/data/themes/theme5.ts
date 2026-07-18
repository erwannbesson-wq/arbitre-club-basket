import { Theme } from "@/lib/types";

export const theme5: Theme = {
  slug: "gestion-des-matchs",
  number: 5,
  title: "Gestion des matchs et situations difficiles",
  shortTitle: "Gestion des matchs",
  color: "from-indigo-600 to-blue-900",
  icon: "ShieldCheck",
  duration: "4h de formation",
  level: "Avancé",
  wordCountApprox: 2500,
  intro:
    "Bien connaître les règles ne suffit pas : un arbitre doit aussi savoir préparer sa rencontre, gérer l'administratif avant match, désamorcer les tensions sur le terrain, gérer les conflits avec sang-froid, travailler efficacement en binôme, et tirer les enseignements d'un débriefing après la rencontre. Ce module aborde la dimension organisationnelle et humaine de l'arbitrage, souvent déterminante dans la qualité perçue d'une prestation, en particulier dans les matchs à enjeu ou tendus.",
  objectives: [
    "Structurer une préparation efficace avant un match",
    "Maîtriser le contrôle administratif d'avant-match",
    "Identifier les signes avant-coureurs de tension et savoir les désamorcer",
    "Gérer un conflit ouvert entre joueurs, entraîneurs ou bancs",
    "Travailler efficacement en binôme d'arbitres",
    "Conduire un débriefing constructif après la rencontre",
  ],
  summary: [
    "1. La préparation avant match",
    "2. Le contrôle administratif",
    "3. La gestion des tensions",
    "4. La gestion des conflits",
    "5. Le travail en binôme",
    "6. Le débriefing après match",
    "Cas pratiques",
    "Exercices et quiz",
  ],
  chapters: [
    {
      id: "preparation",
      title: "1. La préparation avant match",
      content: [
        "La préparation d'un arbitre commence bien avant son arrivée sur le terrain : connaissance du contexte de la rencontre (enjeu sportif, historique entre les deux équipes, éventuels antécédents de tension), vérification de sa condition physique et mentale, et arrivée suffisamment en avance pour effectuer sereinement les vérifications d'usage (au moins 30 à 45 minutes avant l'heure de coup d'envoi selon les recommandations FFBB).",
        "Sur le plan mental, il est recommandé de se fixer quelques repères de vigilance particuliers selon le contexte (par exemple, une attention accrue sur les fautes disruptives et flagrantes — anciennement « fautes antisportives » — si le match est identifié comme à risque, ou sur le respect des temps de jeu si l'enjeu sportif est important en fin de saison).",
        "La coordination avec le partenaire d'arbitrage (dans le système à deux officiels) doit également être anticipée : échange rapide sur les points de vigilance, rappel des mécanismes de communication non-verbale, et répartition claire des responsabilités avant même le début du match.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Arriver en avance, connaître le contexte du match, et se coordonner avec son partenaire avant le coup d'envoi sont les trois piliers d'une préparation sérieuse.",
      },
    },
    {
      id: "controle-administratif",
      title: "2. Le contrôle administratif",
      content: [
        "Avant chaque rencontre, l'arbitre principal (ou l'un des deux officiels en binôme) doit vérifier : la conformité du terrain et des paniers, l'homologation des ballons disponibles, la présence et la qualification de la table de marque, ainsi que les feuilles de match (licences des joueurs et des entraîneurs, numéros de maillots correspondant à la feuille).",
        "Le contrôle des équipements des joueurs (absence de bijoux, protections réglementaires, chaussures adaptées) doit être systématique, généralement effectué durant l'échauffement, pour éviter tout arrêt de jeu ultérieur lié à un équipement non conforme.",
        "L'arbitre vérifie également les modalités spécifiques de la compétition (règlement propre à la ligue ou au comité, durée des quarts-temps si différente du standard senior, règles spécifiques aux catégories jeunes), qui peuvent varier d'une compétition à l'autre.",
        "Ce contrôle, bien que routinier, engage la responsabilité de l'arbitre : une négligence (terrain dangereux non signalé, joueur non licencié non détecté) peut avoir des conséquences disciplinaires ou de sécurité importantes.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Le contrôle administratif engage la responsabilité de l'arbitre : terrain, matériel, licences, équipements des joueurs doivent systématiquement être vérifiés avant le coup d'envoi.",
      },
    },
    {
      id: "gestion-tensions",
      title: "3. La gestion des tensions",
      content: [
        "Les tensions sur un terrain de basket naissent souvent d'une accumulation de petites frustrations plutôt que d'un incident isolé : décisions perçues comme défavorables répétées, fautes physiques non sifflées selon un joueur, ou pression du résultat en fin de match. L'arbitre expérimenté sait détecter ces signaux faibles (changement de ton, gestes d'exaspération, regards insistants vers le banc) avant qu'ils ne dégénèrent.",
        "La meilleure gestion des tensions est préventive : une gestuelle claire et une communication factuelle (voir thème 4) réduisent en amont le sentiment d'injustice. Lorsque la tension monte malgré tout, l'arbitre doit ralentir le rythme du jeu (temps un peu plus long avant la remise en jeu), utiliser un ton ferme mais posé, et éviter tout geste ou parole qui pourrait être perçu comme une provocation.",
        "Un principe clé est de ne jamais laisser une décision contestée sans réponse : le silence total peut être perçu comme un aveu de faiblesse ou un mépris, alors qu'une réponse brève et factuelle désamorce souvent la frustration naissante.",
        "Dans les cas de tension liée au public (arbitrage en club avec spectateurs partisans), l'arbitre doit rester concentré sur le jeu, ignorer les provocations verbales du public tant qu'elles ne débordent pas sur le terrain, et solliciter l'organisateur si la sécurité est en cause.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "La gestion des tensions est avant tout préventive : gestuelle claire, communication factuelle, et une réponse brève à chaque contestation raisonnable évitent l'escalade.",
      },
    },
    {
      id: "gestion-conflits",
      title: "4. La gestion des conflits",
      content: [
        "Lorsqu'un conflit ouvert éclate (altercation entre joueurs, confrontation joueur-entraîneur adverse, échauffourée generale), l'arbitre doit immédiatement siffler l'arrêt de jeu, séparer physiquement (ou faire séparer par les autres joueurs et le staff) les protagonistes, et sécuriser la zone avant toute analyse de la situation.",
        "La priorité absolue est la sécurité : aucune sanction ne doit être prononcée tant que la situation physique n'est pas stabilisée. Une fois le calme revenu, l'arbitre principal, éventuellement en concertation avec son partenaire et la table de marque, reconstitue les faits (qui a initié le contact, qui a répondu, gravité des gestes) avant d'attribuer les sanctions disciplinaires adéquates (faute technique, disruptive, flagrante ou disqualifiante selon la gravité — voir thème 3).",
        "En cas de bagarre généralisée impliquant plusieurs joueurs des deux bancs, le règlement prévoit des sanctions spécifiques pouvant aller jusqu'à l'exclusion de plusieurs joueurs, voire l'arrêt définitif de la rencontre dans les cas les plus graves, avec transmission d'un rapport détaillé à la commission de discipline compétente.",
        "Après un conflit, l'arbitre doit reprendre le jeu avec fermeté et sérénité, sans se laisser gagner par l'émotion de l'incident, afin de rassurer l'ensemble des acteurs sur sa capacité à garder le contrôle de la rencontre.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "En cas de conflit : sécuriser d'abord, sanctionner ensuite. Aucune décision disciplinaire ne doit être prise tant que la situation physique n'est pas stabilisée.",
      },
    },
    {
      id: "travail-binome",
      title: "5. Le travail en binôme",
      content: [
        "Un binôme d'arbitres efficace repose sur une confiance mutuelle construite avant, pendant et après le match. Avant la rencontre, les deux officiels échangent sur leurs habitudes respectives, leurs points de vigilance et la répartition des rôles (voir thème 2 pour la mécanique Lead/Trail).",
        "Pendant le match, la communication non-verbale (contact visuel systématique après chaque décision importante, signaux discrets en cas de doute) permet de renforcer la cohérence des décisions. En cas de désaccord apparent entre les deux arbitres sur une décision, un bref échange discret, à l'écart des bancs, permet de trancher sans donner l'image d'une désunion face aux équipes.",
        "Le soutien mutuel est essentiel en situation de tension ou de conflit : un arbitre isolé face à la contestation d'un banc doit pouvoir compter sur son partenaire pour appuyer sa décision, sécuriser la zone, ou gérer la table de marque pendant que l'autre gère les protagonistes.",
        "Le binôme doit aussi apprendre à se répartir la charge mentale et physique du match : alterner les rôles Lead/Trail équitablement, se relayer sur la vigilance des points sensibles (chronométrage, fautes d'équipe), pour maintenir un niveau de concentration optimal jusqu'à la fin de la rencontre.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "La confiance et la communication non-verbale entre les deux arbitres sont la clé d'un binôme efficace, en particulier dans les moments de tension.",
      },
    },
    {
      id: "debriefing",
      title: "6. Le débriefing après match",
      content: [
        "Le débriefing est un moment essentiel de progression pour l'arbitre, trop souvent négligé. Il consiste, immédiatement après la rencontre (dans les minutes qui suivent, tant que les situations sont encore fraîches en mémoire), à échanger avec son partenaire sur les décisions marquantes du match, les points de mécanique à améliorer, et les situations qui ont posé question.",
        "Un bon débriefing suit une structure simple : ce qui a bien fonctionné (mécanique, placement, gestion de tension), ce qui pourrait être amélioré (une décision hésitante, un placement tardif sur une transition), et les axes de travail pour les prochaines rencontres.",
        "Le débriefing peut également impliquer un formateur ou un observateur désigné par le club ou le comité, qui apporte un regard extérieur sur la prestation, en particulier pour les arbitres en formation ou en progression de niveau.",
        "Cette démarche réflexive régulière est ce qui distingue un arbitre qui stagne d'un arbitre qui progresse rapidement : elle transforme chaque match, y compris les moins réussis, en occasion d'apprentissage concret.",
      ],
      retainBox: {
        title: "À retenir",
        content:
          "Le débriefing, réalisé à chaud avec son partenaire, transforme chaque match en occasion de progression concrète : ce qui a fonctionné, ce qui doit être amélioré, les axes de travail.",
      },
    },
  ],
  caseStudies: [
    {
      title: "Cas 1 — Altercation après un rebond disputé",
      situation:
        "Sous le panier, deux joueurs se disputent un rebond avec des gestes de plus en plus vifs ; l'un pousse l'autre volontairement après le coup de sifflet.",
      analysis:
        "Il s'agit d'un début de conflit nécessitant une intervention immédiate pour éviter l'escalade, avant toute qualification précise de la ou des fautes commises.",
      decision:
        "L'arbitre siffle fort, se place physiquement entre les deux joueurs avec l'aide de son partenaire, sépare les protagonistes, reconstitue les faits calmement, puis siffle les fautes appropriées (personnelle ou antisportive selon la gravité du contact constaté) une fois le calme revenu.",
    },
    {
      title: "Cas 2 — Match à forte tension identifié en amont",
      situation:
        "Deux équipes rivales historiques s'affrontent dans un match à enjeu de maintien ; les arbitres savent, en amont, que la rencontre précédente entre ces deux clubs s'était terminée par plusieurs fautes techniques.",
      analysis:
        "La préparation avant match doit intégrer ce contexte : vigilance accrue sur les comportements antisportifs, communication renforcée entre les deux arbitres, et fermeté dès les premiers signes de dérapage.",
      decision:
        "Les deux arbitres conviennent avant le match d'un seuil de tolérance plus bas sur les contestations et les gestes d'humeur, et appliquent cette ligne de conduite dès les premières minutes pour poser un cadre clair.",
    },
  ],
  exercises: [
    {
      question:
        "Quelle est la première priorité de l'arbitre lors d'un conflit ouvert entre joueurs ?",
      answer:
        "La sécurité : séparer physiquement les protagonistes et sécuriser la zone avant toute analyse ou sanction disciplinaire.",
    },
    {
      question:
        "Pourquoi le débriefing doit-il être réalisé immédiatement après le match plutôt que plusieurs jours plus tard ?",
      answer:
        "Parce que les situations et les ressentis sont encore frais en mémoire, ce qui permet une analyse précise et constructive, alors qu'un délai trop long ferait perdre en précision et en pertinence l'échange.",
    },
  ],
  reflectionQuestions: [
    {
      question:
        "En quoi la préparation mentale d'avant-match influence-t-elle la gestion des tensions pendant la rencontre ?",
      guidance:
        "Pensez à l'anticipation des points de vigilance spécifiques à chaque contexte de match (enjeu, historique entre équipes, niveau de compétition).",
    },
    {
      question:
        "Pourquoi la confiance mutuelle entre les deux arbitres d'un binôme est-elle un facteur clé de la gestion des situations difficiles ?",
      guidance:
        "Réfléchissez à l'image de cohésion renvoyée aux équipes et à la capacité de se soutenir mutuellement face à une contestation ou un conflit.",
    },
  ],
  finalSummary: [
    "Une préparation sérieuse (contexte du match, condition personnelle, coordination avec le partenaire) est le premier facteur de réussite d'une rencontre.",
    "Le contrôle administratif d'avant-match engage la responsabilité de l'arbitre : terrain, matériel, licences, équipements.",
    "La gestion des tensions est avant tout préventive, via une communication factuelle et une réponse mesurée à chaque contestation raisonnable.",
    "En cas de conflit ouvert, la sécurité prime toujours sur la sanction disciplinaire.",
    "Le travail en binôme repose sur la confiance mutuelle et la communication non-verbale continue.",
    "Le débriefing à chaud transforme chaque match en opportunité concrète de progression.",
  ],
};
