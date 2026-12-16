import type { GraphOverlays } from "./types";

/** FR text of the diagrams (generated; English lives in the graph files) */
const overlays: GraphOverlays = {
 "talentyz": {
  "groups": {
   "g-client": "Couche client",
   "g-gateway": "Couche passerelle",
   "g-services": "Services métier · NestJS",
   "g-data": "Bus d'événements & données",
   "g-external": "Externe"
  },
  "nodes": {
   "web": {
    "about": "Interface selon le rôle en anglais, français et arabe, avec trois thèmes et une barre d'onglets en bas sur mobile. La barre latérale s'adapte à 3 profils : admin, équipe et joueur.",
    "talksTo": [
     "Passerelle d'API (REST)",
     "Passerelle temps réel (SSE)"
    ]
   },
   "rt": {
    "about": "Garde un flux Server-Sent Events par utilisateur connecté et pousse les notifications en direct, comme « XP gagnés », sans recharger la page.",
    "talksTo": [
     "Redis (pub/sub)",
     "Application web (SSE)"
    ]
   },
   "api": {
    "about": "Le seul point d'entrée REST. Il vérifie le jeton d'accès HS256, ajoute le contexte utilisateur et organisation, et transmet /api/<domaine> au bon service.",
    "talksTo": [
     "Les 9 services métier (REST)"
    ]
   },
   "notification": {
    "about": "Boîte de réception, e-mails et préférences par type. Les notifications sont stockées sous forme de clé i18n avec paramètres, pour que chacun les lise dans sa langue.",
    "talksTo": [
     "Kafka",
     "MongoDB",
     "Redis"
    ]
   },
   "user": {
    "about": "Profils, registre d'XP, niveaux et succès. Il transforme une soumission validée en XP.",
    "points": [
     "Index unique sur (userId, sourceType, sourceId) : un événement rejoué ne paie jamais deux fois",
     "Publie xp.awarded, xp.level_up et achievement.unlocked"
    ],
    "talksTo": [
     "Kafka",
     "MongoDB"
    ]
   },
   "validation": {
    "about": "Soumissions et circuit de validation : revue manuelle, contrôle automatique, QR code, suivi du temps ou revue IA. Chaque revue va à un évaluateur désigné ou au moins chargé.",
    "points": [
     "Publie submission.submitted, validation.requested et submission.validated"
    ],
    "talksTo": [
     "Kafka",
     "MongoDB",
     "intelligence-service (pré-score IA)"
    ]
   },
   "quest": {
    "about": "Quêtes et leurs étapes typées (plus de 20 types), affectations, programmes, compétences et niveaux.",
    "points": [
     "La difficulté fixe le multiplicateur d'XP, de 0,75× à 1,5×, avec un plafond par quête",
     "Ajoute des preuves de compétence quand un travail est validé"
    ],
    "talksTo": [
     "Kafka",
     "MongoDB"
    ]
   },
   "auth": {
    "about": "Inscription, connexion, jetons d'accès et de rafraîchissement, vérification d'e-mail et réinitialisation du mot de passe, plus un changement de mot de passe obligatoire à la première connexion des propriétaires partenaires.",
    "talksTo": [
     "MongoDB",
     "Kafka"
    ]
   },
   "file": {
    "about": "Dépôt de preuves jusqu'à 50 Mo, servies par des URL signées.",
    "talksTo": [
     "MinIO"
    ]
   },
   "config": {
    "about": "Paramètres de chaque espace de travail.",
    "talksTo": [
     "MongoDB"
    ]
   },
   "workspace": {
    "about": "Organisations, adhésions à plusieurs rôles, départements, équipes, invitations avec contrôle du domaine, journal d'audit et synchronisation planifiée avec la base partenaires de JeelQuest.",
    "talksTo": [
     "MongoDB (Talentyz)",
     "Base JeelQuest",
     "Kafka"
    ]
   },
   "intelligence": {
    "about": "Statistiques, prédictions, décisions talents, l'assistant IA Altair et la traduction des contenus créés par les utilisateurs.",
    "points": [
     "Altair se replie sur des heuristiques déterministes quand aucune clé d'API n'est configurée"
    ],
    "talksTo": [
     "Kafka (événements d'activité)",
     "Claude API",
     "LibreTranslate"
    ]
   },
   "redis": {
    "about": "Cache, et diffusion des notifications en direct vers la passerelle temps réel.",
    "talksTo": [
     "notification-service",
     "Passerelle temps réel"
    ]
   },
   "minio": {
    "about": "Stockage objet compatible S3 pour les fichiers de preuve.",
    "talksTo": [
     "file-service"
    ]
   },
   "kafka": {
    "about": "Bus d'événements métier. Les effets de bord — créditer des XP, notifier, mettre à jour les statistiques — réagissent aux événements plutôt qu'à des appels directs : un consommateur lent ne bloque jamais une revue.",
    "points": [
     "25 noms d'événements typés dans un paquet partagé"
    ],
    "talksTo": [
     "Tous les services"
    ]
   },
   "mongo": {
    "about": "Source de vérité. Chaque document porte un organizationId, et une garde partagée limite chaque requête à une seule organisation.",
    "talksTo": [
     "Services"
    ]
   },
   "jq": {
    "about": "La base partenaires existante de JeelQuest, source de vérité pour les partenaires, synchronisée selon un planning.",
    "talksTo": [
     "workspace-service"
    ]
   },
   "claude": {
    "about": "Modèle de langage derrière Altair : génération de quêtes, pré-scores, reformulation des retours, coaching et rapports.",
    "talksTo": [
     "intelligence-service"
    ]
   },
   "libre": {
    "about": "Traduction auto-hébergée des contenus utilisateurs entre anglais, français et arabe, sans coût par caractère.",
    "talksTo": [
     "intelligence-service"
    ]
   }
  },
  "steps": {
   "s1": "L'évaluateur clique sur « Valider la revue » → POST /api/validations/…/review (jeton + x-locale)",
   "s2": "Jeton HS256 vérifié, utilisateur + organisation ajoutés, transmis à validation-service",
   "s3": "Évaluateur désigné vérifié · 3/3 décisions d'étape enregistrées · soumission approuvée",
   "s4": "submission.validated publié",
   "s5": "+45 XP écrits une seule fois (userId, sourceType, sourceId uniques) · niveau recalculé → xp.awarded",
   "s6": "Preuve de compétence ajoutée",
   "s7": "Événement d'activité consommé · statistiques mises à jour",
   "s8": "xp.awarded consommé · notification stockée en clé i18n + paramètres",
   "s9": "Publié sur le canal de l'utilisateur",
   "s10": "Diffusé sur le flux SSE ouvert du talent",
   "s11": "Fenêtre « +45 XP gagnés » et badge de cloche, sans rechargement"
  },
  "edges": {
   "web>api": "REST · HTTPS",
   "rt>web": "SSE",
   "api>g-services": "REST /api/*",
   "validation>kafka": "submission.validated",
   "notification>redis": "pub/sub",
   "redis>rt": "pub/sub",
   "file>minio": "S3 API",
   "workspace>jq": "synchro partenaires",
   "intelligence>claude": "HTTPS"
  }
 },
 "talentyz-data": {
  "groups": {
   "d-ws": "workspace-service",
   "d-user": "user-service",
   "d-quest": "quest-service",
   "d-val": "validation-service"
  },
  "nodes": {
   "org": {
    "about": "Une organisation : un partenaire avec sa propre image, ses domaines et ses rôles."
   },
   "membership": {
    "about": "Relie un utilisateur à une organisation avec plusieurs rôles et un département : une personne peut appartenir à plusieurs organisations."
   },
   "dept": {
    "about": "Une organisation a plusieurs départements."
   },
   "team": {
    "about": "Un département a plusieurs équipes, chacune avec un manager."
   },
   "u": {
    "about": "Une personne. Elle peut être membre de plusieurs organisations."
   },
   "profile": {
    "about": "Un par utilisateur : niveau, XP et données de progression."
   },
   "xp": {
    "about": "Registre des gains d'XP.",
    "points": [
     "Index unique sur (userId, sourceType, sourceId) : idempotent",
     "Index sur (organizationId, sourceType) pour les statistiques",
     "Les niveaux stockent minXp en cumul"
    ]
   },
   "quest": {
    "about": "Une mission avec des étapes typées, une difficulté qui fixe le multiplicateur d'XP et un circuit de validation ordonné."
   },
   "step": {
    "about": "Une sous-quête typée : texte long, lien, fichier, note, choix multiple…"
   },
   "comp": {
    "about": "Une compétence. Les quêtes sont liées à plusieurs compétences, et le travail validé y ajoute des preuves."
   },
   "assign": {
    "about": "Une quête confiée à un utilisateur.",
    "points": [
     "assignée → en cours → soumise → en revue → approuvée / refusée → terminée"
    ]
   },
   "program": {
    "about": "Un programme d'apprentissage composé de quêtes, mené par cohortes."
   },
   "cohort": {
    "about": "Un groupe de personnes qui suivent un programme ensemble."
   },
   "enroll": {
    "about": "Une personne inscrite à un programme."
   },
   "sub": {
    "about": "Réponses aux étapes, fichiers et pré-score Altair sur 100."
   },
   "valid": {
    "about": "Une revue : la méthode, l'évaluateur et une décision par étape."
   }
  },
  "steps": {},
  "edges": {
   "org>membership": "1–N",
   "u>membership": "1–N",
   "org>dept": "1–N",
   "dept>team": "1–N",
   "u>profile": "1–1",
   "profile>xp": "1–N",
   "quest>step": "1–N",
   "quest>comp": "N–N",
   "quest>assign": "1–N",
   "u>assign": "1–N",
   "assign>sub": "1–N",
   "sub>valid": "1–N",
   "program>quest": "N–N",
   "program>cohort": "1–N",
   "cohort>enroll": "1–N"
  }
 },
 "igamez": {
  "groups": {
   "g-client": "Couche client · React + Vite",
   "g-gateway": "Passerelle · un Nginx par application",
   "g-api": "API Express · TypeScript · :7010 — monolithe modulaire",
   "g-data": "Couche données",
   "g-external": "Externe"
  },
  "nodes": {
   "student": {
    "about": "Application étudiants (tableau de bord, quêtes, tâches, classement, événements, achats), avec l'espace responsable de club sous /admin.",
    "talksTo": [
     "API via Nginx (/api)"
    ]
   },
   "univ": {
    "about": "Administration universitaire : clubs, étudiants, vérification des événements, validation des paiements et retours sur les événements.",
    "talksTo": [
     "API via Nginx (/api)"
    ]
   },
   "admin": {
    "about": "Tableau de bord super-admin : partenaires, admins, gestion des XP de quête et des niveaux.",
    "talksTo": [
     "API via Nginx (/api)"
    ]
   },
   "ng-student": {
    "about": "Sert l'application monopage compilée et transmet /api/ à backend:7010 : le front n'appelle qu'une URL /api relative, sur la même origine.",
    "talksTo": [
     "Express API"
    ]
   },
   "ng-univ": {
    "about": "Sert l'application monopage compilée et transmet /api/ à backend:7010 : le front n'appelle qu'une URL /api relative, sur la même origine.",
    "talksTo": [
     "Express API"
    ]
   },
   "ng-admin": {
    "about": "Sert l'application monopage compilée et transmet /api/ à backend:7010 : le front n'appelle qu'une URL /api relative, sur la même origine.",
    "talksTo": [
     "Express API"
    ]
   },
   "quests": {
    "about": "Quêtes, tâches et progression des étudiants. Chaque tâche déclare comment elle est validée, et l'enum Task.type pilote la logique : 10 endpoints PATCH, un par mode de validation.",
    "points": [
     "Simple validation, retour écrit, photo / fichier / vidéo, scan QR, validation par le club ou l'université, quête prérequise, réponse à choix, constitution d'équipe",
     "questAccessGuard renvoie 403 QUEST_LOCKED tant qu'aucun achat non remboursé n'existe"
    ],
    "talksTo": [
     "MongoDB"
    ]
   },
   "xp": {
    "about": "Terminer une tâche rapporte des XP. AdjustXpForUser parcourt la table des niveaux pour recalculer le niveau actuel, le suivant et les XP restants, sans jamais passer sous zéro.",
    "points": [
     "101 niveaux (0–100) créés au démarrage avec une courbe d'XP par paliers",
     "Classements stockés par période : semaine, mois, année"
    ],
    "talksTo": [
     "MongoDB"
    ]
   },
   "events": {
    "about": "Événements validés par l'université et équipes d'événement avec rôles (responsable business, porteur du pitch, responsable finances…). Les quêtes d'équipe partagent les XP, avec un bonus individuel optionnel.",
    "talksTo": [
     "MongoDB"
    ]
   },
   "coupons": {
    "about": "Coupons en pourcentage vérifiés : expiration, nombre d'utilisations, montant minimum et quête éligible. Les responsables de club traitent les remboursements ; un remboursement retire l'accès sans effacer l'historique.",
    "talksTo": [
     "payments",
     "MongoDB"
    ]
   },
   "auth": {
    "about": "JWT lu dans l'en-tête Bearer ou un cookie, hachage bcrypt, codes OTP pour la vérification d'e-mail et la réinitialisation du mot de passe. 4 rôles imposés avec authorize(...).",
    "points": [
     "Connexion : 5 tentatives par 15 min · inscription : 3 par heure"
    ],
    "talksTo": [
     "MongoDB",
     "Brevo SMTP"
    ]
   },
   "uploads": {
    "about": "Preuves photo, fichier et vidéo et reçus de virement, écrits sur disque.",
    "talksTo": [
     "Disque local"
    ]
   },
   "stats": {
    "about": "Endpoints d'agrégation derrière les tableaux de bord des clubs et des universités, filtrés par période (tout, aujourd'hui, cette semaine, ce mois) et limités au club du responsable.",
    "talksTo": [
     "MongoDB"
    ]
   },
   "cron": {
    "about": "Tâche interne qui tourne chaque jour à 01:00 et dissout les équipes des événements terminés.",
    "talksTo": [
     "MongoDB"
    ]
   },
   "payments": {
    "about": "Calcul du prix (remise du coupon, TVA 19 %, total arrondi à 3 décimales en TND), reçus de virement validés par l'université et factures PDF.",
    "points": [
     "Une seule fonction unlockQuestForPayment pour le virement manuel et pour un fournisseur simulé prêt pour Flouci",
     "5 statuts : en attente, réglé, échoué, remboursement en attente, remboursé"
    ],
    "talksTo": [
     "coupons",
     "MongoDB",
     "ExchangeRate-API"
    ]
   },
   "disk": {
    "about": "Preuves et reçus déposés.",
    "talksTo": [
     "uploads"
    ]
   },
   "mongo": {
    "about": "Une seule base pour tout le domaine : chaque rôle voit des données cohérentes, sans synchronisation entre services. DB_ENV bascule entre MongoDB local et Atlas.",
    "talksTo": [
     "Express API"
    ]
   },
   "brevo": {
    "about": "E-mails de bienvenue, de vérification, de réinitialisation et codes OTP.",
    "talksTo": [
     "auth"
    ]
   },
   "fx": {
    "about": "Taux de change pour afficher les prix en TND, USD ou EUR, avec le TND comme base et un cache mémoire d'une heure.",
    "talksTo": [
     "payments"
    ]
   }
  },
  "steps": {
   "s1": "Paiement → POST /api/payments/initiate {questId, currency: TND, couponCode: ENACTUS20}",
   "s2": "/api transmis à backend:7010",
   "s3": "protect : JWT vérifié, utilisateur chargé · authorize(\"student\") validé",
   "s4": "Quête payante et pas encore achetée (UserQuestPurchase.exists)",
   "s5": "ENACTUS20 : actif, non expiré, sous maxUses, quête éligible → −20 %",
   "s6": "29,750 − 20 % + TVA 19 % = 28,322 TND · paiement créé (en attente)",
   "s7": "Reçu de virement envoyé → POST /api/payments/:id/receipt",
   "s8": "Reçu enregistré sur disque · listé dans GET /api/payments/pending-review",
   "s9": "L'administration universitaire approuve → POST /api/payments/:id/approve",
   "s10": "unlockQuestForPayment : paiement réglé · UserQuestPurchase + UserQuest + UserTasks créés · Coupon.usedCount +1",
   "s11": "questAccessGuard : achat trouvé → accès accordé",
   "s12": "Quête débloquée · facture PDF sur GET /api/payments/:id/invoice"
  },
  "edges": {
   "student>ng-student": "HTTPS",
   "univ>ng-univ": "HTTPS",
   "admin>ng-admin": "HTTPS",
   "ng-univ>g-api": "REST /api → :7010",
   "auth>brevo": "SMTP",
   "payments>fx": "taux",
   "uploads>disk": "Multer",
   "g-api>mongo": "Mongoose",
   "cron>mongo": "chaque jour 01:00"
  }
 },
 "igamez-data": {
  "groups": {
   "d-campus": "Universités & clubs",
   "d-quests": "Quêtes",
   "d-pay": "Paiements",
   "d-users": "Utilisateurs & progression"
  },
  "nodes": {
   "uni": {
    "about": "Une université. Elle valide les événements de ses clubs et contrôle les paiements."
   },
   "club": {
    "about": "Un club étudiant rattaché à une université, qui publie des quêtes."
   },
   "event": {
    "about": "Rattaché à un club et à une université.",
    "points": [
     "validationStatus : en attente, approuvé ou refusé"
    ]
   },
   "member": {
    "about": "Adhésion à un club.",
    "points": [
     "rôle : vice-président, trésorier, coordinateur d'événements…",
     "statut : en attente, actif ou inactif"
    ]
   },
   "team": {
    "about": "Une équipe d'événement avec des rôles. Une tâche quotidienne dissout les équipes des événements terminés. Les quêtes d'équipe suivent leur progression dans TeamQuestProgress."
   },
   "quest": {
    "about": "Une quête publiée par un club. Elle est liée à une catégorie et à une règle QuestXp, gratuite ou payante."
   },
   "task": {
    "about": "Une étape d'une quête ; son type décide comment elle est validée."
   },
   "payment": {
    "about": "Une tentative d'achat avec le détail complet du prix.",
    "points": [
     "en attente, réglé, échoué, remboursement en attente, remboursé"
    ]
   },
   "refund": {
    "about": "Une demande de remboursement traitée par le responsable du club."
   },
   "purchase": {
    "about": "Preuve d'accès à une quête payante.",
    "points": [
     "Index unique sur (utilisateur, quête) : la base bloque les doubles achats",
     "Vérifié par une seule requête exists() indexée à chaque appel de quête"
    ]
   },
   "coupon": {
    "about": "Remise en pourcentage.",
    "points": [
     "Code unique en majuscules",
     "Index composé {isActive, expiresAt}"
    ]
   },
   "level": {
    "about": "Seuils d'XP, créés au démarrage s'ils n'existent pas."
   },
   "user": {
    "about": "étudiant, responsable de club, université ou admin, avec un niveau actuel et le suivant."
   },
   "uq": {
    "about": "La progression d'un étudiant dans une quête."
   },
   "ut": {
    "about": "La réponse d'un étudiant à une tâche : en attente ou terminée, avec le fichier envoyé et le retour."
   }
  },
  "steps": {},
  "edges": {
   "uni>club": "1–N",
   "uni>event": "1–N",
   "event>team": "1–N",
   "club>member": "1–N",
   "club>quest": "1–N",
   "quest>task": "1–N",
   "quest>payment": "1–N",
   "payment>refund": "1–N",
   "payment>purchase": "1–1",
   "coupon>payment": "1–N",
   "user>level": "N–1",
   "user>uq": "1–N",
   "uq>ut": "1–N",
   "quest>uq": "1–N",
   "task>ut": "1–N"
  }
 },
 "patchproof": {
  "groups": {
   "g-client": "Client",
   "g-gateway": "Passerelle · seule entrée pour le navigateur",
   "g-services": "Services · même paquet Python, 2 commandes de démarrage",
   "g-data": "Données",
   "g-ext": "Externe"
  },
  "nodes": {
   "web": {
    "about": "Importer des projets, suivre les agents en direct, examiner les correctifs, lire les rapports et administrer la plateforme. Une page d'accueil publique, une connexion en écran partagé et un thème clair / sombre.",
    "points": [
     "Anglais, français et arabe (mise en page miroir de droite à gauche), plus de 300 clés chacun, typées pour qu'une clé manquante fasse échouer le build",
     "Recharge l'historique des étapes et reconnecte le WebSocket avec un délai croissant (1 à 10 s)"
    ],
    "talksTo": [
     "API (REST + WebSocket)"
    ]
   },
   "api": {
    "about": "Authentification (JWT), projets, analyses, rapports, livraison et relais WebSocket. Les routes sont chargées automatiquement depuis le routes.py de chaque module : un nouveau module se branche sans toucher au cœur.",
    "points": [
     "33 endpoints REST + 1 WebSocket",
     "Erreurs au format {detail, code} avec des codes lisibles par la machine",
     "En production, refuse de démarrer avec un secret JWT trop court ou par défaut"
    ],
    "talksTo": [
     "PostgreSQL",
     "Redis",
     "GitHub"
    ]
   },
   "sandbox": {
    "about": "Le seul endroit où tourne le code des projets. Un conteneur par analyse : les fichiers y sont copiés en archive tar, et le réseau est coupé avant tout code du projet. pytest, Bandit et Semgrep tournent dedans.",
    "points": [
     "2 Go de RAM, 120 s par commande, 256 PID",
     "Utilisateur non-root, cap_drop=ALL, no-new-privileges, système de fichiers racine en lecture seule"
    ],
    "talksTo": [
     "Uniquement le worker (API Docker)"
    ]
   },
   "worker": {
    "about": "Fait tourner l'orchestrateur et les boucles Attaquant / Défenseur : une boucle d'appels d'outils écrite à la main (172 lignes, sans LangChain), 3 essais et 30 appels d'outils par alerte, chaque réponse validée par un schéma Pydantic.",
    "points": [
     "Seul l'Attaquant peut écrire des tests ; seul le Défenseur peut appliquer un diff, et jamais sous tests/",
     "Le seul service qui monte docker.sock"
    ],
    "talksTo": [
     "Redis",
     "PostgreSQL",
     "Bac à sable",
     "OpenRouter"
    ]
   },
   "pg": {
    "about": "Utilisateurs, projets, analyses, alertes, tests de preuve, correctifs et la trace de chaque étape des agents.",
    "talksTo": [
     "API",
     "Worker"
    ]
   },
   "redis": {
    "about": "La file RQ « analyses » pour les tâches longues, et le canal pub/sub analyse:{id} qui transporte chaque étape du worker vers l'API.",
    "talksTo": [
     "API",
     "Worker"
    ]
   },
   "github": {
    "about": "Dépôts sources (git clone --depth 1, hooks désactivés), connexion OAuth avec le scope public_repo, et pull requests avec les correctifs acceptés. Les jetons sont chiffrés avec Fernet.",
    "talksTo": [
     "API"
    ]
   },
   "openrouter": {
    "about": "Le LLM derrière les deux agents, via une API compatible OpenAI avec appels de fonctions.",
    "points": [
     "Secrets, e-mails, téléphones et clés masqués avant chaque appel",
     "Délai de 60 s, 3 nouvelles tentatives (1 s, 4 s, 16 s), budget de 400 000 jetons par analyse"
    ],
    "talksTo": [
     "Worker"
    ]
   }
  },
  "steps": {
   "s1": "« Analyser » → POST /api/analyses avec le JWT Bearer",
   "s2": "Analyse enregistrée · tâche lancer_analyse mise dans la file « analyses »",
   "s3": "Le worker prend la tâche",
   "s4": "Nouveau conteneur · fichiers copiés en tar · réseau coupé · Bandit + Semgrep lancés",
   "s5": "Alertes normalisées, fusionnées, filtrées sur 4 familles CWE, priorisées et enregistrées",
   "s6": "L'Attaquant (secrets masqués) écrit une preuve pytest avec ecrire_test",
   "s7": "Le test de preuve passe → alerte confirmée (démo : injection SQL prouvée en 15 étapes, 17 s, 0,08 $)",
   "s8": "Le Défenseur propose un diff minimal avec appliquer_diff (toute modification sous tests/ est refusée)",
   "s9": "valider_correctif : la preuve doit maintenant échouer · les tests existants doivent passer · les scanners ne doivent plus signaler l'alerte",
   "s10": "Chaque étape publiée sur analyse:{id} au fil de l'eau",
   "s11": "L'API, abonnée au canal, relaie les étapes",
   "s12": "WebSocket → console en direct et parcours de l'alerte : Détectée → Attaquant → Défenseur → Corrigée"
  },
  "edges": {
   "web>api": "REST /api/* · JWT",
   "api>web": "WebSocket · étapes en direct",
   "api>github": "HTTPS",
   "api>redis": "mise en file · abonnement",
   "api>pg": "SQL",
   "worker>sandbox": "API Docker · tar, exec",
   "worker>openrouter": "appels de fonctions",
   "worker>redis": "tâche · publication",
   "worker>pg": "SQL"
  }
 },
 "patchproof-data": {
  "groups": {
   "d-m1": "Comptes & projets",
   "d-ana": "Analyses",
   "d-fail": "Failles & correctifs"
  },
  "nodes": {
   "user": {
    "about": "developpeur < responsable_securite < administrateur. Le premier compte devient administrateur.",
    "points": [
     "Mot de passe bcrypt, JWT de 12 h",
     "Jeton GitHub chiffré avec Fernet"
    ]
   },
   "projet": {
    "about": "Un projet importé : source (GitHub ou ZIP), framework détecté, commande de test, nombre de lignes et SHA du commit."
   },
   "params": {
    "about": "Limites et modèles des agents, initialisés depuis le .env et modifiables par les admins."
   },
   "etape": {
    "about": "Trace de chaque appel au LLM et aux outils (résultats tronqués à 4 000 caractères), diffusée en direct par WebSocket."
   },
   "analyse": {
    "about": "Une exécution : jetons utilisés, coût estimé et copie des limites au lancement. Supprimée en cascade avec son projet."
   },
   "faille": {
    "about": "Une alerte : CWE, famille, sévérité, accessibilité depuis une route web, priorité, exclusion et état."
   },
   "preuve": {
    "about": "Le test de preuve qui reproduit la faille (0 ou 1 par alerte)."
   },
   "correctif": {
    "about": "Une tentative du Défenseur avec son diff, le résultat de validation en JSON et une décision : en_attente, accepte ou rejete."
   }
  },
  "steps": {},
  "edges": {
   "user>projet": "1–N",
   "projet>analyse": "1–N",
   "analyse>etape": "1–N",
   "analyse>faille": "1–N",
   "faille>preuve": "0..1",
   "faille>correctif": "1–N"
  }
 },
 "alzcare": {
  "groups": {
   "g-client": "Client",
   "g-edge": "Passerelle & plateforme · Spring Cloud",
   "g-services": "Services métier · Spring Boot + FastAPI",
   "g-data": "Données · un stockage par service",
   "g-ext": "Externe"
  },
  "nodes": {
   "device": {
    "about": "Des capteurs de mouvement PIR (ou un simulateur Python) envoient l'heure, la pièce, la durée et l'intensité — jamais d'images. Chaque appareil s'authentifie avec sa propre clé de 256 bits.",
    "points": [
     "Firmware écrit en Arduino C++, pas encore testé sur du vrai matériel"
    ],
    "talksTo": [
     "Passerelle (REST + clé d'appareil)"
    ]
   },
   "web": {
    "about": "51 composants autonomes et 45 routes, avec un espace chargé à la demande par rôle (patient, aidant, médecin, admin) derrière une garde de route selon le rôle.",
    "points": [
     "Un intercepteur HTTP ajoute le JWT et le renouvelle en silence",
     "Cloche de notifications interrogée toutes les 30 s"
    ],
    "talksTo": [
     "Passerelle (REST /api)",
     "Keycloak (endpoint de jetons)",
     "Cloudinary (envoi d'images)"
    ]
   },
   "keycloak": {
    "about": "Fournisseur d'identité : realm alzcare avec les rôles PATIENT, CAREGIVER, DOCTOR et ADMIN et 3 clients. Émet des JWT RS256.",
    "points": [
     "Jetons client-credentials pour les appels entre services"
    ],
    "talksTo": [
     "Son propre PostgreSQL",
     "Passerelle (JWKS)",
     "identity-service (API admin)"
    ]
   },
   "gateway": {
    "about": "Valide chaque JWT avec le jeu de clés JWK de Keycloak, applique les règles de rôle de chaque chemin d'API, route la requête et ajoute un X-Correlation-ID. Journalise la durée de chaque requête.",
    "points": [
     "Ne laisse passer sans JWT que le chemin des capteurs (POST /api/events)"
    ],
    "talksTo": [
     "Tous les services",
     "Keycloak"
    ]
   },
   "eureka": {
    "about": "Registre de services : chaque service s'y enregistre, et les appels Feign sont résolus grâce à lui."
   },
   "config": {
    "about": "Sert le YAML de chaque service depuis config-repo, avec les profils default et docker. Protégé par HTTP Basic."
   },
   "identity": {
    "about": "Profils patient, médecin et aidant, évaluations d'autonomie, gestion des utilisateurs par l'admin et création de patients.",
    "points": [
     "Crée les utilisateurs Keycloak via l'API admin, et les supprime si l'étape care-team échoue",
     "141 tests, dont PostgreSQL avec Testcontainers"
    ],
    "talksTo": [
     "PostgreSQL",
     "Keycloak admin API",
     "care-team-service"
    ]
   },
   "careteam": {
    "about": "Affectations des médecins et des aidants, invitations, checklists quotidiennes, transmissions entre équipes, statistiques et intégrations externes. Un serveur de ressources JWT avec contrôles de propriété.",
    "points": [
     "Un DOCTOR ne peut affecter des patients qu'à lui-même ; un ADMIN à n'importe qui",
     "Au plus un médecin ACTIF par patient",
     "5 tests de non-régression sécurité"
    ],
    "talksTo": [
     "MySQL",
     "RxNav, IQAir, NewsAPI"
    ]
   },
   "event": {
    "about": "Authentifie les appareils, enregistre les mouvements et détecte les comportements à risque : errance (2 h ou plus dans 2 pièces ou plus), activité nocturne et mouvement à la porte d'entrée la nuit.",
    "points": [
     "Clés d'appareil stockées uniquement en empreinte SHA-256, comparées en temps constant",
     "Un épisode qui continue prolonge l'alerte ouverte au lieu d'en créer une en double",
     "Alertes envoyées après le commit, relancées chaque minute pendant 24 h",
     "26 tests, dont 11 sur les règles de détection"
    ],
    "talksTo": [
     "PostgreSQL",
     "care-team-service (client credentials)",
     "RabbitMQ"
    ]
   },
   "notification": {
    "about": "Notifications, modèles et campagnes planifiées (intervalle ou cron, par rôle, en IN_APP, EMAIL, SMS ou PUSH). Les règles sont réenregistrées au démarrage, et les envois en échec retentés 3 fois.",
    "points": [
     "E-mail, SMS et push sont encore des envois simulés qui ne font que journaliser",
     "34 tests, dont MongoDB et RabbitMQ avec Testcontainers"
    ],
    "talksTo": [
     "MongoDB",
     "RabbitMQ",
     "identity-service (Feign)"
    ]
   },
   "ml": {
    "about": "Estime la probabilité que la prochaine évaluation d'autonomie baisse de 2 points ou plus, avec les 3 facteurs les plus déterminants. Une régression logistique : la contribution de chaque facteur se lit directement.",
    "points": [
     "Entraîné sur 6 000 patients simulés : ROC-AUC 0,787 contre 0,774 pour le gradient boosting",
     "Réservé aux DOCTOR / ADMIN, et un médecin ne voit que ses patients",
     "Fiche du modèle et mention « non validé cliniquement » dans chaque réponse",
     "37 tests ; l'image Docker réentraîne le modèle au build"
    ],
    "talksTo": [
     "identity-service",
     "care-team-service"
    ]
   },
   "pgid": {
    "about": "4 tables avec des types enum natifs, migrées par Flyway. overall_score a une contrainte CHECK (1–10)."
   },
   "mysql": {
    "about": "5 tables care-team : affectations, checklists, transmissions et profils de soins."
   },
   "pgev": {
    "about": "Appareils, mouvements et comportements détectés, avec un index sur (patient_id, occurred_at) et un index partiel sur les alertes pas encore notifiées."
   },
   "rabbit": {
    "about": "Exchange alert.notifications → notification.queue (TTL des messages 30 s), avec un exchange et une file pour les messages en échec.",
    "talksTo": [
     "event-ingestion (émetteur)",
     "notification-service (consommateur)"
    ]
   },
   "mongo": {
    "about": "3 collections : notifications, notification_templates et scheduled_notification_rules."
   },
   "cloudinary": {
    "about": "Envoi d'images depuis l'application web."
   },
   "apis": {
    "about": "Recherche de médicaments (RxNav), qualité de l'air (IQAir) et actualités de la recherche sur Alzheimer (NewsAPI), appelées par care-team-service."
   }
  },
  "steps": {
   "s1": "ESP32 → POST /api/events avec X-Device-Id + X-Device-Key (porte d'entrée, 03:10)",
   "s2": "Chemin des capteurs autorisé sans JWT · routé vers event-ingestion via Eureka",
   "s3": "Clé hachée (SHA-256) et comparée en temps constant · patient + pièce lus dans l'appairage",
   "s4": "Mouvement enregistré",
   "s5": "PatternDetector : règle de nuit (22:00–06:00, Africa/Tunis) → NIGHT_EXIT_ATTEMPT · le capteur reçoit 202",
   "s6": "Après le commit : jeton client-credentials · médecin actif + aidants du patient",
   "s7": "Un AlertCreated par destinataire publié sur alert.notifications",
   "s8": "Consommé et enregistré dans MongoDB",
   "s9": "Cloche du médecin (toutes les 30 s) : « Sortie nocturne possible : mouvement à la porte d'entrée… » → Acquitter"
  },
  "edges": {
   "device>gateway": "REST + clé d'appareil",
   "web>gateway": "REST + JWT",
   "web>keycloak": "connexion OIDC",
   "web>cloudinary": "envoi d'images",
   "gateway>keycloak": "JWKS",
   "gateway>g-services": "REST · règles de rôle",
   "g-services>eureka": "enregistrement",
   "g-services>config": "lecture de config",
   "identity>keycloak": "REST admin",
   "notification>identity": "Feign via Eureka",
   "careteam>apis": "HTTPS",
   "ml>careteam": "jeton transmis",
   "identity>pgid": "JPA",
   "careteam>mysql": "JPA",
   "event>pgev": "JPA",
   "event>rabbit": "publication AMQP",
   "rabbit>notification": "AMQP"
  }
 },
 "alzcare-data": {
  "groups": {
   "d-kc": "Keycloak",
   "d-id": "identity · PostgreSQL",
   "d-ct": "care-team · MySQL",
   "d-ns": "notification · MongoDB",
   "d-ev": "event-ingestion · PostgreSQL"
  },
  "nodes": {
   "kcuser": {
    "about": "Les services ne font jamais de jointure entre bases : ils se référencent uniquement par l'identifiant utilisateur Keycloak."
   },
   "patient": {
    "about": "Identifié par un user_id Keycloak unique et indexé. Genre et langue sont des enums PostgreSQL natifs."
   },
   "autonomy": {
    "about": "Hygiène, médicaments, mobilité et alimentation, chacun INDEPENDENT, ASSISTED ou DEPENDENT, ramenés à un score global.",
    "points": [
     "La contrainte CHECK garde overall_score entre 1 et 10",
     "Historique complet conservé par patient (ON DELETE CASCADE)"
    ]
   },
   "doctor": {
    "about": "Le profil d'un médecin, identifié par son user_id Keycloak."
   },
   "caregiver": {
    "about": "Le profil d'un aidant, identifié par son user_id Keycloak."
   },
   "docassign": {
    "about": "Relie un médecin à un patient, avec au plus une affectation ACTIVE par patient."
   },
   "cgassign": {
    "about": "Relie un aidant à un patient.",
    "points": [
     "Rôle : PRIMARY, FAMILY ou EMERGENCY",
     "Statut : PENDING, ACTIVE ou REVOKED",
     "Jeton d'invitation, permissions et disponibilités"
    ]
   },
   "checklist": {
    "about": "Une tâche de soins quotidienne avec une catégorie (MEDICATION, INCIDENT, COGNITIVE_TEST, GENERAL) et une priorité, éventuellement confiée à un aidant."
   },
   "handover": {
    "about": "Notes entre aidants sur un patient, accusées par l'aidant suivant."
   },
   "careprofile": {
    "about": "Nom, date de naissance, adresse et stade du diagnostic, créés ou mis à jour par identity-service."
   },
   "notif": {
    "about": "Une notification pour un destinataire, sur un canal."
   },
   "rule": {
    "about": "Une campagne récurrente (intervalle ou cron) qui cible un rôle et produit de nombreuses notifications."
   },
   "template": {
    "about": "Titres et messages réutilisables avec des variables."
   },
   "camera": {
    "about": "Un capteur appairé : patient, pièce, adresse MAC unique, empreinte SHA-256 de sa clé et un statut (ACTIVE, PAUSED, OFFLINE)."
   },
   "activity": {
    "about": "Un mouvement : heure, pièce, durée et intensité — jamais une image. Indexé sur (patient_id, occurred_at)."
   },
   "pattern": {
    "about": "Un comportement à risque par patient : type, gravité, pièces et nombre de mouvements.",
    "points": [
     "Errance, activité nocturne ou tentative de sortie la nuit",
     "Un index partiel sur les alertes pas encore notifiées alimente la relance"
    ]
   }
  },
  "steps": {},
  "edges": {
   "kcuser>d-id": "user_id",
   "kcuser>d-ct": "ids utilisateur",
   "kcuser>d-ns": "recipientId",
   "patient>autonomy": "1–N",
   "rule>notif": "1–N",
   "camera>activity": "1–N"
  }
 },
 "mon-constat-digital": {
  "groups": {
   "g-clients": "Clients",
   "g-api": "API Express · Node.js 22 · :3000 — monolithe modulaire",
   "g-data": "Données",
   "g-ext": "Services externes"
  },
  "nodes": {
   "pwa": {
    "about": "Une page web autonome ouverte à tous : on scanne le QR code du constat ou on dépose le PDF signé, et la signature est vérifiée dans le navigateur, sans appel serveur.",
    "talksTo": [
     "Rien : la clé publique (JWK) est intégrée"
    ]
   },
   "local": {
    "about": "Les sinistres sont gardés sur le téléphone (et dans le navigateur grâce à sqlite3.wasm), et les écritures sont mises en file quand le réseau est coupé.",
    "points": [
     "Chaque écriture en file porte une clé d'idempotence"
    ],
    "talksTo": [
     "Application Flutter"
    ]
   },
   "app": {
    "about": "Une seule application pour les conducteurs, les agents d'assurance et les admins, sur Android, iOS et le web. Elle reprend les 5 modules de l'API dans lib/modules/, et la console admin passe en mise en page avec barre latérale dès 1000 px de large.",
    "points": [
     "Français, anglais et arabe (de droite à gauche), 1 173 clés chacun",
     "Mode sombre grâce à un système de jetons de palette"
    ],
    "talksTo": [
     "API (REST + Socket.io)",
     "Stockage local",
     "Tuiles OpenStreetMap"
    ]
   },
   "osm": {
    "about": "Tuiles de carte pour le lieu de l'accident, chargées en HTTPS par l'application.",
    "talksTo": [
     "Application Flutter"
    ]
   },
   "router": {
    "about": "Monte les 5 modules et contrôle chaque requête : requireAuth valide le JWT, requireRole le rôle, et companyScope(req) limite un agent aux sinistres de son assureur.",
    "points": [
     "102 routes REST, documentées en OpenAPI sur /api/docs",
     "Un test vérifie que chaque route documentée existe",
     "requireVerifiedIdentity avant qu'un conducteur puisse signer"
    ],
    "talksTo": [
     "users",
     "vehicles",
     "accidents",
     "constats",
     "claims"
    ]
   },
   "socket": {
    "about": "Attaché au même serveur HTTP. Après un changement, il indique aux clients concernés quel sinistre recharger, pour que le conducteur et l'agent voient le même statut.",
    "talksTo": [
     "Application Flutter (WebSocket)"
    ]
   },
   "users": {
    "about": "Comptes, sessions, historique de connexion avec alerte de nouvel appareil, codes OTP, connexion biométrique par clés d'appareil, et vérification d'identité par IA.",
    "points": [
     "Les vérifications d'identité incertaines vont dans une file de revue admin"
    ],
    "talksTo": [
     "Moteur visage / OCR",
     "PostgreSQL",
     "Notifications"
    ]
   },
   "vehicles": {
    "about": "Les véhicules et leurs contrats d'assurance, avec le companyId de l'assureur, et des rappels par e-mail ou WhatsApp.",
    "talksTo": [
     "PostgreSQL",
     "Notifications"
    ]
   },
   "accidents": {
    "about": "La déclaration d'accident : lieu, heure, véhicules, photos et les deux conducteurs.",
    "talksTo": [
     "PostgreSQL"
    ]
   },
   "constats": {
    "about": "Le constat numérique. Le conducteur A invite le conducteur B par QR code, tous deux cochent les 17 circonstances officielles et signent, puis le constat est scellé : un JWS ES256 dans le QR code et un bloc de signature ECDSA P-256 dans le PDF.",
    "points": [
     "Toute modification du PDF ou du jeton casse la signature (jws.test.js, constats.test.js)"
    ],
    "talksTo": [
     "PostgreSQL",
     "PWA de vérification (hors ligne, via la clé publique)"
    ]
   },
   "claims": {
    "about": "Le sinistre après le constat : 9 statuts dans une machine à états partagée (les mêmes transitions en Dart et en JavaScript), documents, rendez-vous d'expertise, messagerie et notifications.",
    "points": [
     "canMove() refuse toute transition non autorisée",
     "Les nouvelles tentatives hors ligne sont dédoublonnées avec ProcessedRequest"
    ],
    "talksTo": [
     "PostgreSQL",
     "Socket.io",
     "Analyses IA",
     "Notifications"
    ]
   },
   "face": {
    "about": "Tourne dans l'API, donc aucune photo ne quitte le serveur. face-api compare la photo du document à trois photos de vivacité, et Tesseract lit le document : chiffres de contrôle de la MRZ, et noms arabes comparés par leurs consonnes.",
    "points": [
     "Consentement explicite et daté ; photos du visage supprimées après la décision ; aucune empreinte faciale stockée",
     "30 analyses maximum par compte et par heure (loi tunisienne 2004-63)"
    ],
    "talksTo": [
     "module users"
    ]
   },
   "notify": {
    "about": "E-mails, codes OTP, décisions d'identité, mises à jour des sinistres et rappels véhicule, en français, anglais ou arabe.",
    "talksTo": [
     "SMTP",
     "Passerelle WhatsApp OpenWA"
    ]
   },
   "ai": {
    "about": "Pour chaque sinistre : risque de rejet avec ses facteurs principaux, une fourchette d'indemnisation en TND et le délai de traitement restant, grâce à un petit modèle entraîné en interne (régression logistique et ridge) stocké dans model.json. Les LLM ne font qu'écrire des résumés et des réponses suggérées.",
    "points": [
     "Entraîné sur des cas synthétiques et les sinistres clôturés (npm run ml:train)",
     "Repli sur des règles quand aucun LLM n'est configuré ou qu'un fournisseur échoue : l'application marche sans aucune clé d'API"
    ],
    "talksTo": [
     "module claims",
     "Fournisseurs de LLM"
    ]
   },
   "pg": {
    "about": "21 modèles sur 20 migrations, partagés par les 5 modules. Tourne dans Docker ; les migrations et les comptes de démo sont appliqués au démarrage.",
    "talksTo": [
     "Les 5 modules (Prisma)"
    ]
   },
   "smtp": {
    "about": "Envoie les e-mails et les codes OTP.",
    "talksTo": [
     "Notifications"
    ]
   },
   "wa": {
    "about": "Passerelle WhatsApp optionnelle, lancée avec son propre profil Docker Compose.",
    "talksTo": [
     "Notifications"
    ]
   },
   "llm": {
    "about": "Claude (API ou CLI) ou toute API compatible OpenAI (OpenAI, Perplexity), choisi avec AI_PROVIDER. Utilisé uniquement pour du texte : résumés de sinistres, réponses suggérées et assistant de l'agent.",
    "talksTo": [
     "Analyses IA"
    ]
   }
  },
  "steps": {
   "s1": "L'agent touche « Demander un document » sur SIN-2026-0418 → appel REST avec le JWT et une clé d'idempotence",
   "s2": "requireAuth : jeton valide · rôle agent · companyScope : le sinistre appartient à l'assureur de l'agent",
   "s3": "claims.workflow canMove(En cours d'examen → Document demandé) ✓",
   "s4": "Une transaction Prisma : statut du sinistre · ClaimEvent · DocumentRequest · ClaimNotification · clé enregistrée dans ProcessedRequest",
   "s5": "Émet « recharger le sinistre SIN-2026-0418 »",
   "s6": "Le téléphone du conducteur recharge la chronologie et affiche un badge",
   "s7": "Le conducteur est aussi prévenu par e-mail ou WhatsApp, dans sa langue",
   "s8": "Réponse reçue sur l'application de l'agent → copie locale drift mise à jour"
  },
  "edges": {
   "app>local": "drift",
   "app>osm": "HTTPS",
   "app>router": "REST + JWT",
   "socket>app": "recharger le sinistre",
   "ai>llm": "HTTPS",
   "g-api>pg": "SQL (Prisma)"
  }
 },
 "mon-constat-digital-data": {
  "groups": {
   "d-acc": "Assureurs et comptes",
   "d-rep": "Constat",
   "d-sys": "Synchronisation et usage IA",
   "d-claims": "Sinistres · multi-assureur par companyId"
  },
  "nodes": {
   "company": {
    "about": "Une compagnie d'assurance. Les agents et les sinistres portent son companyId, ce qui limite chaque agent aux sinistres de son assureur."
   },
   "agency": {
    "about": "Les agences de la compagnie."
   },
   "user": {
    "about": "Un compte avec un rôle. Les agents appartiennent à une compagnie ; un admin voit tout."
   },
   "vehicle": {
    "about": "Le véhicule d'un conducteur avec son contrat d'assurance et son assureur."
   },
   "session": {
    "about": "Sessions, jetons de rafraîchissement, clés d'appareil pour la connexion biométrique, et historique de connexion (LoginEvent)."
   },
   "identity": {
    "about": "Une vérification d'identité : type de document, correspondance IA, contrôles réussis, consentement daté et décision. Les photos sont supprimées après la décision."
   },
   "accident": {
    "about": "L'accident déclaré."
   },
   "constat": {
    "about": "Le constat numérique : statut, les deux signatures et le sceau cryptographique."
   },
   "processed": {
    "about": "Associe chaque clé d'idempotence à la réponse enregistrée, écrite dans la même transaction que le changement : une requête hors ligne relancée reçoit la réponse d'origine."
   },
   "aicall": {
    "about": "Compte les appels aux LLM par compte."
   },
   "claim": {
    "about": "Un sinistre, qui passe par 9 statuts via la machine à états partagée. Son companyId le rattache à un seul assureur."
   },
   "notif": {
    "about": "Notifications affichées en badges et envoyées par e-mail ou WhatsApp."
   },
   "ainote": {
    "about": "Résumés IA et réponses suggérées enregistrés par sinistre."
   },
   "event": {
    "about": "La chronologie du sinistre, une entrée par changement."
   },
   "doc": {
    "about": "Les fichiers joints au sinistre."
   },
   "docreq": {
    "about": "Un document que l'agent a demandé au conducteur."
   },
   "chat": {
    "about": "Les messages du sinistre entre le conducteur et l'agent."
   }
  },
  "steps": {},
  "edges": {}
 },
 "proofline": {
  "groups": {
   "g-data": "Données",
   "g-client": "Clients",
   "g-gateway": "Processus web · sans clé de modèle ni accès Docker",
   "g-services": "Worker et ses outils · MCP via stdio",
   "g-run": "Exécution des tests · isolée",
   "g-ext": "Externe"
  },
  "nodes": {
   "ci": {
    "about": "Lance une exécution sur une pull request ou après un déploiement, puis rend compte par un statut et un commentaire unique tenu à jour.",
    "points": [
     "Une clé d'API peut lancer et lire des exécutions, mais rien approuver"
    ]
   },
   "browser": {
    "about": "Là où l'on lit les preuves, modifie un rapport de bug, puis l'approuve ou le rejette.",
    "points": [
     "Thèmes clair et sombre",
     "Pages publiques en anglais, français, allemand et arabe"
    ],
    "talksTo": [
     "API et application web",
     "Fournisseur d'identité"
    ]
   },
   "api": {
    "about": "Sert les pages et l'API REST, gère la connexion et les rôles, et signe les approbations. Ce processus n'a ni clé de modèle ni accès à Docker.",
    "points": [
     "Quatre rôles : propriétaire, admin, relecteur, lecteur",
     "Approbations signées en Ed25519 sur le titre et le texte exacts"
    ],
    "talksTo": [
     "PostgreSQL",
     "Navigateur",
     "CI"
    ]
   },
   "pg": {
    "about": "Exécutions, rapports, organisations et journal d'audit. C'est aussi la file d'attente : aucun broker de messages à gérer.",
    "points": [
     "La sécurité au niveau des lignes sépare les données de chaque organisation",
     "L'application peut ajouter des entrées d'audit, pas les modifier ni les supprimer"
    ]
   },
   "search": {
    "about": "Trouve les user stories et les opérations d'API utiles à un test : résultats par mots-clés (BM25) et par vecteurs, fusionnés par rang réciproque."
   },
   "worker": {
    "about": "Prend les exécutions et les mène étape par étape : planifier, explorer, écrire, exécuter, trier, rapporter. Chaque étape peut reprendre après un plantage.",
    "points": [
     "Le code décide de ce qu'il peut prouver (tests instables, endpoints inventés) avant d'interroger un modèle",
     "Un coût plafonné par exécution, 1,50 $ par défaut"
    ],
    "talksTo": [
     "PostgreSQL",
     "Azure OpenAI",
     "Serveurs MCP"
    ]
   },
   "specs": {
    "about": "Permet à un agent de chercher dans les user stories et les opérations du document OpenAPI.",
    "talksTo": [
     "Index de recherche exporté"
    ]
   },
   "pw": {
    "about": "Permet à l'agent Explorateur de parcourir l'application et d'en dresser le plan. Il a besoin de Docker : cette étape est désactivée sur Azure.",
    "talksTo": [
     "Application testée"
    ]
   },
   "runnermcp": {
    "about": "Écrit les fichiers de test et lance les exécutions isolées.",
    "talksTo": [
     "Docker, ou le job Azure"
    ]
   },
   "trackermcp": {
    "about": "Crée les tickets et la pull request de tests, mais seulement avec une approbation signée valide. Un contenu modifié après l'approbation est refusé."
   },
   "app": {
    "about": "L'application contrôlée. ShopLite, une petite boutique d'exemple, sert au benchmark : 20 bugs y ont été introduits."
   },
   "runner": {
    "about": "Exécute un lot de tests écrits par l'IA de façon isolée et enregistre chaque requête HTTP, secrets masqués.",
    "points": [
     "En local : un conteneur Docker non-root, en lecture seule, qui n'atteint que l'application testée",
     "Sur Azure : un job Container Apps séparé qui récupère ses tests avec un jeton à usage unique ; l'isolation est plus faible qu'avec Docker en local"
    ],
    "talksTo": [
     "Application testée"
    ]
   },
   "idp": {
    "about": "Connexion d'entreprise. Le déploiement fige les clés publiques du fournisseur : le serveur n'a jamais à l'appeler et le réseau Azure reste fermé."
   },
   "otel": {
    "about": "Traces de chaque étape, avec les jetons et le coût par agent."
   },
   "aoai": {
    "about": "Le modèle derrière les agents : planification, écriture, tri et rapports."
   },
   "trackers": {
    "about": "Les bugs approuvés y deviennent des tickets. Le jeton de chaque projet est chiffré en AES-256-GCM."
   }
  },
  "steps": {
   "s1": "« Approve and file » → POST /review/{run_id}/bugs/{bug_id} avec le titre et le texte modifiés",
   "s2": "Session, rôle de relecteur, origine de la requête et organisation vérifiés",
   "s3": "Titre et texte hachés en SHA-256 · approbation signée en Ed25519",
   "s4": "Approbation stockée dans approvals · décision ajoutée à audit_events",
   "s5": "Seule la carte du bug mise à jour revient ; HTMX la remplace dans la page",
   "s6": "Tout est décidé → l'exécution passe à la publication, prise par un seul UPDATE SQL conditionnel",
   "s7": "Signature vérifiée avec la clé publique ; un contenu modifié serait refusé",
   "s8": "Ticket créé dans GitHub, Jira ou Linear",
   "s9": "URL du ticket enregistrée dans bug_reports",
   "s10": "La page ouverte cherche les nouveautés toutes les 5 secondes et affiche le lien"
  },
  "edges": {
   "ci>api": "REST · clé d'API",
   "worker>pg": "SQL · bail, heartbeat",
   "runnermcp>runner": "docker run · job Azure"
  }
 },
 "proofline-data": {
  "groups": {
   "d-org": "Organisation",
   "d-run": "Projets & exécutions",
   "d-res": "Résultats & décisions"
  },
  "nodes": {
   "user": {
    "about": "Une personne connectée via le fournisseur d'identité. Une adhésion la relie à chaque organisation avec un rôle : propriétaire, admin, relecteur ou lecteur."
   },
   "key": {
    "about": "Permet à la CI de lancer et lire des exécutions. Affichée une fois, stockée hachée, révocable."
   },
   "org": {
    "about": "Un client. Les lignes des clients portent son identifiant, et la sécurité au niveau des lignes de PostgreSQL le revérifie derrière le filtre de l'application.",
    "points": [
     "Une requête démarre sans accès à aucune organisation",
     "Une requête SQL qui oublie son filtre ne renvoie aucune ligne"
    ]
   },
   "audit": {
    "about": "Qui a fait quoi et quand : connexions, membres, clés, exécutions et chaque décision. Exporté en CSV ou JSON."
   },
   "project": {
    "about": "Une application à tester : URL, user stories, document OpenAPI, accès de test et planification."
   },
   "run": {
    "about": "Une exécution du pipeline. Elle garde une copie figée de la configuration du projet : les modifications suivantes ne la changent pas."
   },
   "file": {
    "about": "Un module de test généré. Les user stories inchangées gardent les fichiers de l'exécution précédente."
   },
   "failure": {
    "about": "Un test échoué, avec ses relances, ses requêtes enregistrées et un verdict : bug du produit, test cassé, instable ou environnement."
   },
   "approval": {
    "about": "Une décision signée sur l'empreinte SHA-256 du contenu exact."
   },
   "bug": {
    "about": "Un rapport rédigé, lié à une user story et à un critère d'acceptation, avec ses preuves et, une fois déposé, l'URL du ticket."
   }
  },
  "steps": {},
  "edges": {}
 },
 "palmorrery": {
  "groups": {
   "g-client": "Visiteur",
   "g-app": "Navigateur du visiteur · apps/web",
   "g-pkg": "Paquets · sans DOM",
   "g-more": "Aussi dans le navigateur",
   "g-data": "Stockage du navigateur",
   "g-ext": "Extérieur"
  },
  "nodes": {
   "cam": {
    "about": "Facultative : l'application fonctionne aussi à la souris, au toucher et au clavier. La vidéo n'est jamais envoyée.",
    "talksTo": [
     "Worker de suivi"
    ]
   },
   "input": {
    "about": "Chaque geste a un équivalent sans caméra : glisser, zoomer, cliquer sur un élément, ou utiliser le clavier.",
    "talksTo": [
     "Scène 3D"
    ]
   },
   "worker": {
    "about": "Trouve 21 points par main dans chaque image, hors du fil principal de la page : la scène 3D ne se fige jamais.",
    "points": [
     "Environ 33 ms par image avec une vraie webcam",
     "Une seule image traitée à la fois : les images en retard sont abandonnées, pas mises en file"
    ],
    "talksTo": [
     "gesture-engine, par postMessage"
    ]
   },
   "control": {
    "about": "Transforme un geste stable en action : éclater, assembler, tourner, inspecter, extraire, zoomer, changer de modèle ou voyager dans le temps.",
    "talksTo": [
     "Scène 3D"
    ]
   },
   "stage": {
    "about": "Dessine le système solaire, la Voie lactée, l'intérieur de la Terre et le Soleil en particules que l'on peut séparer.",
    "points": [
     "Environ 47 000 particules pour le système solaire, 112 000 pour la Voie lactée",
     "60 images/s pendant le suivi d'une main (MacBook Air M1)"
    ]
   },
   "class": {
    "about": "La vue de l'enseignant va directement aux navigateurs des élèves : des messages d'environ 200 octets, 15 fois par seconde.",
    "points": [
     "Jusqu'à 60 spectateurs par classe",
     "L'enseignant peut donner la main à un élève, et la reprendre"
    ],
    "talksTo": [
     "Navigateurs des élèves",
     "Serveur PeerJS"
    ]
   },
   "engine": {
    "about": "Transforme les 21 points en caractéristiques indépendantes de la taille, de la position et de la rotation de la main, puis applique des règles, un maintien de 120 ms et un filtre One Euro.",
    "points": [
     "93,6 % de 3 662 images évaluées correctes, sur 4 sessions enregistrées par une seule personne",
     "Les sessions enregistrées sont rejouées en CI"
    ]
   },
   "orbital": {
    "about": "Positions des planètes et de la Lune pour toute date de 1800 à 2050, et recherche des éclipses.",
    "points": [
     "Pire erreur sur une planète : environ 0,17° sur 80 positions de référence de la NASA",
     "Les 54 éclipses de 2017 à 2028, comme dans le catalogue de la NASA"
    ]
   },
   "protocol": {
    "about": "Les schémas des messages de la classe, les codes de salle et le limiteur de débit. Chaque message est validé à l'arrivée.",
    "points": [
     "8 types de messages, 4 096 octets au maximum chacun"
    ]
   },
   "trainer": {
    "about": "Apprend le signe d'un visiteur en 20 secondes environ. Deux modèles s'entraînent côte à côte et le meilleur est gardé.",
    "points": [
     "Entraînés sur les premiers 80 % de chaque enregistrement, testés sur les derniers 20 %",
     "Seuls les points de la main sont gardés, jamais une image"
    ]
   },
   "sw": {
    "about": "Rend l'application installable et utilisable hors ligne après la première visite."
   },
   "recite": {
    "about": "Récitation du Coran facultative, avec sous-titres. Rien n'est demandé tant qu'elle n'est pas activée.",
    "talksTo": [
     "Services de versets et d'audio"
    ]
   },
   "idb": {
    "about": "Les gestes appris par un visiteur, avec leurs échantillons et le modèle entraîné. Ils restent dans ce navigateur."
   },
   "ls": {
    "about": "Les langues choisies, et l'angle de caméra de chaque modèle 3D."
   },
   "cache": {
    "about": "Les fichiers de l'application, gardés pour l'usage hors ligne."
   },
   "students": {
    "about": "Ils rejoignent la classe par un code, un lien ou un QR code, et suivent la vue de l'enseignant.",
    "talksTo": [
     "Classe (WebRTC)",
     "Serveur PeerJS"
    ]
   },
   "peer": {
    "about": "Met seulement les navigateurs en relation. La leçon elle-même n'y passe pas."
   },
   "quran": {
    "about": "Texte des versets et traductions (alquran.cloud) et audio (cdn.islamic.network), en HTTPS."
   },
   "pages": {
    "about": "Sert l'application statique, gratuitement. Le build exact qui a réussi la CI est celui qui est déployé."
   }
  },
  "steps": {
   "s1": "« Apprendre un geste… » → action « Modèle précédent » → Enregistrer · compte à rebours de 1,5 s, puis 3 s d'enregistrement",
   "s2": "MediaPipe trouve 21 points par image ; seuls les points sont gardés, jamais l'image",
   "s3": "3 secondes de plus d'autres mouvements, pour que l'app apprenne quoi ignorer",
   "s4": "Chaque main enregistrée devient 78 nombres",
   "s5": "k-NN et un réseau de neurones s'entraînent sur les premiers 80 % et sont testés sur les derniers 20 %",
   "s6": "Le modèle le plus précis est choisi · le visiteur essaie le signe en direct",
   "s7": "Enregistrer → geste, échantillons et modèle écrits dans IndexedDB",
   "s8": "Visite suivante : l'enregistrement est relu et sa structure vérifiée",
   "s9": "Signe tenu 0,4 s → action déclenchée",
   "s10": "Le modèle 3D précédent revient"
  },
  "edges": {
   "input>stage": "événements DOM",
   "worker>engine": "21 points",
   "engine>control": "gestes",
   "engine>trainer": "78 caractéristiques",
   "trainer>idb": "écrire · lire",
   "stage>ls": "préférences"
  }
 },
 "palmorrery-data": {
  "groups": {
   "d-train": "Gestes appris · IndexedDB",
   "d-scene": "Modèles 3D · dans le code",
   "d-class": "Classe · messages seulement"
  },
  "nodes": {
   "saved": {
    "about": "Tout ce qu'un visiteur a appris à l'application. Sa structure est vérifiée à chaque relecture."
   },
   "gesture": {
    "about": "Un signe de la main avec son nom et l'une des 8 actions."
   },
   "sample": {
    "about": "Une main enregistrée : son étiquette, gauche ou droite, et 21 points en 3D. Jamais une image."
   },
   "model": {
    "about": "Le meilleur des deux modèles entraînés."
   },
   "scene": {
    "about": "Système solaire, Voie lactée, intérieur de la Terre ou Soleil."
   },
   "part": {
    "about": "Un élément que l'on peut extraire et découvrir : une planète, un bras spiral ou une couche de la Terre."
   },
   "room": {
    "about": "Une leçon en direct, avec un seul élève aux commandes à la fois. Rien n'est stocké sur un serveur."
   },
   "viewer": {
    "about": "Un élève qui suit la vue de l'enseignant. Il peut pointer, lever la main et recevoir le contrôle."
   },
   "message": {
    "about": "Du JSON, 4 096 octets au maximum, validé avec Zod à l'arrivée."
   }
  },
  "steps": {},
  "edges": {}
 },
 "roleminer": {
  "groups": {
   "g-client": "Clients",
   "g-api": "API · C# / .NET 10",
   "g-miner": "Traitement · Python",
   "g-data": "Données",
   "g-ext": "Externe"
  },
  "nodes": {
   "swagger": {
    "about": "Documentation interactive, servie par l'API. C'est la seule interface : RoleMiner n'a pas d'écrans propres."
   },
   "http": {
    "about": "Tout programme qui appelle l'API REST, comme le script de bout en bout qui contrôle l'ensemble dans la CI."
   },
   "cli": {
    "about": "Lance les traitements : générer une entreprise, en extraire les rôles ou importer un realm Keycloak."
   },
   "api": {
    "about": "Sert les utilisateurs, permissions, rôles proposés, règles, violations et rapports. Ses migrations créent et gèrent le schéma de la base.",
    "points": [
     "13 endpoints, health check compris",
     "Erreurs au format standard ProblemDetails",
     "Pas encore d'authentification : démo locale uniquement"
    ]
   },
   "sod": {
    "about": "Décide si un ensemble de permissions enfreint une règle et valide les nouvelles règles. Il ne touche jamais la base : il est donc testé seul.",
    "points": [
     "Les règles valent dans les deux sens",
     "Les mêmes règles contrôlent les rôles proposés"
    ]
   },
   "miner": {
    "about": "Lit qui détient quelle permission, regroupe les utilisateurs similaires et enregistre les rôles proposés avec leurs scores.",
    "points": [
     "Distance de Jaccard, clustering agglomératif",
     "Essaie de 4 à 15 rôles et garde le meilleur score de silhouette"
    ],
    "talksTo": [
     "SQL Server",
     "Fichiers CSV et JSON"
    ]
   },
   "db": {
    "about": "La seule chose que partagent les deux programmes. La vue SodViolations calcule les conflits à partir des droits actuels : elle est toujours à jour.",
    "points": [
     "8 tables et 1 vue",
     "Contraintes sur la gravité et le niveau de risque"
    ]
   },
   "kc": {
    "about": "Utilisateurs et rôles exportés d'un serveur d'identité. Testé sur un petit échantillon seulement ; les rôles hérités des groupes ne sont pas lus."
   }
  },
  "steps": {
   "s1": "POST /api/access-requests/check pour ERP.payment.approve",
   "s2": "L'utilisateur et la permission existent (sinon : 404 ProblemDetails)",
   "s3": "Permissions déjà détenues (7) et règles SoD (5) chargées",
   "s4": "La permission demandée est-elle un côté d'une règle, et l'utilisateur détient-il l'autre ?",
   "s5": "2 conflits : l'utilisateur détient déjà ERP.vendor.create et ERP.payment.create",
   "s6": "200 · allowed: false, avec le nom des deux règles. Rien n'est écrit"
  },
  "edges": {
   "cli>miner": "commandes",
   "kc>miner": "fichier JSON"
  }
 },
 "roleminer-data": {
  "groups": {
   "d-sod": "Séparation des tâches",
   "d-access": "Accès actuels",
   "d-mining": "Role mining"
  },
  "nodes": {
   "violation": {
    "about": "Chaque utilisateur qui détient les deux côtés d'une règle. Une vue, pas une table : elle reflète toujours les droits actuels."
   },
   "rule": {
    "about": "Deux permissions qu'une même personne ne devrait pas cumuler, avec une gravité. Les deux côtés doivent différer, et la même paire est refusée dans les deux ordres."
   },
   "user": {
    "about": "Une personne et son poste. Pour les données générées, le vrai rôle est aussi stocké, et ne sert qu'à noter le mining."
   },
   "permission": {
    "about": "Un droit dans une application, par exemple ERP.payment.approve. Les utilisateurs les détiennent via UserPermissions, avec la date d'attribution."
   },
   "run": {
    "about": "Une exécution du mining : ses réglages, le nombre de rôles, la couverture et les scores."
   },
   "role": {
    "about": "Un rôle proposé, avec ses membres et ses permissions. Support est la part des membres qui détiennent chaque permission.",
    "points": [
     "Une personne doit encore l'approuver"
    ]
   }
  },
  "edges": {}
 }
};

export default overlays;
