// Work experience data — shared by the experience timeline (client) and site search (server)

export type RoleType =
  | "Full-time"
  | "Part-time"
  | "Freelance"
  | "Internship"
  | "Contract";

export type BilingualStr = { en: string; fr: string; de?: string; ar?: string };

export type Role = {
  title: BilingualStr;
  type: RoleType;
  startMonth: string;
  startYear: number;
  endMonth?: string;
  endYear?: number; // omit = Present
  description: BilingualStr[];
  stack?: string[];
};

export type Company = {
  id: string;
  name: string;
  initials: string;
  gradientColors: [string, string];
  location: BilingualStr;
  logo?: string;
  type: "Professional" | "Freelance";
  roles: Role[];
};

export const experience: Company[] = [
  {
    id: "jeelquest",
    name: "JeelQuest",
    initials: "JQ",
    gradientColors: ["#ffffff", "#f4f4f5"],
    logo: "/images/companies/jeelquest.png",
    location: { en: "Tunisia", fr: "Tunisie", de: "Tunesien", ar: "تونس" },
    type: "Professional",
    roles: [
      {
        title: {
          en: "Software Engineer Intern",
          fr: "Stagiaire Ingénieure Logiciel",
          de: "Praktikantin Software Engineering",
          ar: "متربصة في هندسة البرمجيات",
        },
        type: "Internship",
        startMonth: "Jun",
        startYear: 2026,
        endMonth: "Aug",
        endYear: 2026,
        description: [
          {
            en: "Built Talentyz, a multi-tenant talent-development platform, from design to production.",
            fr: "Développé Talentyz, une plateforme multi-tenant de développement des talents, de la conception à la production.",
            de: "Talentyz entwickelt, eine mandantenfähige Plattform zur Talententwicklung – vom Design bis zur Produktion.",
            ar: "بنيت Talentyz، منصة متعددة المؤسسات لتطوير المواهب، من التصميم إلى الإنتاج.",
          },
          {
            en: "Developed 9 NestJS microservices (Kafka, Redis, MongoDB) and a Next.js front end in English, French and Arabic.",
            fr: "Développé 9 microservices NestJS (Kafka, Redis, MongoDB) et un front-end Next.js en anglais, français et arabe.",
            de: "9 NestJS-Microservices (Kafka, Redis, MongoDB) und ein Next.js-Frontend auf Englisch, Französisch und Arabisch entwickelt.",
            ar: "طوّرت 9 خدمات مصغرة بـ NestJS (Kafka وRedis وMongoDB) وواجهة Next.js بالإنجليزية والفرنسية والعربية.",
          },
          {
            en: "Integrated the Claude API for an AI assistant and set up CI/CD with GitHub Actions and Docker.",
            fr: "Intégré l'API Claude pour un assistant IA et mis en place la CI/CD avec GitHub Actions et Docker.",
            de: "Die Claude API für einen KI-Assistenten integriert und CI/CD mit GitHub Actions und Docker aufgesetzt.",
            ar: "دمجت Claude API في مساعد ذكاء اصطناعي وأعددت CI/CD باستخدام GitHub Actions وDocker.",
          },
        ],
        stack: [
          "NestJS",
          "Next.js",
          "TypeScript",
          "Kafka",
          "Redis",
          "MongoDB",
          "Claude API",
          "GitHub Actions",
          "Docker",
        ],
      },
    ],
  },
  {
    id: "pikoro",
    name: "Pikoro",
    initials: "PK",
    gradientColors: ["#12d6c4", "#0fc9b8"],
    logo: "/images/companies/pikoro.png",
    location: { en: "Tunisia", fr: "Tunisie", de: "Tunesien", ar: "تونس" },
    type: "Professional",
    roles: [
      {
        title: {
          en: "Software Developer Intern",
          fr: "Stagiaire Développeuse Logiciel",
          de: "Praktikantin Softwareentwicklung",
          ar: "متربصة في تطوير البرمجيات",
        },
        type: "Internship",
        startMonth: "Jun",
        startYear: 2025,
        endMonth: "Aug",
        endYear: 2025,
        description: [
          {
            en: "Contributed to iGamez, a gamified university-club management platform (MERN), with AI chatbot integration for automated student support.",
            fr: "Contribué à iGamez, une plateforme gamifiée de gestion de clubs universitaires (MERN), avec l'intégration d'un chatbot IA pour l'assistance automatisée des étudiants.",
            de: "An iGamez mitgearbeitet, einer gamifizierten Plattform für Hochschulclubs (MERN), inklusive KI-Chatbot für den automatisierten Studierenden-Support.",
            ar: "ساهمت في iGamez، منصة مُلعَّبة لإدارة النوادي الجامعية (MERN)، مع دمج روبوت محادثة ذكي لدعم الطلبة آلياً.",
          },
        ],
        stack: ["MongoDB", "Express.js", "React.js", "Node.js", "AI Chatbot"],
      },
    ],
  },
  {
    id: "tls",
    name: "TLS",
    initials: "TLS",
    gradientColors: ["#1d4ed8", "#60a5fa"],
    location: { en: "Tunisia", fr: "Tunisie", de: "Tunesien", ar: "تونس" },
    type: "Professional",
    roles: [
      {
        title: {
          en: "Software Developer Intern",
          fr: "Stagiaire Développeuse Logiciel",
          de: "Praktikantin Softwareentwicklung",
          ar: "متربصة في تطوير البرمجيات",
        },
        type: "Internship",
        startMonth: "Feb",
        startYear: 2024,
        endMonth: "Jun",
        endYear: 2024,
        description: [
          {
            en: "Built a MERN Job Work Portal to monitor subcontractors in the textile industry.",
            fr: "Développé un portail Job Work MERN pour le suivi des sous-traitants dans l'industrie textile.",
            de: "Ein MERN-Portal zur Überwachung von Subunternehmern in der Textilindustrie entwickelt.",
            ar: "بنيت بوابة MERN لمتابعة المناولين في قطاع النسيج.",
          },
          {
            en: "Centralized task management, production tracking and performance dashboards in one system.",
            fr: "Centralisé la gestion des tâches, le suivi de production et les tableaux de bord de performance dans un seul système.",
            de: "Aufgabenverwaltung, Produktionsverfolgung und Leistungs-Dashboards in einem System zusammengeführt.",
            ar: "جمعت إدارة المهام ومتابعة الإنتاج ولوحات الأداء في نظام واحد.",
          },
        ],
        stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
      },
    ],
  },
  {
    id: "ip-label",
    name: "IP-LABEL",
    initials: "IP",
    gradientColors: ["#dc2626", "#f97316"],
    logo: "/images/companies/iplabel.png",
    location: { en: "Tunis, Tunisia", fr: "Tunis, Tunisie", de: "Tunis, Tunesien", ar: "تونس العاصمة، تونس" },
    type: "Professional",
    roles: [
      {
        title: { en: "QA Intern", fr: "Stagiaire QA", de: "Praktikantin Qualitätssicherung", ar: "متربصة في ضمان الجودة" },
        type: "Internship",
        startMonth: "Jun",
        startYear: 2023,
        endMonth: "Aug",
        endYear: 2023,
        description: [
          {
            en: "Deployed and configured Zabbix to monitor the performance and availability of applications and servers.",
            fr: "Déployé et configuré Zabbix pour surveiller la performance et la disponibilité des applications et des serveurs.",
            de: "Zabbix eingerichtet und konfiguriert, um Leistung und Verfügbarkeit von Anwendungen und Servern zu überwachen.",
            ar: "نشرت Zabbix وضبطته لمراقبة أداء التطبيقات والخوادم وتوفّرها.",
          },
          {
            en: "Set up dashboards and alert triggers to detect incidents early and support the QA team.",
            fr: "Mis en place des tableaux de bord et des déclencheurs d'alertes pour détecter les incidents au plus tôt et soutenir l'équipe QA.",
            de: "Dashboards und Alarmregeln eingerichtet, um Störungen früh zu erkennen und das QA-Team zu unterstützen.",
            ar: "أعددت لوحات متابعة ومحفّزات تنبيه لاكتشاف الحوادث مبكراً ودعم فريق ضمان الجودة.",
          },
        ],
        stack: ["Zabbix", "Monitoring", "Alerting", "QA"],
      },
    ],
  },
];
