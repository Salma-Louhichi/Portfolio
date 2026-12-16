import {
  Briefcase,
  GraduationCap,
  Cloud,
  Coffee,
} from "lucide-react";

/** Logo of a project, by id: /public/project-photos/<id>/logo.svg */
export const projectLogo = (id: string) => `/project-photos/${id}/logo.svg`;

/** Screenshots of each project (public/project-photos/<id>/<n>.webp) with captions */
type Caption = { fr: string; de: string; ar: string };
export const projectGallery: Record<string, { src: string; alt: string; i18n?: Caption }[]> = {
  "talentyz": [
    { src: "/project-photos/talentyz/1.webp", alt: "Owner command center — workspace KPIs, this week's priorities suggested by the Altair AI assistant, and quick actions", i18n: { fr: "Centre de pilotage du propriétaire — indicateurs de l'espace, priorités de la semaine proposées par l'assistant IA Altair et actions rapides", de: "Kommandozentrale der Inhaberin — Kennzahlen des Workspace, vom KI-Assistenten Altair vorgeschlagene Wochenprioritäten und Schnellaktionen", ar: "مركز قيادة المالك — مؤشرات مساحة العمل، أولويات الأسبوع التي يقترحها مساعد الذكاء الاصطناعي Altair، وإجراءات سريعة" } },
    { src: "/project-photos/talentyz/2.webp", alt: "Member command center — quest log, level and XP, active challenges and achievements, with an “XP earned” notification", i18n: { fr: "Centre de pilotage du membre — journal de quêtes, niveau et XP, défis et succès en cours, avec une notification « XP gagnés »", de: "Kommandozentrale eines Mitglieds — Quest-Log, Level und XP, aktive Challenges und Erfolge, mit einer „XP verdient“-Benachrichtigung", ar: "مركز قيادة العضو — سجل المهام، المستوى ونقاط الخبرة، التحديات والإنجازات الجارية، مع إشعار «تم كسب نقاط خبرة»" } },
    { src: "/project-photos/talentyz/3.webp", alt: "Quest library (manager view) — quest log progress, personal quests, status filters and tags", i18n: { fr: "Bibliothèque de quêtes (vue manager) — progression, quêtes personnelles, filtres par statut et étiquettes", de: "Quest-Bibliothek (Manager-Ansicht) — Fortschritt, persönliche Quests, Statusfilter und Tags", ar: "مكتبة المهام (عرض المدير) — التقدّم، المهام الشخصية، مرشحات الحالة والوسوم" } },
    { src: "/project-photos/talentyz/4.webp", alt: "My growth — level and XP, 90-day activity heatmap, forecasts, streak and challenges", i18n: { fr: "Ma progression — niveau et XP, carte d'activité sur 90 jours, prévisions, série et défis", de: "Mein Wachstum — Level und XP, 90-Tage-Aktivitäts-Heatmap, Prognosen, Serie und Challenges", ar: "تطوّري — المستوى ونقاط الخبرة، خريطة نشاط 90 يوماً، التوقعات، السلسلة والتحديات" } },
    { src: "/project-photos/talentyz/5.webp", alt: "Talent decisions — talent score with confidence range, promotion and retention likelihood, learning pace and top drivers", i18n: { fr: "Décisions talents — score avec intervalle de confiance, probabilité de promotion et de rétention, rythme d'apprentissage et principaux facteurs", de: "Talententscheidungen — Talent-Score mit Konfidenzbereich, Beförderungs- und Bindungswahrscheinlichkeit, Lerntempo und wichtigste Faktoren", ar: "قرارات المواهب — درجة الموهبة مع مجال الثقة، احتمال الترقية والبقاء، وتيرة التعلّم وأهم العوامل" } },
    { src: "/project-photos/talentyz/6.webp", alt: "The command center in Arabic, with a full right-to-left layout and the language switcher", i18n: { fr: "Le centre de pilotage en arabe, entièrement de droite à gauche, avec le sélecteur de langue", de: "Die Kommandozentrale auf Arabisch, komplett von rechts nach links, mit dem Sprachumschalter", ar: "مركز القيادة بالعربية، بتخطيط كامل من اليمين إلى اليسار مع مبدّل اللغة" } },
  ],
  "roleminer": [
    { src: "/project-photos/roleminer/1.webp", alt: "Choosing the number of roles — the silhouette score peaks at 8, the number of roles hidden in the test data", i18n: { fr: "Choix du nombre de rôles — le score de silhouette culmine à 8, le nombre de rôles cachés dans les données de test", de: "Wahl der Rollenzahl — der Silhouettenwert ist bei 8 am höchsten, der Zahl der in den Testdaten versteckten Rollen", ar: "اختيار عدد الأدوار — تبلغ درجة silhouette ذروتها عند 8، وهو عدد الأدوار المخفية في بيانات الاختبار" } },
    { src: "/project-photos/roleminer/2.webp", alt: "Access request check — an accounts payable clerk asks to approve payments; the API answers “not allowed” and names both conflicts", i18n: { fr: "Contrôle d'une demande d'accès — un comptable fournisseurs demande à approuver des paiements ; l'API refuse et nomme les deux conflits", de: "Prüfung einer Zugriffsanfrage — ein Kreditorenbuchhalter will Zahlungen freigeben; die API antwortet „nicht erlaubt“ und nennt beide Konflikte", ar: "فحص طلب صلاحية — موظف حسابات دائنة يطلب الموافقة على المدفوعات؛ ترد الواجهة «غير مسموح» وتسمّي التعارضين" } },
    { src: "/project-photos/roleminer/3.webp", alt: "The API documentation in Swagger UI — permissions, access requests, reports, users, role mining and SoD rules", i18n: { fr: "La documentation de l'API dans Swagger UI — permissions, demandes d'accès, rapports, utilisateurs, role mining et règles SoD", de: "Die API-Dokumentation in Swagger UI — Berechtigungen, Zugriffsanfragen, Berichte, Benutzer, Role Mining und SoD-Regeln", ar: "توثيق الواجهة في Swagger UI — الصلاحيات وطلبات الوصول والتقارير والمستخدمون واستخراج الأدوار وقواعد SoD" } },
  ],
  "patchproof": [
    { src: "/project-photos/patchproof/1.webp", alt: "Live analysis — two AI agents prove and patch each alert, with every tool call streamed from the sandbox", i18n: { fr: "Analyse en direct — deux agents IA prouvent et corrigent chaque alerte, chaque appel d'outil diffusé depuis le bac à sable", de: "Live-Analyse — zwei KI-Agenten beweisen und beheben jede Warnung, jeder Tool-Aufruf wird aus der Sandbox gestreamt", ar: "تحليل مباشر — وكيلان ذكيان يثبتان كل تنبيه ويصلحانه، مع بث كل استدعاء أداة من البيئة المعزولة" } },
    { src: "/project-photos/patchproof/2.webp", alt: "Import a Flask or FastAPI repo from GitHub or a ZIP; framework, size and tests are checked on upload", i18n: { fr: "Importer un dépôt Flask ou FastAPI depuis GitHub ou un ZIP ; framework, taille et tests vérifiés à l'import", de: "Ein Flask- oder FastAPI-Repository von GitHub oder als ZIP importieren; Framework, Größe und Tests werden beim Upload geprüft", ar: "استيراد مستودع Flask أو FastAPI من GitHub أو ملف ZIP؛ يُتحقق من الإطار والحجم والاختبارات عند الرفع" } },
    { src: "/project-photos/patchproof/3.webp", alt: "Human review — fixes the agents couldn't validate, with the proof test, the diff and which of the 3 checks failed", i18n: { fr: "Revue humaine — les correctifs que les agents n'ont pas pu valider, avec le test de preuve, le diff et la condition qui a échoué", de: "Menschliche Prüfung — Fixes, die die Agenten nicht bestätigen konnten, mit Beweistest, Diff und der fehlgeschlagenen Prüfung", ar: "المراجعة البشرية — الإصلاحات التي لم يتمكن الوكلاء من التحقق منها، مع اختبار الإثبات والتعديل والشرط الذي فشل" } },
  ],
  "proofline": [
    { src: "/project-photos/proofline/1.webp", alt: "Project dashboard — acceptance criteria passing, bugs caught, time saved and cost across nightly AI test runs", i18n: { fr: "Tableau de bord du projet — critères d'acceptation validés, bugs trouvés, temps gagné et coût au fil des exécutions nocturnes", de: "Projekt-Dashboard — erfüllte Akzeptanzkriterien, gefundene Bugs, gesparte Zeit und Kosten der nächtlichen KI-Testläufe", ar: "لوحة المشروع — معايير القبول الناجحة والأخطاء المكتشفة والوقت الموفَّر والتكلفة عبر عمليات التشغيل الليلية" } },
    { src: "/project-photos/proofline/2.webp", alt: "Audit log — who signed in, started runs and approved each bug report; append-only, exportable as CSV or JSON", i18n: { fr: "Journal d'audit — qui s'est connecté, a lancé des exécutions et approuvé chaque rapport ; en ajout seul, exportable en CSV ou JSON", de: "Audit-Log — wer sich angemeldet, Läufe gestartet und Bugreports freigegeben hat; nur anfügbar, als CSV oder JSON exportierbar", ar: "سجل التدقيق — من سجّل الدخول وشغّل الاختبارات واعتمد كل تقرير؛ للإضافة فقط وقابل للتصدير بصيغة CSV أو JSON" } },
    { src: "/project-photos/proofline/3.webp", alt: "Run review — drafted bug reports wait for a person, with the evidence behind them and a signed approval", i18n: { fr: "Revue d'une exécution — les rapports de bugs attendent une personne, avec leurs preuves et une approbation signée", de: "Prüfung eines Laufs — entworfene Bugreports warten auf einen Menschen, mit Belegen und signierter Freigabe", ar: "مراجعة عملية تشغيل — تقارير الأخطاء تنتظر إنساناً، مع أدلتها واعتماد موقّع" } },
  ],
  "palmorrery": [
    { src: "/project-photos/palmorrery/1.webp", alt: "Solar System, steered by hand — the next solar eclipse, calculated in the browser", i18n: { fr: "Le système solaire piloté de la main — la prochaine éclipse solaire, calculée dans le navigateur", de: "Das Sonnensystem, mit der Hand gesteuert — die nächste Sonnenfinsternis, im Browser berechnet", ar: "النظام الشمسي باليد — كسوف الشمس القادم محسوباً في المتصفح" } },
    { src: "/project-photos/palmorrery/2.webp", alt: "Teach a gesture — two models learn a new hand sign in the browser, then show how well they did", i18n: { fr: "Apprendre un geste — deux modèles apprennent un nouveau signe dans le navigateur, puis montrent leurs résultats", de: "Eine Geste beibringen — zwei Modelle lernen im Browser ein neues Handzeichen und zeigen ihr Ergebnis", ar: "تعليم إيماءة — نموذجان يتعلمان إشارة جديدة في المتصفح ثم يعرضان نتيجتهما" } },
  ],
  "mon-constat-digital": [
    { src: "/project-photos/mon-constat-digital/1.webp", alt: "Agent workspace — claims to handle, ranked by priority, with AI risk and compensation estimates", i18n: { fr: "Espace agent — les sinistres à traiter, classés par priorité, avec les estimations IA du risque et de l'indemnisation", de: "Arbeitsbereich der Agentin — zu bearbeitende Fälle nach Priorität, mit KI-Schätzungen zu Risiko und Entschädigung", ar: "مساحة عمل الوكيلة — الملفات المطلوب معالجتها مرتبة حسب الأولوية، مع تقديرات الذكاء الاصطناعي للخطر والتعويض" } },
    { src: "/project-photos/mon-constat-digital/2.webp", alt: "Admin queue for AI identity checks — face match score, document reading and a one-click decision", i18n: { fr: "File admin des vérifications d'identité par IA — score de correspondance du visage, lecture du document et décision en un clic", de: "Admin-Warteschlange der KI-Identitätsprüfungen — Gesichtsabgleich, Dokumentauslesung und Entscheidung mit einem Klick", ar: "طابور المشرف للتحقق من الهوية بالذكاء الاصطناعي — نسبة تطابق الوجه وقراءة الوثيقة وقرار بنقرة واحدة" } },
    { src: "/project-photos/mon-constat-digital/3.webp", alt: "One claim end to end — sealed report, live timeline, AI estimate, expert appointment and chat with the driver", i18n: { fr: "Un sinistre de bout en bout — constat scellé, chronologie en direct, estimation IA, rendez-vous d'expertise et messagerie avec le conducteur", de: "Ein Fall von Anfang bis Ende — versiegelter Bericht, Live-Zeitleiste, KI-Schätzung, Gutachtertermin und Chat mit dem Fahrer", ar: "ملف من البداية إلى النهاية — محضر مختوم، سجل زمني مباشر، تقدير ذكي، موعد خبرة ومحادثة مع السائق" } },
  ],
  "alzcare": [
    { src: "/project-photos/alzcare/1.webp", alt: "Patient page — autonomy history, explained ML care-risk estimate and home-monitoring alerts", i18n: { fr: "Fiche patient — historique d'autonomie, estimation de risque expliquée et alertes de surveillance à domicile", de: "Patientenseite — Verlauf der Selbstständigkeit, erklärte ML-Risikoschätzung und Warnungen der Heimüberwachung", ar: "صفحة المريض — سجل الاستقلالية، تقدير الخطر المُفسَّر وتنبيهات المراقبة المنزلية" } },
    { src: "/project-photos/alzcare/2.webp", alt: "Pairing ESP32 motion sensors to a patient's rooms, with a one-time device key", i18n: { fr: "Appairage des capteurs ESP32 aux pièces d'un patient, avec une clé d'appareil affichée une seule fois", de: "ESP32-Bewegungssensoren den Räumen eines Patienten zuordnen, mit einmalig angezeigtem Geräteschlüssel", ar: "ربط حساسات الحركة ESP32 بغرف المريض، مع مفتاح جهاز يُعرض مرة واحدة" } },
    { src: "/project-photos/alzcare/3.webp", alt: "Doctor's patient list, with patient creation in one step", i18n: { fr: "Liste des patients du médecin, avec création d'un patient en une étape", de: "Patientenliste der Ärztin, mit Anlage eines Patienten in einem Schritt", ar: "قائمة مرضى الطبيب، مع تسجيل مريض في خطوة واحدة" } },
  ],
  "igamez": [
    { src: "/project-photos/igamez/1.webp", alt: "Student dashboard — XP earned this week, streak, active quests with task progress, upcoming events and the campus leaderboard", i18n: { fr: "Tableau de bord étudiant — XP gagnés cette semaine, série, quêtes en cours, événements à venir et classement du campus", de: "Studierenden-Dashboard — diese Woche verdiente XP, Serie, aktive Quests, kommende Events und die Campus-Rangliste", ar: "لوحة الطالب — نقاط الخبرة هذا الأسبوع، السلسلة، المهام الجارية، الفعاليات القادمة وترتيب الحرم الجامعي" } },
    { src: "/project-photos/igamez/2.webp", alt: "Club manager analytics — members, quests and events, with quest status, task types, XP distribution and top students by period", i18n: { fr: "Statistiques du responsable de club — membres, quêtes et événements, statut des quêtes, types de tâches, répartition des XP et meilleurs étudiants par période", de: "Auswertungen für Clubleitungen — Mitglieder, Quests und Events, Quest-Status, Aufgabentypen, XP-Verteilung und Top-Studierende pro Zeitraum", ar: "تحليلات مسؤول النادي — الأعضاء والمهام والفعاليات، حالة المهام، أنواعها، توزيع نقاط الخبرة وأفضل الطلبة حسب الفترة" } },
    { src: "/project-photos/igamez/3.webp", alt: "University payment review — transfer receipts with the VAT and coupon breakdown, approved or rejected with a reason", i18n: { fr: "Validation des paiements par l'université — reçus de virement avec détail TVA et coupon, approuvés ou refusés avec un motif", de: "Zahlungsprüfung durch die Universität — Überweisungsbelege mit MwSt.- und Gutschein-Aufschlüsselung, genehmigt oder mit Begründung abgelehnt", ar: "مراجعة الدفعات من الجامعة — إيصالات التحويل مع تفصيل الضريبة والقسيمة، تُقبل أو تُرفض مع السبب" } },
  ],
};

export type RepoVisibility = "private" | "public";

/** Whether a project's source code can be seen on GitHub, by id */
export const projectRepo = (id: string): RepoVisibility | undefined =>
  projects.find((p) => p.href === `/project/${id}`)?.repo;

/** My role on a project, shown under its title */
export const projectMyRole = (id: string, lang: string) => {
  const r = projects.find((p) => p.href === `/project/${id}`)?.myRole;
  return r ? (r[lang as keyof typeof r] ?? r.en) : undefined;
};

/** A screenshot caption in the current language (English is the default) */
export const captionIn = (img: { alt: string; i18n?: Caption }, lang?: string | null) =>
  (lang && lang !== "en" && img.i18n?.[lang as keyof Caption]) || img.alt;

/** First screenshot of a project, used as its card cover */
export const projectCover = (id: string) => projectGallery[id]?.[0]?.src;

export const projects = [
  {
    title: "RoleMiner",
    type: "Side Project",
    repo: "public" as RepoVisibility,
    myRole: { en: "Back-end & data developer", fr: "Développeuse back-end & data", de: "Backend- und Datenentwicklerin", ar: "مطوّرة خلفية وبيانات (Back-end & Data)" },
    description: {
      en: "Role mining and separation-of-duties checks on access data, with scikit-learn, .NET 10 and SQL Server",
      fr: "Role mining et contrôle de la séparation des tâches (SoD), avec scikit-learn, .NET 10 et SQL Server",
      de: "Role Mining und Prüfung der Funktionstrennung (SoD) mit scikit-learn, .NET 10 und SQL Server",
      ar: "استخراج الأدوار وفحص فصل المهام (SoD) في بيانات الصلاحيات، بـ scikit-learn و‎.NET 10 وSQL Server",
    },
    logo: projectLogo("roleminer"),
    href: "/project/roleminer",
    ready: true,
  },
  {
    title: "PatchProof",
    type: "Academic",
    repo: "public" as RepoVisibility,
    myRole: { en: "Full-stack developer", fr: "Développeuse full-stack", de: "Full-Stack-Entwicklerin", ar: "مطوّرة متكاملة (Full-stack)" },
    description: {
      en: "Two AI agents prove and patch Python web vulnerabilities; a fix ships only when pytest proves it",
      fr: "Deux agents IA prouvent et corrigent les failles d'applis web Python ; un correctif n'est accepté que si pytest le prouve",
      de: "Zwei KI-Agenten beweisen und beheben Schwachstellen in Python-Web-Apps; ein Fix gilt nur, wenn pytest ihn beweist",
      ar: "وكيلان ذكيان يثبتان ثغرات تطبيقات الويب بـ Python ويصلحانها؛ ولا يُقبل الإصلاح إلا إذا أثبته pytest",
    },
    logo: projectLogo("patchproof"),
    href: "/project/patchproof",
    ready: true,
  },
  {
    title: "Proofline",
    type: "Side Project",
    repo: "public" as RepoVisibility,
    myRole: { en: "Full-stack developer", fr: "Développeuse full-stack", de: "Full-Stack-Entwicklerin", ar: "مطوّرة متكاملة (Full-stack)" },
    description: {
      en: "AI agents that turn user stories into executed tests and human-approved bug reports (Python, MCP, Azure)",
      fr: "Agents IA : des user stories aux tests exécutés et aux bugs validés par un humain (Python, MCP, Azure)",
      de: "KI-Agenten machen aus User Storys ausgeführte Tests und von Menschen freigegebene Bugreports (Python, MCP, Azure)",
      ar: "وكلاء أذكياء يحوّلون قصص المستخدم إلى اختبارات منفَّذة وتقارير أخطاء يعتمدها إنسان (Python وMCP وAzure)",
    },
    logo: projectLogo("proofline"),
    href: "/project/proofline",
    ready: true,
  },
  {
    title: "Talentyz",
    type: "Professional",
    repo: "private" as RepoVisibility,
    myRole: { en: "Full-stack software engineer", fr: "Ingénieure logicielle full-stack", de: "Full-Stack-Softwareingenieurin", ar: "مهندسة برمجيات متكاملة (Full-stack)" },
    description: {
      en: "A multi-tenant talent-development platform built from 9 NestJS microservices, Kafka, Next.js and an AI assistant",
      fr: "Plateforme multi-organisation de développement des talents : 9 microservices NestJS, Kafka, Next.js et un assistant IA",
      de: "Mandantenfähige Plattform zur Talententwicklung aus 9 NestJS-Microservices, Kafka, Next.js und einem KI-Assistenten",
      ar: "منصة متعددة المؤسسات لتطوير المواهب مبنية من 9 خدمات NestJS مصغرة وKafka وNext.js ومساعد ذكاء اصطناعي",
    },
    logo: projectLogo("talentyz"),
    href: "/project/talentyz",
    ready: true,
  },
  {
    title: "Palmorrery",
    type: "Side Project",
    repo: "public" as RepoVisibility,
    myRole: { en: "Front-end developer", fr: "Développeuse front-end", de: "Frontend-Entwicklerin", ar: "مطوّرة واجهات أمامية (Front-end)" },
    description: {
      en: "A 3D solar system you steer with your hand through a webcam, built with TypeScript, Three.js and MediaPipe",
      fr: "Un système solaire 3D piloté de la main par webcam, avec TypeScript, Three.js et MediaPipe",
      de: "Ein 3D-Sonnensystem, per Webcam mit der Hand gesteuert, gebaut mit TypeScript, Three.js und MediaPipe",
      ar: "نظام شمسي ثلاثي الأبعاد تقوده بيدك عبر كاميرا الويب، مبني بـ TypeScript وThree.js وMediaPipe",
    },
    logo: projectLogo("palmorrery"),
    href: "/project/palmorrery",
    ready: true,
  },
  {
    title: "Mon Constat Digital",
    type: "Academic",
    repo: "public" as RepoVisibility,
    myRole: { en: "Full-stack developer", fr: "Développeuse full-stack", de: "Full-Stack-Entwicklerin", ar: "مطوّرة متكاملة (Full-stack)" },
    description: {
      en: "Digital accident report app for Tunisian drivers and insurers, built with Flutter, Node.js and PostgreSQL",
      fr: "Application de constat amiable numérique pour conducteurs et assureurs tunisiens, en Flutter, Node.js et PostgreSQL",
      de: "Digitaler Unfallbericht für tunesische Fahrer und Versicherer, gebaut mit Flutter, Node.js und PostgreSQL",
      ar: "تطبيق محضر حوادث رقمي للسائقين وشركات التأمين في تونس، مبني بـ Flutter وNode.js وPostgreSQL",
    },
    logo: projectLogo("mon-constat-digital"),
    href: "/project/mon-constat-digital",
    ready: true,
  },
  {
    title: "AlzCare",
    type: "Academic",
    repo: "public" as RepoVisibility,
    myRole: { en: "Full-stack software engineer", fr: "Ingénieure logicielle full-stack", de: "Full-Stack-Softwareingenieurin", ar: "مهندسة برمجيات متكاملة (Full-stack)" },
    description: {
      en: "Alzheimer's care platform: Spring Boot microservices, Angular 18, FastAPI risk model and ESP32 home monitoring",
      fr: "Plateforme de suivi Alzheimer : microservices Spring Boot, Angular 18, modèle de risque FastAPI et capteurs ESP32",
      de: "Alzheimer-Pflegeplattform: Spring-Boot-Microservices, Angular 18, FastAPI-Risikomodell und ESP32-Heimüberwachung",
      ar: "منصة لرعاية الزهايمر: خدمات Spring Boot مصغرة وAngular 18 ونموذج خطر FastAPI ومراقبة منزلية بـ ESP32",
    },
    logo: projectLogo("alzcare"),
    href: "/project/alzcare",
    ready: true,
  },
  {
    title: "iGamez",
    type: "Professional",
    repo: "private" as RepoVisibility,
    myRole: { en: "Full-stack software engineer", fr: "Ingénieure logicielle full-stack", de: "Full-Stack-Softwareingenieurin", ar: "مهندسة برمجيات متكاملة (Full-stack)" },
    description: {
      en: "A gamified platform for university clubs: quests, XP, levels and paid quests, built on Express, MongoDB and React",
      fr: "Plateforme gamifiée pour clubs universitaires : quêtes, XP, niveaux et quêtes payantes (Express, MongoDB, React)",
      de: "Gamifizierte Plattform für Hochschulclubs: Quests, XP, Level und kostenpflichtige Quests, gebaut mit Express, MongoDB und React",
      ar: "منصة مُلعَّبة للنوادي الجامعية: مهام ونقاط خبرة ومستويات ومهام مدفوعة، مبنية بـ Express وMongoDB وReact",
    },
    logo: projectLogo("igamez"),
    href: "/project/igamez",
    ready: true,
  },
];

export const projectTypesData = {
  Professional: {
    color: "#FF5733", // Vibrant Orange-Red
    Icon: Briefcase,
  },
  Academic: {
    color: "#4287f5", // Bright Blue
    Icon: GraduationCap,
  },
  "Side Project": {
    color: "#e91e63", // Bold Pink
    Icon: Cloud,
  },
  Freelance: {
    color: "#28a745", // Vivid Green
    Icon: Coffee,
  },
};

export const projectStack = {
  roleminer: [
    "C#",
    ".NET",
    "ASP.NET Core",
    "EF Core",
    "SQL Server",
    "Python",
    "scikit-learn",
    "Pandas",
    "SQLAlchemy",
    "Machine Learning",
    "RBAC / SoD",
    "Swagger",
    "Docker",
    "xUnit",
    "Testcontainers",
    "pytest",
    "GitHub Actions",
    "OpenAPI",
  ],
  patchproof: [
    "AI Agents",
    "Python",
    "FastAPI",
    "React.js",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "RQ Workers",
    "Docker",
    "Sandboxing",
    "pytest",
    "Security",
    "i18n / RTL",
    "JWT",
  ],
  proofline: [
    "AI Agents",
    "MCP",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Azure OpenAI",
    "Playwright",
    "pytest",
    "Docker",
    "Sandboxing",
    "HTMX",
    "SQLAlchemy",
    "Terraform",
    "Azure",
    "GitHub Actions",
    "OpenAPI",
    "OAuth2 / OIDC",
    "Auth0",
    "OpenTelemetry",
  ],
  palmorrery: [
    "TypeScript",
    "Three.js",
    "MediaPipe",
    "TensorFlow.js",
    "Machine Learning",
    "WebRTC",
    "Web Workers",
    "Zod",
    "Vite",
    "Vitest",
    "Playwright",
    "GitHub Actions",
    "i18n / RTL",
  ],
  talentyz: [
    "NestJS",
    "Microservices",
    "Kafka",
    "Next.js",
    "React.js",
    "TypeScript",
    "MongoDB",
    "Redis",
    "MinIO",
    "Docker",
    "GitHub Actions",
    "Claude API",
    "LibreTranslate",
    "JWT",
  ],
  "mon-constat-digital": [
    "Flutter",
    "Dart",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Prisma",
    "SQLite",
    "Socket.IO",
    "Cryptography",
    "Claude API",
    "Machine Learning",
    "TensorFlow.js",
    "Docker",
    "GitHub Actions",
    "JWT",
  ],
  alzcare: [
    "Java",
    "Spring Boot",
    "Spring Cloud",
    "Microservices",
    "Angular",
    "Python",
    "FastAPI",
    "scikit-learn",
    "Ollama",
    "IoT",
    "ESP32-CAM",
    "Keycloak",
    "RabbitMQ",
    "PostgreSQL",
    "MongoDB",
    "Docker",
    "GitHub Actions",
    "OAuth2 / OIDC",
    "JWT",
  ],
  igamez: [
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "React.js",
    "Vite",
    "Tailwind CSS",
    "Redux Toolkit",
    "TanStack Query",
    "Docker",
    "Nginx",
    "Jest",
    "JWT",
  ],
};

export const getLocalizedProjects = (lang: "en" | "fr" | "de" | "ar") =>
  projects.map((p) => ({ ...p, description: p.description[lang] }));

export const searchSuggestions = [
  "NestJS",
  "Next.js",
  "Microservices",
  "Kafka",
  "Spring Boot",
  "Flutter",
  "FastAPI",
  "Docker",
  "AI Agents",
  "Machine Learning",
  "PostgreSQL",
  "MongoDB",
];
