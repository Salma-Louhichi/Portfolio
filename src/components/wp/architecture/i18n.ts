import type { NodeKind } from "./types";

/** Interface text of the architecture diagrams, in every language of the site.
 *  (Node details and replay log lines stay in English: they are technical terms.) */
export type ArchLang = "en" | "fr" | "de" | "ar";

type UI = {
  clickBox: string;
  tech: string;
  talksTo: string;
  eventFeed: string;
  waiting: string;
  stop: string;
  fullScreen: string;
  closeFullScreen: string;
  scrollHint: string;
  systemArchitecture: string;
  dataModel: string;
  kinds: Record<NodeKind, [string, string]>; // singular, plural
};

export const ARCH_UI: Record<ArchLang, UI> = {
  en: {
    clickBox: "Click a box for details", tech: "Tech", talksTo: "Talks to", eventFeed: "Event feed",
    waiting: "$ waiting — press", stop: "Stop", fullScreen: "Full screen", closeFullScreen: "Close full screen",
    scrollHint: "Scroll to zoom · drag to pan · Esc to close", systemArchitecture: "system architecture", dataModel: "data model",
    kinds: {
      client: ["Client", "Clients"], gateway: ["Gateway", "Gateways"], service: ["Service", "Services"],
      bus: ["Event bus", "Event buses"], data: ["Data store", "Data stores"], external: ["External API", "External APIs"],
      entity: ["Collection", "Collections"], sandbox: ["Sandbox", "Sandboxes"],
    },
  },
  fr: {
    clickBox: "Cliquez sur une boîte pour les détails", tech: "Technos", talksTo: "Échange avec", eventFeed: "Flux d'événements",
    waiting: "$ en attente — appuyez sur", stop: "Arrêter", fullScreen: "Plein écran", closeFullScreen: "Quitter le plein écran",
    scrollHint: "Molette pour zoomer · glisser pour déplacer · Échap pour fermer", systemArchitecture: "architecture du système", dataModel: "modèle de données",
    kinds: {
      client: ["Client", "Clients"], gateway: ["Passerelle", "Passerelles"], service: ["Service", "Services"],
      bus: ["Bus d'événements", "Bus d'événements"], data: ["Stockage", "Stockages"], external: ["API externe", "API externes"],
      entity: ["Collection", "Collections"], sandbox: ["Bac à sable", "Bacs à sable"],
    },
  },
  de: {
    clickBox: "Für Details auf ein Kästchen klicken", tech: "Technik", talksTo: "Spricht mit", eventFeed: "Ereignis-Feed",
    waiting: "$ wartet — drücke", stop: "Stopp", fullScreen: "Vollbild", closeFullScreen: "Vollbild schließen",
    scrollHint: "Scrollen zum Zoomen · Ziehen zum Verschieben · Esc zum Schließen", systemArchitecture: "Systemarchitektur", dataModel: "Datenmodell",
    kinds: {
      client: ["Client", "Clients"], gateway: ["Gateway", "Gateways"], service: ["Service", "Services"],
      bus: ["Event-Bus", "Event-Busse"], data: ["Datenspeicher", "Datenspeicher"], external: ["Externe API", "Externe APIs"],
      entity: ["Sammlung", "Sammlungen"], sandbox: ["Sandbox", "Sandboxes"],
    },
  },
  ar: {
    clickBox: "انقر على مربع لعرض التفاصيل", tech: "التقنيات", talksTo: "يتواصل مع", eventFeed: "سجل الأحداث",
    waiting: "$ في الانتظار — اضغط", stop: "إيقاف", fullScreen: "ملء الشاشة", closeFullScreen: "إغلاق ملء الشاشة",
    scrollHint: "مرّر للتكبير · اسحب للتحريك · Esc للإغلاق", systemArchitecture: "البنية المعمارية للنظام", dataModel: "نموذج البيانات",
    kinds: {
      client: ["عميل", "عملاء"], gateway: ["بوابة", "بوابات"], service: ["خدمة", "خدمات"],
      bus: ["ناقل أحداث", "نواقل أحداث"], data: ["مخزن بيانات", "مخازن بيانات"], external: ["واجهة خارجية", "واجهات خارجية"],
      entity: ["مجموعة", "مجموعات"], sandbox: ["بيئة معزولة", "بيئات معزولة"],
    },
  },
};

type SimText = { title: string; button: string; done: string };

/** Replay title, button and final line of each diagram (English lives in the graph files) */
export const SIM_I18N: Record<string, Partial<Record<ArchLang, SimText>>> = {
  talentyz: {
    fr: { title: "Un évaluateur approuve une soumission", button: "Rejouer une requête", done: "Terminé : le talent voit « +45 XP gagnés » en direct, dans sa langue" },
    de: { title: "Ein Prüfer genehmigt eine Einreichung", button: "Anfrage abspielen", done: "Fertig: Das Talent sieht „+45 XP verdient“ live, in seiner Sprache" },
    ar: { title: "مراجع يوافق على تسليم", button: "إعادة تشغيل طلب", done: "انتهى: يرى الموهوب «+45 نقطة» مباشرة وبلغته" },
  },
  igamez: {
    fr: { title: "Un étudiant achète une quête payante par virement", button: "Rejouer un achat", done: "Terminé : quête débloquée après validation du virement, facture prête" },
    de: { title: "Ein Student kauft eine Quest per Überweisung", button: "Kauf abspielen", done: "Fertig: Quest nach geprüfter Überweisung freigeschaltet, Rechnung bereit" },
    ar: { title: "طالب يشتري مهمة مدفوعة بتحويل بنكي", button: "إعادة تشغيل عملية شراء", done: "انتهى: فُتحت المهمة بعد مراجعة التحويل، والفاتورة جاهزة" },
  },
  "mon-constat-digital": {
    fr: { title: "Un agent demande un document manquant", button: "Rejouer une requête", done: "Terminé : les deux écrans affichent le même statut, et une nouvelle tentative n'appliquerait pas le changement deux fois" },
    de: { title: "Eine Agentin fordert ein fehlendes Dokument an", button: "Anfrage abspielen", done: "Fertig: Beide Bildschirme zeigen denselben Status, und ein erneuter Versuch würde die Änderung nicht doppelt anwenden" },
    ar: { title: "وكيلة تطلب مستنداً ناقصاً", button: "إعادة تشغيل طلب", done: "انتهى: الشاشتان تعرضان الحالة نفسها، وإعادة المحاولة لن تطبّق التغيير مرتين" },
  },
  patchproof: {
    fr: { title: "Une analyse, du lancement au correctif validé", button: "Rejouer une analyse", done: "Terminé : les correctifs sont acceptés par les tests, pas par le LLM, et le navigateur a vu chaque étape en direct" },
    de: { title: "Eine Analyse, vom Start bis zum geprüften Fix", button: "Analyse abspielen", done: "Fertig: Fixes werden von Tests angenommen, nicht vom LLM, und der Browser sah jeden Schritt live" },
    ar: { title: "تحليل من الإطلاق حتى إصلاح مُتحقَّق منه", button: "إعادة تشغيل تحليل", done: "انتهى: الاختبارات هي التي تقبل الإصلاحات لا النموذج، ورأى المتصفح كل خطوة مباشرة" },
  },
  alzcare: {
    fr: { title: "Un capteur détecte un mouvement à la porte d'entrée à 03:10", button: "Rejouer une alerte", done: "Terminé : une alerte fiable pour le médecin — jamais en double, jamais perdue" },
    de: { title: "Ein Sensor erkennt um 03:10 Bewegung an der Haustür", button: "Warnung abspielen", done: "Fertig: eine verlässliche Warnung für die Ärztin — nie doppelt, nie verloren" },
    ar: { title: "حساس يكشف حركة عند الباب الأمامي في 03:10", button: "إعادة تشغيل تنبيه", done: "انتهى: تنبيه موثوق للطبيب — دون تكرار ودون ضياع" },
  },
  proofline: {
    fr: { title: "Une personne approuve un rapport de bug", button: "Rejouer une approbation", done: "Terminé : le ticket contient exactement ce qui a été signé, et la décision figure dans le journal d'audit" },
    de: { title: "Ein Bugreport wird freigegeben", button: "Freigabe abspielen", done: "Fertig: Das Ticket enthält genau das, was signiert wurde, und die Entscheidung steht im Audit-Log" },
    ar: { title: "مراجع يعتمد تقرير خطأ", button: "إعادة تشغيل اعتماد", done: "انتهى: تحتوي التذكرة على ما وُقّع بالضبط، والقرار مسجل في سجل التدقيق" },
  },
  palmorrery: {
    fr: { title: "Un visiteur apprend « pouce levé » à l'application", button: "Rejouer la leçon", done: "Terminé : un nouveau geste appris, testé et enregistré sans qu'aucune image ne quitte le navigateur" },
    de: { title: "Der App wird „Daumen hoch“ beigebracht", button: "Lektion abspielen", done: "Fertig: eine neue Geste gelernt, getestet und gespeichert, ohne dass ein Bild den Browser verlässt" },
    ar: { title: "زائر يعلّم التطبيق إشارة «إبهام مرفوع»", button: "إعادة تشغيل الدرس", done: "انتهى: إيماءة جديدة تعلّمها التطبيق واختبرها وحفظها دون أن تغادر أي صورة المتصفح" },
  },
  roleminer: {
    fr: { title: "Un comptable fournisseurs peut-il aussi approuver des paiements ?", button: "Rejouer un contrôle d'accès", done: "Terminé : la demande est signalée avec 2 conflits avant que rien ne soit accordé" },
    de: { title: "Darf ein Kreditorenbuchhalter auch Zahlungen freigeben?", button: "Zugriffsprüfung abspielen", done: "Fertig: Die Anfrage wird mit 2 Konflikten markiert, bevor etwas vergeben wird" },
    ar: { title: "هل يحق لموظف الحسابات الدائنة الموافقة على المدفوعات أيضاً؟", button: "إعادة تشغيل فحص صلاحية", done: "انتهى: وُسم الطلب بتعارضين قبل منح أي شيء" },
  },
};
