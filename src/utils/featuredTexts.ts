/** Bullet points of the home page's "Featured work" cards, per language. <b> marks the highlights. */
type Lang = "en" | "fr" | "de" | "ar";

export const FEATURED_TEXTS: Record<string, Record<Lang, string[]>> = {
  roleminer: {
    en: [
      "Groups users with similar access into <b>proposed roles</b>: on a synthetic company of 500 users, 8 roles explain <b>93%</b> of 4,069 access grants.",
      "Finds people who can, for example, <b>create a vendor and approve its payment</b>, and checks each new request <b>before access is granted</b>.",
      "Python and scikit-learn for the mining, a <b>C#/.NET 10</b> API on <b>SQL Server</b>, and <b>84 tests</b> in GitHub Actions.",
    ],
    fr: [
      "Regroupe les utilisateurs aux accès similaires en <b>rôles proposés</b> : sur une entreprise synthétique de 500 utilisateurs, 8 rôles expliquent <b>93 %</b> des 4 069 droits.",
      "Repère qui peut, par exemple, <b>créer un fournisseur et approuver son paiement</b>, et contrôle chaque demande <b>avant d'accorder l'accès</b>.",
      "Python et scikit-learn pour le mining, une API <b>C#/.NET 10</b> sur <b>SQL Server</b> et <b>84 tests</b> dans GitHub Actions.",
    ],
    de: [
      "Fasst Benutzer mit ähnlichen Rechten zu <b>vorgeschlagenen Rollen</b> zusammen: In einem synthetischen Unternehmen mit 500 Benutzern erklären 8 Rollen <b>93 %</b> der 4.069 Rechte.",
      "Findet, wer zum Beispiel <b>einen Lieferanten anlegen und dessen Zahlung freigeben</b> kann, und prüft jede Anfrage, <b>bevor Zugriff vergeben wird</b>.",
      "Python und scikit-learn für das Mining, eine <b>C#/.NET-10</b>-API auf <b>SQL Server</b> und <b>84 Tests</b> in GitHub Actions.",
    ],
    ar: [
      '<bdi dir="rtl">يجمع المستخدمين ذوي الصلاحيات المتشابهة في <b>أدوار مقترحة</b>: على شركة اصطناعية من 500 مستخدم، تفسّر 8 أدوار <b>93%</b> من 4,069 صلاحية.</bdi>',
      '<bdi dir="rtl">يكشف من يستطيع مثلاً <b>إنشاء مورّد والموافقة على دفعته</b>، ويفحص كل طلب جديد <b>قبل منح الصلاحية</b>.</bdi>',
      '<bdi dir="rtl">الاستخراج بـ Python وscikit-learn، وواجهة <b>‎C#/.NET 10</b> على <b>SQL Server</b>، و<b>84 اختباراً</b> في GitHub Actions.</bdi>',
    ],
  },
  proofline: {
    en: [
      "<b>Six AI agents</b> turn user stories and an OpenAPI spec into API and browser tests, run them in a <b>sandbox</b> and sort every failure.",
      "Bug reports are filed <b>only after a person approves them</b>; on 20 planted bugs the reference run found <b>14</b>, for <b>$0.24</b>.",
      "Multi-company service with FastAPI, PostgreSQL, Playwright and MCP, deployed on <b>Azure with Terraform</b>.",
    ],
    fr: [
      "<b>Six agents IA</b> transforment des user stories et une spec OpenAPI en tests API et navigateur, les exécutent dans un <b>bac à sable</b> et trient chaque échec.",
      "Les rapports de bug ne sont déposés <b>qu'après validation par une personne</b> ; sur 20 bugs plantés, le run de référence en trouve <b>14</b>, pour <b>0,24 $</b>.",
      "Service multi-entreprise avec FastAPI, PostgreSQL, Playwright et MCP, déployé sur <b>Azure avec Terraform</b>.",
    ],
    de: [
      "<b>Sechs KI-Agenten</b> machen aus User Stories und einer OpenAPI-Spezifikation API- und Browsertests, führen sie in einer <b>Sandbox</b> aus und ordnen jeden Fehlschlag ein.",
      "Bugreports werden <b>erst nach Freigabe durch einen Menschen</b> eingereicht; von 20 eingebauten Bugs fand der Referenzlauf <b>14</b>, für <b>0,24 $</b>.",
      "Mandantenfähiger Dienst mit FastAPI, PostgreSQL, Playwright und MCP, auf <b>Azure mit Terraform</b> bereitgestellt.",
    ],
    ar: [
      "<b>ستة وكلاء ذكاء اصطناعي</b> يحوّلون قصص المستخدم ومواصفات OpenAPI إلى اختبارات API ومتصفح، ويشغّلونها في <b>بيئة معزولة</b> ويصنّفون كل فشل.",
      "لا تُرفع تقارير الأخطاء <b>إلا بعد موافقة شخص عليها</b>؛ ومن 20 خطأً مزروعاً وجد التشغيل المرجعي <b>14</b> بتكلفة <b>0.24 دولار</b>.",
      "خدمة متعددة الشركات بـ FastAPI وPostgreSQL وPlaywright وMCP، منشورة على <b>Azure باستخدام Terraform</b>.",
    ],
  },
  talentyz: {
    en: [
      "Multi-tenant talent-development platform built at JeelQuest, <b>from design to production</b>.",
      "<b>9 NestJS microservices</b> (Kafka, Redis, MongoDB) and a Next.js front end in English, French and Arabic.",
      "<b>Claude API</b> AI assistant, CI/CD with GitHub Actions and Docker.",
    ],
    fr: [
      "Plateforme multi-organisation de développement des talents réalisée chez JeelQuest, <b>de la conception à la production</b>.",
      "<b>9 microservices NestJS</b> (Kafka, Redis, MongoDB) et un front Next.js en anglais, français et arabe.",
      "Assistant IA basé sur l'<b>API Claude</b>, CI/CD avec GitHub Actions et Docker.",
    ],
    de: [
      "Mandantenfähige Plattform zur Talententwicklung bei JeelQuest, <b>vom Design bis zur Produktion</b>.",
      "<b>9 NestJS-Microservices</b> (Kafka, Redis, MongoDB) und ein Next.js-Frontend auf Englisch, Französisch und Arabisch.",
      "KI-Assistent mit der <b>Claude API</b>, CI/CD mit GitHub Actions und Docker.",
    ],
    ar: [
      "منصة متعددة المؤسسات لتطوير المواهب بنيتها في JeelQuest، <b>من التصميم إلى الإنتاج</b>.",
      "<b>9 خدمات مصغرة بـ NestJS</b> (Kafka وRedis وMongoDB) وواجهة Next.js بالإنجليزية والفرنسية والعربية.",
      "مساعد ذكاء اصطناعي مبني على <b>Claude API</b>، وCI/CD عبر GitHub Actions وDocker.",
    ],
  },
  alzcare: {
    en: [
      "<b>Alzheimer's care</b> platform for patients, caregivers, doctors and admins, each seeing only what their role allows.",
      "Explained <b>FastAPI risk model</b> and <b>ESP32 home monitoring</b> that alerts the doctor about wandering or night exits.",
      "Spring Cloud microservices, Keycloak and RabbitMQ; <b>~250 tests</b> green in a 10-job CI.",
    ],
    fr: [
      "Plateforme de suivi <b>Alzheimer</b> pour patients, aidants, médecins et administrateurs, chacun ne voyant que ce que son rôle permet.",
      "<b>Modèle de risque FastAPI</b> expliqué et <b>capteurs ESP32 à domicile</b> qui alertent le médecin en cas d'errance ou de sortie nocturne.",
      "Microservices Spring Cloud, Keycloak et RabbitMQ ; <b>~250 tests</b> au vert dans une CI de 10 jobs.",
    ],
    de: [
      "<b>Alzheimer-Pflegeplattform</b> für Patienten, Betreuende, Ärztinnen und Admins – jede Rolle sieht nur, was sie darf.",
      "Erklärtes <b>FastAPI-Risikomodell</b> und <b>ESP32-Heimüberwachung</b>, die bei Umherwandern oder nächtlichem Verlassen warnt.",
      "Spring-Cloud-Microservices, Keycloak und RabbitMQ; <b>~250 Tests</b> grün in einer CI mit 10 Jobs.",
    ],
    ar: [
      "منصة لرعاية <b>مرضى الزهايمر</b> للمرضى والمرافقين والأطباء والمشرفين، يرى كلٌّ منهم ما يسمح به دوره فقط.",
      "<b>نموذج خطر FastAPI</b> قابل للتفسير و<b>مراقبة منزلية بـ ESP32</b> تنبّه الطبيب عند التجوال أو الخروج ليلاً.",
      "خدمات Spring Cloud مصغرة وKeycloak وRabbitMQ؛ <b>~250 اختباراً</b> ناجحة في CI من 10 مهام.",
    ],
  },

  patchproof: {
    en: [
      "Two <b>LLM agents</b>: an Attacker proves each vulnerability with a pytest test, a Defender fixes it, and a fix is accepted <b>only if the tests prove it</b>.",
      "FastAPI, Redis/RQ worker, PostgreSQL and React; project code only runs in an <b>isolated Docker sandbox</b> with no network.",
      "Turned into a product: landing page, new UI in <b>3 languages</b> (incl. Arabic RTL) and <b>production hardening</b>.",
    ],
    fr: [
      "Deux <b>agents IA</b> : un Attaquant prouve chaque faille par un test pytest, un Défenseur la corrige — un correctif n'est accepté <b>que si les tests le prouvent</b>.",
      "FastAPI, worker Redis/RQ, PostgreSQL et React ; le code analysé ne tourne que dans un <b>bac à sable Docker isolé</b>, sans réseau.",
      "Transformé en produit : page d'accueil, nouvelle interface en <b>3 langues</b> (dont l'arabe RTL) et <b>durcissement pour la production</b>.",
    ],
    de: [
      "Zwei <b>LLM-Agenten</b>: Ein Angreifer beweist jede Schwachstelle mit einem pytest-Test, ein Verteidiger behebt sie – ein Fix gilt <b>nur, wenn die Tests ihn bestätigen</b>.",
      "FastAPI, Redis/RQ-Worker, PostgreSQL und React; Projektcode läuft nur in einer <b>isolierten Docker-Sandbox</b> ohne Netzwerk.",
      "Zum Produkt ausgebaut: Landingpage, neue Oberfläche in <b>3 Sprachen</b> (inkl. Arabisch RTL) und <b>Härtung für die Produktion</b>.",
    ],
    ar: [
      "<b>وكيلان ذكيان</b>: المهاجم يثبت كل ثغرة باختبار pytest والمدافع يصلحها — ولا يُقبل الإصلاح <b>إلا إذا أثبتته الاختبارات</b>.",
      "FastAPI وعامل Redis/RQ وPostgreSQL وReact؛ ولا يعمل كود المشروع إلا داخل <b>بيئة Docker معزولة</b> دون شبكة.",
      "تحوّل إلى منتج: صفحة تعريفية وواجهة جديدة بـ<b>3 لغات</b> (منها العربية RTL) و<b>تحصين للإنتاج</b>.",
    ],
  },
};
