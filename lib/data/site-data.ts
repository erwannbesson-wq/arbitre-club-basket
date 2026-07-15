export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

export const stats: Stat[] = [
  { label: "Modules de formation complets", value: "6" },
  { label: "Questions de quiz interactives", value: "120" },
  { label: "Heures de contenu pédagogique", value: "24", suffix: "h+" },
  { label: "Critères d'évaluation d'arbitre", value: "12" },
];

export interface Testimonial {
  name: string;
  role: string;
  club: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Karim B.",
    role: "Arbitre départemental, 2 ans d'expérience",
    club: "US Ivry Basket",
    quote:
      "J'ai découvert la mécanique à deux officiels grâce au module Placement et Mécanique. Les cas pratiques m'ont permis de comprendre des situations que je gérais mal en match, notamment les transitions rapides.",
  },
  {
    name: "Amandine R.",
    role: "Responsable arbitrage du club",
    club: "ES Basket Chartres",
    quote:
      "La plateforme nous a permis de structurer la formation de nos jeunes arbitres en école d'arbitrage. Le module Violations et Fautes est particulièrement bien détaillé, avec des exemples concrets.",
  },
  {
    name: "Thomas L.",
    role: "Arbitre régional, formateur au comité",
    club: "Comité départemental",
    quote:
      "L'outil d'évaluation des arbitres est un vrai plus : nous avons enfin un support structuré pour objectiver la progression de nos officiels de club, avec un historique et des graphiques clairs.",
  },
  {
    name: "Sofia M.",
    role: "Jeune arbitre, catégorie U15",
    club: "Basket Club Vitry",
    quote:
      "Le tableau de bord me motive à continuer : voir ma progression module par module et obtenir mon certificat de réussite m'a donné confiance avant mes premiers matchs seule.",
  },
];

export interface NewsItem {
  title: string;
  date: string;
  excerpt: string;
  category: string;
}

export const news: NewsItem[] = [
  {
    title: "Évolution des règles FIBA 2024-2025 : ce qui change pour les arbitres",
    date: "2026-03-12",
    excerpt:
      "Retour sur les dernières clarifications FIBA concernant le \"gather step\" et leur impact concret sur la lecture du marcher en cours de match.",
    category: "Réglementation",
  },
  {
    title: "Nouvelle session de formation pour les arbitres débutants du club",
    date: "2026-05-04",
    excerpt:
      "Le club lance une nouvelle session dédiée aux jeunes arbitres souhaitant passer leur premier niveau de qualification départementale.",
    category: "Formation",
  },
  {
    title: "Bilan de la saison : progression des arbitres évalués via la plateforme",
    date: "2026-06-20",
    excerpt:
      "Analyse des résultats d'évaluation collectés cette saison : les axes technique et relationnel montrent la plus forte progression parmi nos arbitres de club.",
    category: "Évaluation",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "La plateforme est-elle réservée aux arbitres officiels du club ?",
    answer:
      "Non, elle est accessible à toute personne souhaitant se former à l'arbitrage du basket-ball : joueurs curieux, parents bénévoles, jeunes en école d'arbitrage ou arbitres confirmés souhaitant réviser certains points réglementaires.",
  },
  {
    question: "Faut-il suivre les 6 thèmes dans l'ordre ?",
    answer:
      "Un ordre progressif est recommandé (des règles fondamentales vers l'éthique), mais chaque module est autonome et peut être consulté indépendamment selon vos besoins de révision ou de progression.",
  },
  {
    question: "Comment sont calculés les scores des quiz ?",
    answer:
      "Chaque quiz comporte 20 questions à choix multiples. Le score final correspond au nombre de bonnes réponses sur 20, avec une correction détaillée affichée pour chaque question, expliquant la règle appliquée.",
  },
  {
    question: "Le certificat de réussite a-t-il une valeur officielle de qualification FFBB ?",
    answer:
      "Le certificat délivré par la plateforme atteste de la validation des modules et des quiz au sein de l'outil de formation du club ; il constitue un support de suivi interne et ne remplace pas les qualifications officielles délivrées par la commission d'arbitrage du comité ou de la ligue.",
  },
  {
    question: "Comment fonctionne l'outil d'évaluation des arbitres ?",
    answer:
      "L'évaluateur renseigne 12 critères notés de 1 à 10 répartis en trois catégories (technique, pratique, relationnel). La plateforme calcule automatiquement une note globale, détermine un niveau indicatif, et permet d'exporter un rapport PDF ainsi que de suivre l'historique des évaluations dans le temps.",
  },
  {
    question: "Mes données de progression sont-elles conservées si je change d'appareil ?",
    answer:
      "Les données de progression et d'évaluation sont actuellement stockées localement sur l'appareil utilisé. Pour un usage multi-appareils ou multi-utilisateurs à l'échelle du club, une synchronisation via une base de données centralisée peut être mise en place (voir la documentation technique du projet).",
  },
];
