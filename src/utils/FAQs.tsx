export type FAQ = {
  question: { en: string; fr: string; de: string; ar: string };
  answer: { en: string; fr: string; de: string; ar: string };
  tags?: string[];
};

export type LocalizedFAQ = {
  question: string;
  answer: string;
  tags?: string[];
};

export const FAQs: FAQ[] = [
  {
    question: {
      en: "What are you looking for right now?",
      fr: "Que recherchez-vous actuellement ?",
      de: "Wonach suchen Sie gerade?",
      ar: "ما الذي تبحثين عنه حالياً؟",
    },
    answer: {
      en: "I'm a final-year software engineering student at Esprit in Tunis, looking for an end-of-studies internship. I'm most at home on full-stack work: from the data model to production, with Node.js, NestJS, React/Next.js or Spring Boot, ideally on a product that uses AI.",
      fr: "Je suis étudiante en dernière année d'ingénierie logicielle à Esprit, à Tunis, et je recherche un stage de fin d'études. Je suis le plus à l'aise sur du full-stack : du modèle de données à la production, avec Node.js, NestJS, React/Next.js ou Spring Boot, idéalement sur un produit qui intègre de l'IA.",
      de: "Ich studiere im letzten Jahr Softwaretechnik an der Esprit in Tunis und suche ein Abschlusspraktikum. Am wohlsten fühle ich mich in der Full-Stack-Entwicklung: vom Datenmodell bis zur Produktion, mit Node.js, NestJS, React/Next.js oder Spring Boot – idealerweise an einem Produkt mit KI.",
      ar: "أنا طالبة في السنة الأخيرة من هندسة البرمجيات في Esprit بتونس، وأبحث عن تربص ختم الدروس. أكثر ما أرتاح فيه هو العمل المتكامل: من نموذج البيانات إلى الإنتاج، باستخدام Node.js وNestJS وReact/Next.js أو Spring Boot، ويفضّل أن يكون على منتج يستخدم الذكاء الاصطناعي.",
    },
    tags: ["Esprit"],
  },
  {
    question: {
      en: "What is the biggest system you have built?",
      fr: "Quel est le plus grand système que vous ayez construit ?",
      de: "Was ist das größte System, das Sie gebaut haben?",
      ar: "ما هو أكبر نظام قمتِ ببنائه؟",
    },
    answer: {
      en: "Talentyz, at JeelQuest: a multi-tenant talent-development platform I built from design to production. It runs on 9 NestJS microservices communicating through Kafka, with Redis and MongoDB, a Next.js front end in English, French and Arabic, an AI assistant on the Claude API, and CI/CD with GitHub Actions and Docker.",
      fr: "Talentyz, chez JeelQuest : une plateforme multi-tenant de développement des talents que j'ai construite de la conception à la production. Elle repose sur 9 microservices NestJS communiquant via Kafka, avec Redis et MongoDB, un front Next.js en anglais, français et arabe, un assistant IA basé sur l'API Claude, et une CI/CD avec GitHub Actions et Docker.",
      de: "Talentyz bei JeelQuest: eine mandantenfähige Plattform zur Talententwicklung, die ich vom Design bis zur Produktion gebaut habe. Sie läuft auf 9 NestJS-Microservices, die über Kafka kommunizieren, mit Redis und MongoDB, einem Next.js-Frontend auf Englisch, Französisch und Arabisch, einem KI-Assistenten auf Basis der Claude API sowie CI/CD mit GitHub Actions und Docker.",
      ar: "منصة Talentyz في JeelQuest: منصة متعددة المستأجرين لتطوير المواهب بنيتها من التصميم إلى الإنتاج. تعمل على 9 خدمات مصغرة بـ NestJS تتواصل عبر Kafka، مع Redis وMongoDB، وواجهة Next.js بالإنجليزية والفرنسية والعربية، ومساعد ذكاء اصطناعي مبني على Claude API، وCI/CD عبر GitHub Actions وDocker.",
    },
    tags: ["JeelQuest"],
  },
  {
    question: {
      en: "How do you use AI in your projects?",
      fr: "Comment utilisez-vous l'IA dans vos projets ?",
      de: "Wie setzen Sie KI in Ihren Projekten ein?",
      ar: "كيف تستخدمين الذكاء الاصطناعي في مشاريعك؟",
    },
    answer: {
      en: "As a feature, with checks around it. In PatchProof, two AI agents work on security vulnerabilities: an Attacker proves each flaw with a test and a Defender patches it, and a fix is accepted only if the tests prove it. I've also integrated the Claude API as an assistant in Talentyz, an AI chatbot in iGamez, and explainable ML models in Mon Constat Digital and AlzCare.",
      fr: "Comme une fonctionnalité, encadrée par des vérifications. Dans PatchProof, deux agents IA traitent les vulnérabilités : un Attaquant prouve chaque faille par un test et un Défenseur la corrige, et un correctif n'est accepté que si les tests le prouvent. J'ai aussi intégré l'API Claude comme assistant dans Talentyz, un chatbot IA dans iGamez, et des modèles ML explicables dans Mon Constat Digital et AlzCare.",
      de: "Als Funktion, mit Prüfungen drumherum. In PatchProof bearbeiten zwei KI-Agenten Sicherheitslücken: Ein Angreifer beweist jede Schwachstelle mit einem Test, ein Verteidiger behebt sie – ein Fix wird nur akzeptiert, wenn die Tests ihn bestätigen. Außerdem habe ich die Claude API als Assistenten in Talentyz, einen KI-Chatbot in iGamez und erklärbare ML-Modelle in Mon Constat Digital und AlzCare integriert.",
      ar: "كميزة، مع ضوابط تحيط بها. في PatchProof يعمل وكيلان ذكيان على الثغرات الأمنية: المهاجم يثبت كل ثغرة باختبار، والمدافع يصلحها، ولا يُقبل الإصلاح إلا إذا أثبتته الاختبارات. كما دمجت Claude API كمساعد في Talentyz، وروبوت محادثة ذكي في iGamez، ونماذج تعلم آلي قابلة للتفسير في Mon Constat Digital وAlzCare.",
    },
    tags: ["PatchProof"],
  },
  {
    question: {
      en: "Have you worked on mobile apps?",
      fr: "Avez-vous travaillé sur des applications mobiles ?",
      de: "Haben Sie an mobilen Apps gearbeitet?",
      ar: "هل عملتِ على تطبيقات الهاتف؟",
    },
    answer: {
      en: "Yes. Mon Constat Digital is a Flutter app (Android, iOS and web) that replaces the paper accident report, backed by a Node.js/Prisma/PostgreSQL API. I worked on the claim workflow and live tracking with Socket.IO, offline sync, messaging with the insurer's agent, and ML estimates of rejection risk, compensation and handling time.",
      fr: "Oui. Mon Constat Digital est une application Flutter (Android, iOS et web) qui remplace le constat amiable papier, adossée à une API Node.js/Prisma/PostgreSQL. J'ai travaillé sur le workflow des sinistres et le suivi en direct avec Socket.IO, la synchronisation hors ligne, la messagerie avec l'agent de l'assureur, et des estimations ML du risque de rejet, de l'indemnisation et du délai de traitement.",
      de: "Ja. Mon Constat Digital ist eine Flutter-App (Android, iOS und Web), die den Unfallbericht auf Papier ersetzt, mit einer Node.js/Prisma/PostgreSQL-API. Ich habe am Schadens-Workflow mit Live-Verfolgung über Socket.IO gearbeitet, an der Offline-Synchronisierung, den Nachrichten mit dem Agenten der Versicherung und an ML-Schätzungen zu Ablehnungsrisiko, Entschädigung und Bearbeitungsdauer.",
      ar: "نعم. Mon Constat Digital تطبيق Flutter (Android وiOS والويب) يعوّض محضر الحادث الورقي، مدعوم بواجهة Node.js/Prisma/PostgreSQL. عملت على سير العمل والمتابعة المباشرة عبر Socket.IO، والمزامنة دون اتصال، والرسائل مع وكيل شركة التأمين، وتقديرات تعلم آلي لخطر الرفض والتعويض ومدة المعالجة.",
    },
    tags: ["Mon Constat Digital"],
  },
  {
    question: {
      en: "Which backend stacks are you comfortable with?",
      fr: "Avec quelles stacks backend êtes-vous à l'aise ?",
      de: "Mit welchen Backend-Stacks arbeiten Sie?",
      ar: "ما هي تقنيات الخلفية التي تتقنينها؟",
    },
    answer: {
      en: "Mainly Node.js with NestJS or Express, and Java with Spring Boot. I've also used FastAPI for ML services and AI agents, and Symfony for an MVC app. AlzCare, for example, combines Spring Boot microservices behind a Spring Cloud Gateway, a FastAPI risk model, ESP32 home monitoring and an Angular 18 front end.",
      fr: "Principalement Node.js avec NestJS ou Express, et Java avec Spring Boot. J'ai aussi utilisé FastAPI pour des services ML et des agents IA, et Symfony pour une application MVC. AlzCare, par exemple, combine des microservices Spring Boot derrière une Spring Cloud Gateway, un modèle de risque FastAPI, des capteurs ESP32 à domicile et un front Angular 18.",
      de: "Hauptsächlich Node.js mit NestJS oder Express sowie Java mit Spring Boot. Außerdem habe ich FastAPI für ML-Services und KI-Agenten und Symfony für eine MVC-Anwendung eingesetzt. AlzCare kombiniert zum Beispiel Spring-Boot-Microservices hinter einem Spring Cloud Gateway, ein FastAPI-Risikomodell, ESP32-Heimüberwachung und ein Angular-18-Frontend.",
      ar: "أساساً Node.js مع NestJS أو Express، وJava مع Spring Boot. استخدمت أيضاً FastAPI لخدمات التعلم الآلي ووكلاء الذكاء الاصطناعي، وSymfony لتطبيق MVC. فمثلاً يجمع AlzCare بين خدمات Spring Boot المصغرة خلف Spring Cloud Gateway، ونموذج خطر بـ FastAPI، ومراقبة منزلية بـ ESP32، وواجهة Angular 18.",
    },
    tags: ["AlzCare"],
  },
  {
    question: {
      en: "Do you have experience with monitoring and QA?",
      fr: "Avez-vous de l'expérience en monitoring et QA ?",
      de: "Haben Sie Erfahrung mit Monitoring und QA?",
      ar: "هل لديك خبرة في المراقبة وضمان الجودة؟",
    },
    answer: {
      en: "Yes. During my QA internship at IP-Label I deployed and configured Zabbix to monitor the performance and availability of applications and servers, and set up dashboards and alert triggers so the QA team could catch incidents early.",
      fr: "Oui. Pendant mon stage QA chez IP-Label, j'ai déployé et configuré Zabbix pour surveiller la performance et la disponibilité des applications et des serveurs, et mis en place des tableaux de bord et des alertes pour que l'équipe QA détecte les incidents au plus tôt.",
      de: "Ja. Während meines QA-Praktikums bei IP-Label habe ich Zabbix aufgesetzt und konfiguriert, um Leistung und Verfügbarkeit von Anwendungen und Servern zu überwachen, und Dashboards sowie Alarm-Trigger eingerichtet, damit das QA-Team Vorfälle früh erkennt.",
      ar: "نعم. خلال تربصي في ضمان الجودة لدى IP-Label، نشرت وهيأت Zabbix لمراقبة أداء التطبيقات والخوادم وتوفرها، وأعددت لوحات متابعة ومنبهات حتى يكتشف فريق ضمان الجودة الحوادث مبكراً.",
    },
    tags: ["IP-LABEL"],
  },
  {
    question: {
      en: "What languages do you speak?",
      fr: "Quelles langues parlez-vous ?",
      de: "Welche Sprachen sprechen Sie?",
      ar: "ما هي اللغات التي تتحدثينها؟",
    },
    answer: {
      en: "Arabic (native), English and French (both fluent). I've also shipped a product in all three: the Talentyz front end supports English, French and Arabic.",
      fr: "Arabe (langue maternelle), anglais et français (courants). J'ai d'ailleurs livré un produit dans les trois : le front de Talentyz prend en charge l'anglais, le français et l'arabe.",
      de: "Arabisch (Muttersprache), Englisch und Französisch (beide fließend). Ich habe auch ein Produkt in allen drei Sprachen ausgeliefert: Das Talentyz-Frontend unterstützt Englisch, Französisch und Arabisch.",
      ar: "العربية (اللغة الأم)، والإنجليزية والفرنسية (بطلاقة). وقد سلّمت منتجاً باللغات الثلاث: واجهة Talentyz تدعم الإنجليزية والفرنسية والعربية.",
    },
    tags: ["Esprit"],
  },
];

export const getLocalizedFAQs = (lang: string): LocalizedFAQ[] => {
  const l = (["en", "fr", "de", "ar"].includes(lang) ? lang : "en") as "en" | "fr" | "de" | "ar";
  return FAQs.map((f) => ({
    question: f.question[l],
    answer: f.answer[l],
    tags: f.tags,
  }));
};
