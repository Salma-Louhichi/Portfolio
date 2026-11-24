import type { GraphOverlays } from "./types";

/** DE text of the diagrams (generated; English lives in the graph files) */
const overlays: GraphOverlays = {
 "talentyz": {
  "groups": {
   "g-client": "Client-Schicht",
   "g-gateway": "Gateway-Schicht",
   "g-services": "Fachliche Services · NestJS",
   "g-data": "Event-Bus & Datenschicht",
   "g-external": "Extern"
  },
  "nodes": {
   "web": {
    "about": "Rollenbasierte Oberfläche auf Englisch, Französisch und Arabisch, mit drei Themes und einer unteren Tab-Leiste auf dem Handy. Die Seitenleiste passt sich an 3 Personas an: Admin, Team und Spieler.",
    "talksTo": [
     "API-Gateway (REST)",
     "Echtzeit-Gateway (SSE)"
    ]
   },
   "rt": {
    "about": "Hält einen Server-Sent-Events-Stream pro angemeldeter Person und schickt Live-Benachrichtigungen wie „XP verdient“ ohne Neuladen.",
    "talksTo": [
     "Redis (pub/sub)",
     "Web-App (SSE)"
    ]
   },
   "api": {
    "about": "Der einzige REST-Einstieg. Prüft das HS256-Zugangstoken, hängt Benutzer- und Organisationskontext an und leitet /api/<bereich> an den richtigen Service weiter.",
    "talksTo": [
     "Alle 9 fachlichen Services (REST)"
    ]
   },
   "notification": {
    "about": "Posteingang in der App, E-Mails und Einstellungen pro Typ. Benachrichtigungen werden als i18n-Schlüssel mit Parametern gespeichert, damit jeder sie in seiner Sprache liest.",
    "talksTo": [
     "Kafka",
     "MongoDB",
     "Redis"
    ]
   },
   "user": {
    "about": "Profile, XP-Ledger, Level und Erfolge. Macht aus einer bestätigten Einreichung XP.",
    "points": [
     "Eindeutiger Index auf (userId, sourceType, sourceId): Ein wiederholtes Event zahlt nie doppelt aus",
     "Veröffentlicht xp.awarded, xp.level_up und achievement.unlocked"
    ],
    "talksTo": [
     "Kafka",
     "MongoDB"
    ]
   },
   "validation": {
    "about": "Einreichungen und Prüfkette: manuelle Prüfung, automatischer Check, QR-Check-in, Zeiterfassung oder KI-Prüfung. Jede Prüfung geht an eine benannte oder die am wenigsten ausgelastete Person.",
    "points": [
     "Veröffentlicht submission.submitted, validation.requested und submission.validated"
    ],
    "talksTo": [
     "Kafka",
     "MongoDB",
     "intelligence-service (KI-Vorbewertung)"
    ]
   },
   "quest": {
    "about": "Quests und ihre typisierten Schritte (über 20 Schritttypen), Zuweisungen, Programme, Kompetenzen und Level.",
    "points": [
     "Die Schwierigkeit setzt den XP-Multiplikator von 0,75× bis 1,5×, mit Obergrenze pro Quest",
     "Fügt Kompetenznachweise hinzu, wenn Arbeit bestätigt wird"
    ],
    "talksTo": [
     "Kafka",
     "MongoDB"
    ]
   },
   "auth": {
    "about": "Registrierung, Login, Access- und Refresh-Tokens, E-Mail-Bestätigung und Passwort-Reset, dazu ein erzwungener Passwortwechsel beim ersten Login von Partner-Inhabern.",
    "talksTo": [
     "MongoDB",
     "Kafka"
    ]
   },
   "file": {
    "about": "Nachweis-Uploads bis 50 MB, ausgeliefert über signierte URLs.",
    "talksTo": [
     "MinIO"
    ]
   },
   "config": {
    "about": "Einstellungen pro Workspace.",
    "talksTo": [
     "MongoDB"
    ]
   },
   "workspace": {
    "about": "Organisationen, Mitgliedschaften mit mehreren Rollen, Abteilungen, Teams, Einladungen mit Domainprüfung, Audit-Log und geplante Synchronisation mit der Partnerdatenbank von JeelQuest.",
    "talksTo": [
     "MongoDB (Talentyz)",
     "JeelQuest-Datenbank",
     "Kafka"
    ]
   },
   "intelligence": {
    "about": "Auswertungen, Prognosen, Talententscheidungen, der KI-Assistent Altair und die Übersetzung nutzererstellter Inhalte.",
    "points": [
     "Altair nutzt deterministische Heuristiken, wenn kein API-Schlüssel gesetzt ist"
    ],
    "talksTo": [
     "Kafka (Aktivitäts-Events)",
     "Claude API",
     "LibreTranslate"
    ]
   },
   "redis": {
    "about": "Cache und Verteilung der Live-Benachrichtigungen an das Echtzeit-Gateway.",
    "talksTo": [
     "notification-service",
     "Echtzeit-Gateway"
    ]
   },
   "minio": {
    "about": "S3-kompatibler Objektspeicher für Nachweisdateien.",
    "talksTo": [
     "file-service"
    ]
   },
   "kafka": {
    "about": "Fachlicher Event-Bus. Seiteneffekte – XP gutschreiben, benachrichtigen, Auswertungen aktualisieren – reagieren auf Events statt auf direkte Aufrufe, sodass ein langsamer Consumer nie eine Prüfung blockiert.",
    "points": [
     "25 Event-Namen, typisiert in einem gemeinsamen Paket"
    ],
    "talksTo": [
     "Alle Services"
    ]
   },
   "mongo": {
    "about": "Führendes System. Jedes Dokument trägt eine organizationId, und ein gemeinsamer Mandanten-Guard begrenzt jede Abfrage auf eine Organisation.",
    "talksTo": [
     "Services"
    ]
   },
   "jq": {
    "about": "Die bestehende Partnerdatenbank von JeelQuest – maßgeblich für Partner, planmäßig synchronisiert.",
    "talksTo": [
     "workspace-service"
    ]
   },
   "claude": {
    "about": "Sprachmodell hinter Altair: Quest-Erstellung, Vorbewertungen, Umformulieren von Feedback, Coaching und Berichte.",
    "talksTo": [
     "intelligence-service"
    ]
   },
   "libre": {
    "about": "Selbst gehostete Übersetzung nutzererstellter Inhalte zwischen Englisch, Französisch und Arabisch, ohne Kosten pro Zeichen.",
    "talksTo": [
     "intelligence-service"
    ]
   }
  },
  "steps": {
   "s1": "Prüfer klickt „Prüfung absenden“ → POST /api/validations/…/review (Token + x-locale)",
   "s2": "HS256-Token geprüft, Benutzer + Organisation angehängt, an validation-service weitergeleitet",
   "s3": "Zugewiesener Prüfer bestätigt · 3/3 Schrittentscheidungen gespeichert · Einreichung genehmigt",
   "s4": "submission.validated veröffentlicht",
   "s5": "+45 XP einmalig gebucht (eindeutige userId, sourceType, sourceId) · Level neu berechnet → xp.awarded",
   "s6": "Kompetenznachweis hinzugefügt",
   "s7": "Aktivitäts-Event verarbeitet · Auswertungen aktualisiert",
   "s8": "xp.awarded verarbeitet · Benachrichtigung als i18n-Schlüssel + Parameter gespeichert",
   "s9": "Auf dem Kanal des Benutzers veröffentlicht",
   "s10": "An den offenen SSE-Stream des Talents verteilt",
   "s11": "Pop-up „+45 XP verdient“ und Glocken-Badge, ohne Neuladen"
  },
  "edges": {
   "web>api": "REST · HTTPS",
   "rt>web": "SSE",
   "api>g-services": "REST /api/*",
   "validation>kafka": "submission.validated",
   "notification>redis": "pub/sub",
   "redis>rt": "pub/sub",
   "file>minio": "S3 API",
   "workspace>jq": "Partner-Sync",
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
    "about": "Ein Mandant: eine Partnerorganisation mit eigenem Branding, eigenen Domains und Rollen."
   },
   "membership": {
    "about": "Verbindet einen Benutzer mit einer Organisation, mit mehreren Rollen und einer Abteilung – eine Person kann mehreren Organisationen angehören."
   },
   "dept": {
    "about": "Eine Organisation hat viele Abteilungen."
   },
   "team": {
    "about": "Eine Abteilung hat viele Teams, jedes mit einer Leitung."
   },
   "u": {
    "about": "Eine Person. Sie kann Mitglied mehrerer Organisationen sein."
   },
   "profile": {
    "about": "Einer pro Benutzer: Level, XP und Fortschrittsdaten."
   },
   "xp": {
    "about": "Ledger der XP-Gutschriften.",
    "points": [
     "Eindeutiger Index auf (userId, sourceType, sourceId): idempotent",
     "Index auf (organizationId, sourceType) für Auswertungen",
     "Level speichern minXp als laufende Summe"
    ]
   },
   "quest": {
    "about": "Eine Mission mit typisierten Schritten, einer Schwierigkeit, die den XP-Multiplikator setzt, und einer geordneten Prüfkette."
   },
   "step": {
    "about": "Eine typisierte Teil-Quest: Langtext, Link, Datei-Upload, Bewertung, Multiple Choice…"
   },
   "comp": {
    "about": "Eine Kompetenz. Quests sind mit vielen Kompetenzen verknüpft, und bestätigte Arbeit fügt Nachweise hinzu."
   },
   "assign": {
    "about": "Eine Quest, die einem Benutzer zugewiesen ist.",
    "points": [
     "zugewiesen → in Arbeit → eingereicht → in Prüfung → genehmigt / abgelehnt → abgeschlossen"
    ]
   },
   "program": {
    "about": "Ein Lernprogramm aus Quests, durchgeführt in Kohorten."
   },
   "cohort": {
    "about": "Eine Gruppe von Personen, die gemeinsam ein Programm durchlaufen."
   },
   "enroll": {
    "about": "Eine in einem Programm eingeschriebene Person."
   },
   "sub": {
    "about": "Antworten auf die Schritte, Dateien und die Altair-Vorbewertung von 100."
   },
   "valid": {
    "about": "Eine Prüfung: Methode, prüfende Person und eine Entscheidung pro Schritt."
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
   "g-client": "Client-Schicht · React + Vite",
   "g-gateway": "Gateway · ein Nginx pro App",
   "g-api": "Express-API · TypeScript · :7010 — modularer Monolith",
   "g-data": "Datenschicht",
   "g-external": "Extern"
  },
  "nodes": {
   "student": {
    "about": "Studierenden-App (Dashboard, Quests, Aufgaben, Rangliste, Events, Kaufhistorie) mit dem Bereich für Clubleitungen unter /admin.",
    "talksTo": [
     "API über Nginx (/api)"
    ]
   },
   "univ": {
    "about": "Universitätsverwaltung: Clubs, Studierende, Event-Prüfung, Zahlungsprüfung und Event-Feedback.",
    "talksTo": [
     "API über Nginx (/api)"
    ]
   },
   "admin": {
    "about": "Super-Admin-Dashboard: Partner, Admins, Verwaltung von Quest-XP und Leveln.",
    "talksTo": [
     "API über Nginx (/api)"
    ]
   },
   "ng-student": {
    "about": "Liefert die gebaute Single-Page-App aus und leitet /api/ an backend:7010 weiter – das Frontend ruft nur eine relative /api-URL auf derselben Origin auf.",
    "talksTo": [
     "Express API"
    ]
   },
   "ng-univ": {
    "about": "Liefert die gebaute Single-Page-App aus und leitet /api/ an backend:7010 weiter – das Frontend ruft nur eine relative /api-URL auf derselben Origin auf.",
    "talksTo": [
     "Express API"
    ]
   },
   "ng-admin": {
    "about": "Liefert die gebaute Single-Page-App aus und leitet /api/ an backend:7010 weiter – das Frontend ruft nur eine relative /api-URL auf derselben Origin auf.",
    "talksTo": [
     "Express API"
    ]
   },
   "quests": {
    "about": "Quests, Aufgaben und Fortschritt der Studierenden. Jede Aufgabe legt fest, wie sie geprüft wird, und das Enum Task.type steuert die Logik: 10 PATCH-Endpunkte, einer pro Prüfweg.",
    "points": [
     "Einfaches Abschließen, Feedback, Foto- / Datei- / Video-Upload, QR-Scan, Bestätigung durch Club oder Universität, Voraussetzungs-Quest, Auswahlantwort, Teambildung",
     "questAccessGuard antwortet mit 403 QUEST_LOCKED, bis ein nicht erstatteter Kauf existiert"
    ],
    "talksTo": [
     "MongoDB"
    ]
   },
   "xp": {
    "about": "Eine erledigte Aufgabe bringt XP. AdjustXpForUser geht die Level-Tabelle durch, berechnet aktuelles Level, nächstes Level und fehlende XP neu und lässt XP nie unter null fallen.",
    "points": [
     "101 Level (0–100) beim Start angelegt, mit gestufter XP-Kurve",
     "Ranglisten pro Zeitraum gespeichert: wöchentlich, monatlich, jährlich"
    ],
    "talksTo": [
     "MongoDB"
    ]
   },
   "events": {
    "about": "Von der Universität bestätigte Events und Event-Teams mit Rollen (Business Lead, Pitch Owner, Finance Lead…). Team-Quests teilen XP unter den Mitgliedern, mit optionalem Einzelbonus.",
    "talksTo": [
     "MongoDB"
    ]
   },
   "coupons": {
    "about": "Prozent-Gutscheine, geprüft auf Ablauf, maximale Nutzung, Mindestbetrag und Quest-Berechtigung. Clubleitungen bearbeiten Erstattungen; eine Erstattung entzieht den Zugang, ohne die Historie zu löschen.",
    "talksTo": [
     "payments",
     "MongoDB"
    ]
   },
   "auth": {
    "about": "JWT aus dem Bearer-Header oder einem Cookie, bcrypt-Hashing, OTP-Codes für E-Mail-Bestätigung und Passwort-Reset. 4 Rollen, durchgesetzt mit authorize(...).",
    "points": [
     "Login: 5 Versuche pro 15 Min. · Registrierung: 3 pro Stunde"
    ],
    "talksTo": [
     "MongoDB",
     "Brevo SMTP"
    ]
   },
   "uploads": {
    "about": "Foto-, Datei- und Video-Nachweise sowie Überweisungsbelege, auf die lokale Festplatte geschrieben.",
    "talksTo": [
     "Lokale Festplatte"
    ]
   },
   "stats": {
    "about": "Aggregations-Endpunkte hinter den Dashboards von Clubs und Universitäten, nach Zeitraum gefiltert (gesamt, heute, diese Woche, dieser Monat) und auf den eigenen Club begrenzt.",
    "talksTo": [
     "MongoDB"
    ]
   },
   "cron": {
    "about": "Job im Prozess, der täglich um 01:00 läuft und die Teams beendeter Events auflöst.",
    "talksTo": [
     "MongoDB"
    ]
   },
   "payments": {
    "about": "Preisberechnung beim Checkout (Gutscheinrabatt, 19 % MwSt., Summe auf 3 Nachkommastellen in TND gerundet), von der Universität geprüfte Überweisungsbelege und PDF-Rechnungen.",
    "points": [
     "Eine einzige Funktion unlockQuestForPayment für die manuelle Überweisung und einen simulierten Anbieter, bereit für Flouci",
     "5 Status: ausstehend, bezahlt, fehlgeschlagen, Erstattung ausstehend, erstattet"
    ],
    "talksTo": [
     "coupons",
     "MongoDB",
     "ExchangeRate-API"
    ]
   },
   "disk": {
    "about": "Hochgeladene Nachweise und Belege.",
    "talksTo": [
     "uploads"
    ]
   },
   "mongo": {
    "about": "Eine Datenbank für den ganzen Fachbereich – jede Rolle sieht konsistente Daten, ohne Synchronisation zwischen Services. DB_ENV schaltet zwischen lokalem MongoDB und Atlas um.",
    "talksTo": [
     "Express API"
    ]
   },
   "brevo": {
    "about": "Willkommens-, Bestätigungs-, Passwort-Reset- und OTP-E-Mails.",
    "talksTo": [
     "auth"
    ]
   },
   "fx": {
    "about": "Wechselkurse, um Preise in TND, USD oder EUR zu zeigen, mit TND als Basis und einem 1-Stunden-Cache im Speicher.",
    "talksTo": [
     "payments"
    ]
   }
  },
  "steps": {
   "s1": "Checkout → POST /api/payments/initiate {questId, currency: TND, couponCode: ENACTUS20}",
   "s2": "/api an backend:7010 weitergeleitet",
   "s3": "protect: JWT geprüft, Benutzer geladen · authorize(\"student\") bestanden",
   "s4": "Quest ist kostenpflichtig und noch nicht gekauft (UserQuestPurchase.exists)",
   "s5": "ENACTUS20: aktiv, nicht abgelaufen, unter maxUses, Quest berechtigt → −20 %",
   "s6": "29,750 − 20 % + 19 % MwSt. = 28,322 TND · Zahlung angelegt (ausstehend)",
   "s7": "Überweisungsbeleg hochgeladen → POST /api/payments/:id/receipt",
   "s8": "Beleg gespeichert · gelistet in GET /api/payments/pending-review",
   "s9": "Universitätsverwaltung genehmigt → POST /api/payments/:id/approve",
   "s10": "unlockQuestForPayment: Zahlung abgeschlossen · UserQuestPurchase + UserQuest + UserTasks angelegt · Coupon.usedCount +1",
   "s11": "questAccessGuard: Kauf gefunden → Zugang gewährt",
   "s12": "Quest freigeschaltet · PDF-Rechnung unter GET /api/payments/:id/invoice"
  },
  "edges": {
   "student>ng-student": "HTTPS",
   "univ>ng-univ": "HTTPS",
   "admin>ng-admin": "HTTPS",
   "ng-univ>g-api": "REST /api → :7010",
   "auth>brevo": "SMTP",
   "payments>fx": "Kurse",
   "uploads>disk": "Multer",
   "g-api>mongo": "Mongoose",
   "cron>mongo": "täglich 01:00"
  }
 },
 "igamez-data": {
  "groups": {
   "d-campus": "Universitäten & Clubs",
   "d-quests": "Quests",
   "d-pay": "Zahlungen",
   "d-users": "Benutzer & Fortschritt"
  },
  "nodes": {
   "uni": {
    "about": "Eine Universität. Sie bestätigt die Events ihrer Clubs und prüft Zahlungen."
   },
   "club": {
    "about": "Ein Studierendenclub, der zu einer Universität gehört und Quests veröffentlicht."
   },
   "event": {
    "about": "Gehört zu einem Club und einer Universität.",
    "points": [
     "validationStatus: ausstehend, genehmigt oder abgelehnt"
    ]
   },
   "member": {
    "about": "Clubmitgliedschaft.",
    "points": [
     "Rolle: Vizepräsident, Schatzmeister, Event-Koordination…",
     "Status: ausstehend, aktiv oder inaktiv"
    ]
   },
   "team": {
    "about": "Ein Event-Team mit Mitgliederrollen. Ein täglicher Job löst Teams beendeter Events auf. Team-Quests verfolgen ihren Fortschritt in TeamQuestProgress."
   },
   "quest": {
    "about": "Eine von einem Club veröffentlichte Quest. Sie ist mit einer Kategorie und einer QuestXp-Regel verknüpft und kostenlos oder kostenpflichtig."
   },
   "task": {
    "about": "Ein Schritt einer Quest; sein Typ bestimmt, wie er geprüft wird."
   },
   "payment": {
    "about": "Ein Kaufversuch mit vollständiger Preisaufschlüsselung.",
    "points": [
     "ausstehend, bezahlt, fehlgeschlagen, Erstattung ausstehend, erstattet"
    ]
   },
   "refund": {
    "about": "Eine Erstattungsanfrage, bearbeitet von der Clubleitung."
   },
   "purchase": {
    "about": "Nachweis des Zugangs zu einer kostenpflichtigen Quest.",
    "points": [
     "Eindeutiger Index auf (Benutzer, Quest): Doppelkäufe blockiert die Datenbank",
     "Mit einer einzigen indizierten exists()-Abfrage pro Quest-Anfrage geprüft"
    ]
   },
   "coupon": {
    "about": "Prozentrabatt.",
    "points": [
     "Eindeutiger Code in Großbuchstaben",
     "Zusammengesetzter Index {isActive, expiresAt}"
    ]
   },
   "level": {
    "about": "XP-Schwellen, beim Start angelegt, falls keine existieren."
   },
   "user": {
    "about": "Student, Clubleitung, Universität oder Admin, mit aktuellem und nächstem Level."
   },
   "uq": {
    "about": "Der Fortschritt eines Studierenden in einer Quest."
   },
   "ut": {
    "about": "Die Antwort eines Studierenden auf eine Aufgabe: ausstehend oder erledigt, mit hochgeladener Datei und Feedback."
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
   "g-gateway": "Gateway · einziger Einstieg für den Browser",
   "g-services": "Services · gleiches Python-Paket, 2 Startbefehle",
   "g-data": "Daten",
   "g-ext": "Extern"
  },
  "nodes": {
   "web": {
    "about": "Projekte importieren, den Agenten live folgen, Fixes prüfen, Berichte lesen und die Plattform verwalten. Eine öffentliche Startseite, eine geteilte Anmeldeseite und ein helles / dunkles Theme.",
    "points": [
     "Englisch, Französisch und Arabisch (gespiegeltes Rechts-nach-links-Layout), je über 300 Schlüssel, typisiert, sodass ein fehlender Schlüssel den Build scheitern lässt",
     "Lädt den Schrittverlauf neu und verbindet den WebSocket mit Backoff (1 bis 10 s) wieder"
    ],
    "talksTo": [
     "API (REST + WebSocket)"
    ]
   },
   "api": {
    "about": "Authentifizierung (JWT), Projekte, Analysen, Berichte, Auslieferung und WebSocket-Relay. Routen werden automatisch aus der routes.py jedes Moduls geladen – ein neues Modul lässt sich einbinden, ohne den Kern anzufassen.",
    "points": [
     "33 REST-Endpunkte + 1 WebSocket",
     "Fehler als {detail, code} mit maschinenlesbaren Codes",
     "Startet in Produktion nicht mit einem zu kurzen oder Standard-JWT-Secret"
    ],
    "talksTo": [
     "PostgreSQL",
     "Redis",
     "GitHub"
    ]
   },
   "sandbox": {
    "about": "Der einzige Ort, an dem Projektcode läuft. Ein Container pro Analyse: Dateien werden als tar-Archiv hineinkopiert, und das Netzwerk wird getrennt, bevor Projektcode läuft. pytest, Bandit und Semgrep laufen darin.",
    "points": [
     "2 GB RAM, 120 s pro Befehl, 256 PIDs",
     "Nicht-Root-Benutzer, cap_drop=ALL, no-new-privileges, schreibgeschütztes Root-Dateisystem"
    ],
    "talksTo": [
     "Nur der Worker (Docker-API)"
    ]
   },
   "worker": {
    "about": "Führt den Orchestrator und die Angreifer-/Verteidiger-Schleifen aus: eine selbst geschriebene Tool-Calling-Schleife (172 Zeilen, ohne LangChain), 3 Versuche und 30 Tool-Aufrufe pro Warnung, jede Antwort per Pydantic-Schema geprüft.",
    "points": [
     "Nur der Angreifer darf Tests schreiben; nur der Verteidiger darf einen Diff anwenden, und nie unter tests/",
     "Der einzige Service, der docker.sock einbindet"
    ],
    "talksTo": [
     "Redis",
     "PostgreSQL",
     "Sandbox",
     "OpenRouter"
    ]
   },
   "pg": {
    "about": "Benutzer, Projekte, Analysen, Warnungen, Beweistests, Fixes und die Spur jedes Agentenschritts.",
    "talksTo": [
     "API",
     "Worker"
    ]
   },
   "redis": {
    "about": "Die RQ-Warteschlange „analyses“ für lange Jobs und der Pub/Sub-Kanal analyse:{id}, der jeden Schritt vom Worker zur API trägt.",
    "talksTo": [
     "API",
     "Worker"
    ]
   },
   "github": {
    "about": "Quell-Repositories (git clone --depth 1, Hooks deaktiviert), OAuth-Login mit dem Scope public_repo und Pull Requests mit den akzeptierten Fixes. Tokens werden Fernet-verschlüsselt gespeichert.",
    "talksTo": [
     "API"
    ]
   },
   "openrouter": {
    "about": "Das LLM hinter beiden Agenten, über eine OpenAI-kompatible API mit Function Calling.",
    "points": [
     "Secrets, E-Mails, Telefonnummern und Schlüssel werden vor jedem Aufruf maskiert",
     "60 s Timeout, 3 Wiederholungen (1 s, 4 s, 16 s), 400.000-Token-Budget pro Analyse"
    ],
    "talksTo": [
     "Worker"
    ]
   }
  },
  "steps": {
   "s1": "„Analyser“ → POST /api/analyses mit dem Bearer-JWT",
   "s2": "Analyse gespeichert · Job lancer_analyse in die Warteschlange „analyses“ gestellt",
   "s3": "Worker übernimmt den Job",
   "s4": "Neuer Container · Dateien als tar kopiert · Netzwerk getrennt · Bandit + Semgrep laufen",
   "s5": "Warnungen normalisiert, zusammengeführt, auf 4 CWE-Familien gefiltert, priorisiert und gespeichert",
   "s6": "Angreifer (Secrets maskiert) schreibt mit ecrire_test einen pytest-Beweis",
   "s7": "Beweistest besteht → Warnung bestätigt (Demo: SQL-Injection in 15 Schritten, 17 s, 0,08 $ bewiesen)",
   "s8": "Verteidiger schlägt mit appliquer_diff einen minimalen Diff vor (Änderungen unter tests/ werden abgelehnt)",
   "s9": "valider_correctif: Beweis muss jetzt fehlschlagen · bestehende Tests müssen bestehen · Scanner dürfen die Warnung nicht mehr melden",
   "s10": "Jeder Schritt wird sofort auf analyse:{id} veröffentlicht",
   "s11": "API hat den Kanal abonniert und leitet die Schritte weiter",
   "s12": "WebSocket → Live-Konsole und Weg der Warnung: Détectée → Attaquant → Défenseur → Corrigée"
  },
  "edges": {
   "web>api": "REST /api/* · JWT",
   "api>web": "WebSocket · Live-Schritte",
   "api>github": "HTTPS",
   "api>redis": "einreihen · abonnieren",
   "api>pg": "SQL",
   "worker>sandbox": "Docker-API · tar, exec",
   "worker>openrouter": "Function Calling",
   "worker>redis": "Job · veröffentlichen",
   "worker>pg": "SQL"
  }
 },
 "patchproof-data": {
  "groups": {
   "d-m1": "Konten & Projekte",
   "d-ana": "Analysen",
   "d-fail": "Schwachstellen & Fixes"
  },
  "nodes": {
   "user": {
    "about": "developpeur < responsable_securite < administrateur. Das erste Konto wird Administrator.",
    "points": [
     "bcrypt-Passwort, 12-Stunden-JWT",
     "GitHub-Token Fernet-verschlüsselt gespeichert"
    ]
   },
   "projet": {
    "about": "Ein importiertes Projekt: Quelle (GitHub oder ZIP), erkanntes Framework, Testbefehl, Zeilenzahl und Commit-SHA."
   },
   "params": {
    "about": "Agenten-Limits und -Modelle, aus der .env initialisiert und von Admins änderbar."
   },
   "etape": {
    "about": "Spur jedes LLM- und Tool-Aufrufs (Ergebnisse auf 4.000 Zeichen gekürzt), live per WebSocket gestreamt."
   },
   "analyse": {
    "about": "Ein Durchlauf: verbrauchte Tokens, geschätzte Kosten und eine Kopie der Limits beim Start. Wird mit dem Projekt kaskadierend gelöscht."
   },
   "faille": {
    "about": "Eine Warnung: CWE, Familie, Schweregrad, Erreichbarkeit über eine Web-Route, Priorität, Ausschluss und Zustand."
   },
   "preuve": {
    "about": "Der Beweistest, der die Schwachstelle reproduziert (0 oder 1 pro Warnung)."
   },
   "correctif": {
    "about": "Ein Versuch des Verteidigers mit Diff, Prüfergebnis als JSON und einer Entscheidung: en_attente, accepte oder rejete."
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
   "g-edge": "Gateway & Plattform · Spring Cloud",
   "g-services": "Fachliche Services · Spring Boot + FastAPI",
   "g-data": "Daten · ein Speicher pro Service",
   "g-ext": "Extern"
  },
  "nodes": {
   "device": {
    "about": "PIR-Bewegungssensoren (oder ein Python-Simulator) melden Zeit, Raum, Dauer und Intensität — nie Bilder. Jedes Gerät meldet sich mit einem eigenen 256-Bit-Schlüssel an.",
    "points": [
     "Firmware in Arduino C++, noch nicht auf echter Hardware getestet"
    ],
    "talksTo": [
     "Gateway (REST + Geräteschlüssel)"
    ]
   },
   "web": {
    "about": "51 Standalone-Komponenten und 45 Routen, mit einem lazy geladenen Bereich pro Rolle (Patient, Betreuung, Ärztin, Admin) hinter einem rollenbewussten Routen-Guard.",
    "points": [
     "Ein HTTP-Interceptor hängt das JWT an und erneuert es im Hintergrund",
     "Benachrichtigungsglocke wird alle 30 s abgefragt"
    ],
    "talksTo": [
     "Gateway (REST /api)",
     "Keycloak (Token-Endpunkt)",
     "Cloudinary (Bild-Upload)"
    ]
   },
   "keycloak": {
    "about": "Identitätsanbieter: Realm alzcare mit den Rollen PATIENT, CAREGIVER, DOCTOR und ADMIN und 3 Clients. Stellt RS256-JWTs aus.",
    "points": [
     "Client-Credentials-Tokens für Aufrufe zwischen Services"
    ],
    "talksTo": [
     "Eigenes PostgreSQL",
     "Gateway (JWKS)",
     "identity-service (Admin-API)"
    ]
   },
   "gateway": {
    "about": "Prüft jedes JWT gegen das JWK-Set von Keycloak, wendet die Rollenregeln jedes API-Pfads an, routet die Anfrage und fügt eine X-Correlation-ID hinzu. Protokolliert die Dauer jeder Anfrage.",
    "points": [
     "Lässt nur den Sensorpfad (POST /api/events) ohne JWT durch"
    ],
    "talksTo": [
     "Alle Services",
     "Keycloak"
    ]
   },
   "eureka": {
    "about": "Service-Registry: Jeder Service meldet sich hier an, und Feign-Aufrufe werden darüber aufgelöst."
   },
   "config": {
    "about": "Liefert das YAML jedes Services aus config-repo, mit den Profilen default und docker. Geschützt durch HTTP Basic."
   },
   "identity": {
    "about": "Profile von Patienten, Ärztinnen und Betreuenden, Selbstständigkeitsbewertungen, Benutzerverwaltung für Admins und Anlage von Patienten.",
    "points": [
     "Legt Keycloak-Benutzer über die Admin-API an und löscht sie wieder, wenn der care-team-Schritt scheitert",
     "141 Tests, inkl. PostgreSQL mit Testcontainers"
    ],
    "talksTo": [
     "PostgreSQL",
     "Keycloak admin API",
     "care-team-service"
    ]
   },
   "careteam": {
    "about": "Zuweisungen von Ärztinnen und Betreuenden, Einladungen, tägliche Checklisten, Schichtübergaben, Statistiken und externe Integrationen. Ein JWT-Resource-Server mit Besitzprüfungen.",
    "points": [
     "Ein DOCTOR kann Patienten nur sich selbst zuweisen; ein ADMIN jedem",
     "Höchstens eine AKTIVE Ärztin pro Patient",
     "5 Sicherheits-Regressionstests"
    ],
    "talksTo": [
     "MySQL",
     "RxNav, IQAir, NewsAPI"
    ]
   },
   "event": {
    "about": "Authentifiziert Geräte, speichert Bewegungen und erkennt riskante Muster: Umherwandern (2 h oder mehr in 2 oder mehr Räumen), nächtliche Aktivität und Bewegung an der Haustür in der Nacht.",
    "points": [
     "Geräteschlüssel nur als SHA-256-Hash gespeichert, in konstanter Zeit verglichen",
     "Eine laufende Episode verlängert die offene Warnung, statt ein Duplikat anzulegen",
     "Warnungen nach dem Commit gesendet, 24 h lang jede Minute wiederholt",
     "26 Tests, 11 davon zu den Erkennungsregeln"
    ],
    "talksTo": [
     "PostgreSQL",
     "care-team-service (Client Credentials)",
     "RabbitMQ"
    ]
   },
   "notification": {
    "about": "Benachrichtigungen, Vorlagen und geplante Kampagnen (Intervall oder Cron, nach Rolle, per IN_APP, EMAIL, SMS oder PUSH). Regeln werden beim Start neu registriert, fehlgeschlagene Sendungen 3-mal wiederholt.",
    "points": [
     "E-Mail, SMS und Push sind noch simulierte Versender, die nur protokollieren",
     "34 Tests, inkl. MongoDB und RabbitMQ mit Testcontainers"
    ],
    "talksTo": [
     "MongoDB",
     "RabbitMQ",
     "identity-service (Feign)"
    ]
   },
   "ml": {
    "about": "Schätzt die Wahrscheinlichkeit, dass die nächste Selbstständigkeitsbewertung um 2 oder mehr Punkte sinkt, mit den 3 wichtigsten Faktoren. Eine logistische Regression, deren Faktorbeiträge direkt lesbar sind.",
    "points": [
     "Trainiert auf 6.000 simulierten Patienten: ROC-AUC 0,787 gegenüber 0,774 für Gradient Boosting",
     "Nur DOCTOR / ADMIN, und eine Ärztin sieht nur ihre eigenen Patienten",
     "Model Card und Hinweis „nicht klinisch validiert“ in jeder Antwort",
     "37 Tests; das Docker-Image trainiert das Modell beim Build neu"
    ],
    "talksTo": [
     "identity-service",
     "care-team-service"
    ]
   },
   "pgid": {
    "about": "4 Tabellen mit nativen Enum-Typen, migriert mit Flyway. overall_score hat einen CHECK-Constraint (1–10)."
   },
   "mysql": {
    "about": "5 care-team-Tabellen: Zuweisungen, Checklisten, Übergaben und Pflegeprofile."
   },
   "pgev": {
    "about": "Geräte, Bewegungen und erkannte Muster, mit einem Index auf (patient_id, occurred_at) und einem Teilindex auf noch nicht gemeldete Muster."
   },
   "rabbit": {
    "about": "Exchange alert.notifications → notification.queue (Nachrichten-TTL 30 s), mit Dead-Letter-Exchange und -Queue für fehlgeschlagene Nachrichten.",
    "talksTo": [
     "event-ingestion (Publisher)",
     "notification-service (Consumer)"
    ]
   },
   "mongo": {
    "about": "3 Collections: notifications, notification_templates und scheduled_notification_rules."
   },
   "cloudinary": {
    "about": "Bild-Uploads aus der Web-App."
   },
   "apis": {
    "about": "Medikamentensuche (RxNav), Luftqualität (IQAir) und Nachrichten aus der Alzheimer-Forschung (NewsAPI), aufgerufen von care-team-service."
   }
  },
  "steps": {
   "s1": "ESP32 → POST /api/events mit X-Device-Id + X-Device-Key (Haustür, 03:10)",
   "s2": "Sensorpfad ohne JWT durchgelassen · über Eureka an event-ingestion geleitet",
   "s3": "Schlüssel gehasht (SHA-256) und in konstanter Zeit verglichen · Patient + Raum aus der Kopplung übernommen",
   "s4": "Bewegung gespeichert",
   "s5": "PatternDetector: Nachtregel (22:00–06:00, Africa/Tunis) → NIGHT_EXIT_ATTEMPT · Sensor erhält 202",
   "s6": "Nach dem Commit: Client-Credentials-Token · aktive Ärztin + Betreuende des Patienten",
   "s7": "Ein AlertCreated pro Empfänger auf alert.notifications veröffentlicht",
   "s8": "Verarbeitet und in MongoDB gespeichert",
   "s9": "Glocke der Ärztin (alle 30 s): „Möglicher nächtlicher Ausgang: Bewegung an der Haustür…“ → Bestätigen"
  },
  "edges": {
   "device>gateway": "REST + Geräteschlüssel",
   "web>gateway": "REST + JWT",
   "web>keycloak": "OIDC-Login",
   "web>cloudinary": "Bild-Upload",
   "gateway>keycloak": "JWKS",
   "gateway>g-services": "REST · Rollenregeln",
   "g-services>eureka": "anmelden",
   "g-services>config": "Konfig laden",
   "identity>keycloak": "Admin-REST",
   "notification>identity": "Feign via Eureka",
   "careteam>apis": "HTTPS",
   "ml>careteam": "Token weitergereicht",
   "identity>pgid": "JPA",
   "careteam>mysql": "JPA",
   "event>pgev": "JPA",
   "event>rabbit": "AMQP-Veröffentlichung",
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
    "about": "Services verknüpfen nie Daten über Datenbanken hinweg: Sie verweisen nur über Keycloak-Benutzer-IDs aufeinander."
   },
   "patient": {
    "about": "Über eine eindeutige, indizierte Keycloak-user_id identifiziert. Geschlecht und Sprache sind native PostgreSQL-Enums."
   },
   "autonomy": {
    "about": "Hygiene, Medikation, Mobilität und Ernährung, jeweils INDEPENDENT, ASSISTED oder DEPENDENT, zu einem Gesamtwert zusammengefasst.",
    "points": [
     "Ein CHECK-Constraint hält overall_score zwischen 1 und 10",
     "Vollständige Historie pro Patient (ON DELETE CASCADE)"
    ]
   },
   "doctor": {
    "about": "Das Profil einer Ärztin, über die Keycloak-user_id identifiziert."
   },
   "caregiver": {
    "about": "Das Profil einer Betreuungsperson, über die Keycloak-user_id identifiziert."
   },
   "docassign": {
    "about": "Verbindet eine Ärztin mit einem Patienten, mit höchstens einer AKTIVEN Zuweisung pro Patient."
   },
   "cgassign": {
    "about": "Verbindet eine Betreuungsperson mit einem Patienten.",
    "points": [
     "Rolle: PRIMARY, FAMILY oder EMERGENCY",
     "Status: PENDING, ACTIVE oder REVOKED",
     "Einladungstoken, Berechtigungen und Verfügbarkeit"
    ]
   },
   "checklist": {
    "about": "Eine tägliche Pflegeaufgabe mit Kategorie (MEDICATION, INCIDENT, COGNITIVE_TEST, GENERAL) und Priorität, optional einer Betreuungsperson zugewiesen."
   },
   "handover": {
    "about": "Notizen zwischen Betreuenden über einen Patienten, von der nächsten Person bestätigt."
   },
   "careprofile": {
    "about": "Name, Geburtsdatum, Adresse und Diagnosestadium, von identity-service angelegt oder aktualisiert."
   },
   "notif": {
    "about": "Eine Benachrichtigung für eine Person, auf einem Kanal."
   },
   "rule": {
    "about": "Eine wiederkehrende Kampagne (Intervall oder Cron) für eine Rolle; sie erzeugt viele Benachrichtigungen."
   },
   "template": {
    "about": "Wiederverwendbare Titel und Nachrichten mit Platzhaltern."
   },
   "camera": {
    "about": "Ein gekoppelter Sensor: Patient, Raum, eindeutige MAC-Adresse, SHA-256-Hash seines Schlüssels und ein Status (ACTIVE, PAUSED, OFFLINE)."
   },
   "activity": {
    "about": "Eine Bewegung: Zeit, Raum, Dauer und Intensität — nie ein Bild. Indiziert auf (patient_id, occurred_at)."
   },
   "pattern": {
    "about": "Ein riskantes Verhalten pro Patient: Typ, Schweregrad, Räume und Anzahl der Bewegungen.",
    "points": [
     "Umherwandern, nächtliche Aktivität oder nächtlicher Ausgangsversuch",
     "Ein Teilindex auf noch nicht gemeldete Muster speist den Wiederholungsjob"
    ]
   }
  },
  "steps": {},
  "edges": {
   "kcuser>d-id": "user_id",
   "kcuser>d-ct": "Benutzer-IDs",
   "kcuser>d-ns": "recipientId",
   "patient>autonomy": "1–N",
   "rule>notif": "1–N",
   "camera>activity": "1–N"
  }
 },
 "mon-constat-digital": {
  "groups": {
   "g-clients": "Clients",
   "g-api": "Express-API · Node.js 22 · :3000 — modularer Monolith",
   "g-data": "Daten",
   "g-ext": "Externe Dienste"
  },
  "nodes": {
   "pwa": {
    "about": "Eine eigenständige Webseite für alle: QR-Code des Unfallberichts scannen oder das signierte PDF ablegen, und die Signatur wird im Browser geprüft, ohne Serveraufruf.",
    "talksTo": [
     "Nichts: Der öffentliche Schlüssel (JWK) ist eingebettet"
    ]
   },
   "local": {
    "about": "Schadensfälle bleiben auf dem Handy (und im Browser über sqlite3.wasm), Schreibvorgänge werden ohne Netz in eine Warteschlange gestellt.",
    "points": [
     "Jeder wartende Schreibvorgang trägt einen Idempotenzschlüssel"
    ],
    "talksTo": [
     "Flutter-App"
    ]
   },
   "app": {
    "about": "Eine App für Fahrer, Versicherungsagenten und Admins, auf Android, iOS und im Web. Sie spiegelt die 5 Module der API unter lib/modules/, und die Admin-Konsole wechselt ab 1000 px Breite in ein Layout mit Seitenleiste.",
    "points": [
     "Französisch, Englisch und Arabisch (rechts nach links), je 1.173 Schlüssel",
     "Dunkelmodus über ein Farbpaletten-Token-System"
    ],
    "talksTo": [
     "API (REST + Socket.io)",
     "Lokaler Speicher",
     "OpenStreetMap-Kacheln"
    ]
   },
   "osm": {
    "about": "Kartenkacheln für den Unfallort, von der App über HTTPS geladen.",
    "talksTo": [
     "Flutter-App"
    ]
   },
   "router": {
    "about": "Bindet die 5 Module ein und prüft jede Anfrage: requireAuth validiert das JWT, requireRole die Rolle, und companyScope(req) beschränkt einen Agenten auf die Fälle seiner Versicherung.",
    "points": [
     "102 REST-Routen, mit OpenAPI unter /api/docs dokumentiert",
     "Ein Test prüft, dass jede dokumentierte Route existiert",
     "requireVerifiedIdentity, bevor ein Fahrer unterschreiben kann"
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
    "about": "Am selben HTTP-Server angebunden. Nach einer Änderung teilt er den betroffenen Clients mit, welchen Fall sie neu laden sollen, damit Fahrer und Agent denselben Status sehen.",
    "talksTo": [
     "Flutter-App (WebSocket)"
    ]
   },
   "users": {
    "about": "Konten, Sitzungen, Anmeldeverlauf mit Warnung bei neuen Geräten, OTP-Codes, biometrische Anmeldung über Geräteschlüssel und KI-Identitätsprüfung.",
    "points": [
     "Unklare Identitätsprüfungen gehen in eine Prüfwarteschlange für Admins"
    ],
    "talksTo": [
     "Gesichts- / OCR-Engine",
     "PostgreSQL",
     "Benachrichtigungen"
    ]
   },
   "vehicles": {
    "about": "Fahrzeuge und ihre Versicherungsverträge mit der companyId des Versicherers, dazu Erinnerungen per E-Mail oder WhatsApp.",
    "talksTo": [
     "PostgreSQL",
     "Benachrichtigungen"
    ]
   },
   "accidents": {
    "about": "Die Unfallmeldung: Ort, Zeit, Fahrzeuge, Fotos und die beiden Fahrer.",
    "talksTo": [
     "PostgreSQL"
    ]
   },
   "constats": {
    "about": "Der digitale Unfallbericht. Fahrer A lädt Fahrer B per QR-Code ein, beide kreuzen die 17 offiziellen Umstände an und unterschreiben, dann wird der Bericht versiegelt: ein ES256-JWS im QR-Code und ein ECDSA-P-256-Signaturblock im PDF.",
    "points": [
     "Jede Änderung am PDF oder Token bricht die Signatur (jws.test.js, constats.test.js)"
    ],
    "talksTo": [
     "PostgreSQL",
     "Prüf-PWA (offline, über den öffentlichen Schlüssel)"
    ]
   },
   "claims": {
    "about": "Der Schadensfall nach dem Bericht: 9 Status in einer gemeinsamen Zustandsmaschine (dieselben Übergänge in Dart und JavaScript), Dokumente, Gutachtertermine, Nachrichten und Benachrichtigungen.",
    "points": [
     "canMove() lehnt jeden nicht erlaubten Übergang ab",
     "Offline-Wiederholungen werden über ProcessedRequest dedupliziert"
    ],
    "talksTo": [
     "PostgreSQL",
     "Socket.io",
     "KI-Einschätzungen",
     "Benachrichtigungen"
    ]
   },
   "face": {
    "about": "Läuft in der API, also verlässt kein Foto den Server. face-api vergleicht das Dokumentfoto mit drei Lebendigkeitsfotos, Tesseract liest das Dokument: MRZ-Prüfziffern und arabische Namen, verglichen über ihre Konsonanten.",
    "points": [
     "Ausdrückliche, datierte Einwilligung; Gesichtsfotos nach der Entscheidung gelöscht; kein Gesichtsmerkmal gespeichert",
     "Höchstens 30 Analysen pro Konto und Stunde (tunesisches Gesetz 2004-63)"
    ],
    "talksTo": [
     "users-Modul"
    ]
   },
   "notify": {
    "about": "E-Mails, OTP-Codes, Identitätsentscheidungen, Fall-Updates und Fahrzeugerinnerungen, auf Französisch, Englisch oder Arabisch.",
    "talksTo": [
     "SMTP",
     "OpenWA-WhatsApp-Gateway"
    ]
   },
   "ai": {
    "about": "Für jeden Fall: Ablehnungsrisiko mit den wichtigsten Faktoren, eine Entschädigungsspanne in TND und die verbleibende Bearbeitungszeit, aus einem kleinen selbst trainierten Modell (logistische und Ridge-Regression) in model.json. LLMs schreiben nur Zusammenfassungen und Antwortvorschläge.",
    "points": [
     "Trainiert auf synthetischen Fällen plus abgeschlossenen Fällen (npm run ml:train)",
     "Fällt auf Regeln zurück, wenn kein LLM konfiguriert ist oder eines ausfällt: Die App läuft ohne einen einzigen API-Schlüssel"
    ],
    "talksTo": [
     "claims-Modul",
     "LLM-Anbieter"
    ]
   },
   "pg": {
    "about": "21 Modelle über 20 Migrationen, von den 5 Modulen geteilt. Läuft in Docker; Migrationen und Demo-Konten werden beim Start angewendet.",
    "talksTo": [
     "Alle 5 Module (Prisma)"
    ]
   },
   "smtp": {
    "about": "Versendet E-Mails und OTP-Codes.",
    "talksTo": [
     "Benachrichtigungen"
    ]
   },
   "wa": {
    "about": "Optionales WhatsApp-Gateway, gestartet unter einem eigenen Docker-Compose-Profil.",
    "talksTo": [
     "Benachrichtigungen"
    ]
   },
   "llm": {
    "about": "Claude (API oder CLI) oder jede OpenAI-kompatible API (OpenAI, Perplexity), gewählt über AI_PROVIDER. Nur für Text genutzt: Fallzusammenfassungen, Antwortvorschläge und der Assistent des Agenten.",
    "talksTo": [
     "KI-Einschätzungen"
    ]
   }
  },
  "steps": {
   "s1": "Agentin tippt bei SIN-2026-0418 auf „Dokument anfordern“ → REST-Aufruf mit JWT und Idempotenzschlüssel",
   "s2": "requireAuth: Token gültig · Rolle Agent · companyScope: Der Fall gehört zur Versicherung der Agentin",
   "s3": "claims.workflow canMove(In Prüfung → Dokument angefordert) ✓",
   "s4": "Eine Prisma-Transaktion: Fallstatus · ClaimEvent · DocumentRequest · ClaimNotification · Schlüssel in ProcessedRequest gespeichert",
   "s5": "Sendet „Fall SIN-2026-0418 neu laden“",
   "s6": "Das Handy des Fahrers lädt die Zeitleiste neu und zeigt ein Badge",
   "s7": "Der Fahrer wird zusätzlich per E-Mail oder WhatsApp benachrichtigt, in seiner Sprache",
   "s8": "Antwort zurück in der App der Agentin → lokale drift-Kopie aktualisiert"
  },
  "edges": {
   "app>local": "drift",
   "app>osm": "HTTPS",
   "app>router": "REST + JWT",
   "socket>app": "Fall neu laden",
   "ai>llm": "HTTPS",
   "g-api>pg": "SQL (Prisma)"
  }
 },
 "mon-constat-digital-data": {
  "groups": {
   "d-acc": "Versicherer und Konten",
   "d-rep": "Unfallbericht",
   "d-sys": "Synchronisierung und KI-Nutzung",
   "d-claims": "Schadensfälle · mandantenfähig über companyId"
  },
  "nodes": {
   "company": {
    "about": "Eine Versicherungsgesellschaft. Agenten und Fälle tragen ihre companyId, so sieht jeder Agent nur die Fälle seiner Versicherung."
   },
   "agency": {
    "about": "Die Filialen der Gesellschaft."
   },
   "user": {
    "about": "Ein Konto mit einer Rolle. Agenten gehören zu einer Gesellschaft; ein Admin sieht alles."
   },
   "vehicle": {
    "about": "Das Fahrzeug eines Fahrers mit Versicherungsvertrag und Versicherer."
   },
   "session": {
    "about": "Sitzungen, Refresh-Tokens, Geräteschlüssel für die biometrische Anmeldung und der Anmeldeverlauf (LoginEvent)."
   },
   "identity": {
    "about": "Eine Identitätsprüfung: Dokumenttyp, KI-Übereinstimmung, bestandene Prüfungen, datierte Einwilligung und Entscheidung. Die Fotos werden nach der Entscheidung gelöscht."
   },
   "accident": {
    "about": "Der gemeldete Unfall."
   },
   "constat": {
    "about": "Der digitale Bericht: Status, beide Unterschriften und das kryptografische Siegel."
   },
   "processed": {
    "about": "Ordnet jedem Idempotenzschlüssel die gespeicherte Antwort zu, geschrieben in derselben Transaktion wie die Änderung: Eine wiederholte Offline-Anfrage erhält die ursprüngliche Antwort."
   },
   "aicall": {
    "about": "Zählt die LLM-Aufrufe pro Konto."
   },
   "claim": {
    "about": "Ein Schadensfall, der über die gemeinsame Zustandsmaschine 9 Status durchläuft. Seine companyId ordnet ihn genau einer Versicherung zu."
   },
   "notif": {
    "about": "Benachrichtigungen, als Badges angezeigt und per E-Mail oder WhatsApp versendet."
   },
   "ainote": {
    "about": "KI-Zusammenfassungen und Antwortvorschläge, pro Fall gespeichert."
   },
   "event": {
    "about": "Die Zeitleiste des Falls, ein Eintrag pro Änderung."
   },
   "doc": {
    "about": "Dem Fall angehängte Dateien."
   },
   "docreq": {
    "about": "Ein Dokument, das der Agent beim Fahrer angefordert hat."
   },
   "chat": {
    "about": "Die Nachrichten des Falls zwischen Fahrer und Agent."
   }
  },
  "steps": {},
  "edges": {}
 }
};

export default overlays;
