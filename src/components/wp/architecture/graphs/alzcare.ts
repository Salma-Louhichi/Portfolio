import type { ArchitectureGraph } from "../types";

/* Rows: clients (ESP32 sensor, Angular app) → edge (Keycloak, gateway, Eureka, Config)
   → services (ML under identity / care-team) → one store per service + RabbitMQ.
   External APIs on the right. */

export const alzcareArchitecture: ArchitectureGraph = {
  id: "alzcare",
  title: "AlzCare — system architecture",
  animated: true,
  groups: [
    { id: "g-client", label: "Client", kind: "client", x: 0, y: 0, w: 1000, h: 112 },
    { id: "g-edge", label: "Gateway & platform · Spring Cloud", kind: "gateway", x: 0, y: 152, w: 1000, h: 112 },
    { id: "g-services", label: "Domain services · Spring Boot + FastAPI", kind: "service", x: 0, y: 304, w: 1000, h: 200 },
    { id: "g-data", label: "Data · one store per service", kind: "data", x: 0, y: 544, w: 1000, h: 112 },
    { id: "g-ext", label: "External", kind: "external", x: 1040, y: 0, w: 200, h: 420 },
  ],
  nodes: [
    {
      id: "device", label: "ESP32 sensor", sub: "motion only", kind: "client", group: "g-client", x: 16, y: 40,
      details: {
        about: "PIR motion sensors (or a Python simulator) report time, room, duration and intensity — never images. Each device authenticates with its own 256-bit key.",
        points: ["Firmware written in Arduino C++, not yet tested on real hardware"],
        talksTo: ["Gateway (REST + device key)"],
      },
    },
    {
      id: "web", label: "Angular 18 app", sub: ":4200 · 4 role areas", kind: "client", group: "g-client", x: 316, y: 40,
      details: {
        about: "51 standalone components and 45 routes, with one lazy-loaded area per role (patient, caregiver, doctor, admin) behind a role-aware route guard.",
        points: ["An HTTP interceptor attaches the JWT and refreshes it silently", "Notification bell polled every 30 s"],
        tech: "Angular 18, TypeScript, Tailwind CSS, RxJS",
        talksTo: ["Gateway (REST /api)", "Keycloak (token endpoint)", "Cloudinary (image upload)"],
      },
    },
    {
      id: "keycloak", label: "Keycloak 22", sub: ":8090 · OAuth2", kind: "gateway", group: "g-edge", x: 216, y: 40,
      details: {
        about: "Identity provider: realm alzcare with roles PATIENT, CAREGIVER, DOCTOR and ADMIN and 3 clients. Issues RS256 JWTs.",
        points: ["Client-credentials tokens for service-to-service calls"],
        talksTo: ["Its own PostgreSQL", "Gateway (JWKS)", "identity-service (admin API)"],
      },
    },
    {
      id: "gateway", label: "API gateway", sub: ":8080 · entry point", kind: "gateway", group: "g-edge", x: 416, y: 40,
      details: {
        about: "Validates every JWT against Keycloak's JWK set, applies the role rules for each API path, routes the request and adds an X-Correlation-ID. Logs the duration of each request.",
        points: ["Lets only the sensor path (POST /api/events) through without a JWT"],
        tech: "Spring Cloud Gateway (WebFlux)",
        talksTo: ["All services", "Keycloak"],
      },
    },
    {
      id: "eureka", label: "Eureka", sub: ":8761 · discovery", kind: "gateway", group: "g-edge", x: 616, y: 40,
      details: { about: "Service registry: every service registers here, and Feign calls are resolved through it.", tech: "Netflix Eureka" },
    },
    {
      id: "config", label: "Config Server", sub: ":8888 · YAML", kind: "gateway", group: "g-edge", x: 816, y: 40,
      details: { about: "Serves each service's YAML from config-repo, with default and docker profiles. Protected by HTTP Basic.", tech: "Spring Cloud Config (native)" },
    },
    {
      id: "identity", label: "identity-service", sub: ":8001", kind: "service", group: "g-services", x: 16, y: 40,
      details: {
        about: "Patient, doctor and caregiver profiles, autonomy assessments, admin user management and patient provisioning.",
        points: ["Creates Keycloak users through the admin API, and deletes them again if the care-team step fails", "141 tests, incl. Testcontainers PostgreSQL"],
        tech: "Spring Boot, JPA, Flyway, MapStruct, Keycloak admin client",
        talksTo: ["PostgreSQL", "Keycloak admin API", "care-team-service"],
      },
    },
    {
      id: "careteam", label: "care-team-service", sub: ":8008", kind: "service", group: "g-services", x: 216, y: 40,
      details: {
        about: "Doctor and caregiver assignments, invitations, daily checklists, shift handovers, statistics and external integrations. A JWT resource server with ownership checks.",
        points: ["A DOCTOR can only assign patients to themselves; an ADMIN to anyone", "At most one ACTIVE doctor per patient", "5 security regression tests"],
        tech: "Spring Boot, JPA, OAuth2 resource server",
        talksTo: ["MySQL", "RxNav, IQAir, NewsAPI"],
      },
    },
    {
      id: "event", label: "event-ingestion", sub: ":8002 · IoT", kind: "service", group: "g-services", x: 416, y: 40,
      details: {
        about: "Authenticates devices, stores motion events and detects risky patterns: wandering (2 h or more across 2 or more rooms), night activity and front-door motion at night.",
        points: [
          "Device keys stored only as SHA-256 hashes, compared in constant time",
          "An ongoing episode extends the open alert instead of creating a duplicate",
          "Alerts sent after the commit, retried every minute for 24 h",
          "26 tests, 11 of them on the detection rules",
        ],
        tech: "Spring Boot, JPA, Flyway, Spring AMQP",
        talksTo: ["PostgreSQL", "care-team-service (client credentials)", "RabbitMQ"],
      },
    },
    {
      id: "notification", label: "notification-service", sub: ":8004", kind: "service", group: "g-services", x: 616, y: 40,
      details: {
        about: "Notifications, templates and scheduled campaigns (interval or cron, by role, on IN_APP, EMAIL, SMS or PUSH). Rules are re-registered at startup, and failed sends are retried 3 times.",
        points: ["Email, SMS and push are still mock senders that only log", "34 tests, incl. Testcontainers MongoDB and RabbitMQ"],
        tech: "Spring Boot, Spring Data MongoDB, Spring AMQP, OpenFeign",
        talksTo: ["MongoDB", "RabbitMQ", "identity-service (Feign)"],
      },
    },
    {
      id: "ml", label: "ml-prediction", sub: ":8094 · FastAPI", kind: "service", group: "g-services", x: 116, y: 120,
      details: {
        about: "Estimates the probability that a patient's next autonomy assessment drops by 2 or more points, with the 3 factors that weigh most. A logistic regression, so each factor's contribution can be read directly.",
        points: [
          "Trained on 6,000 synthetic patients: ROC-AUC 0.787 vs 0.774 for gradient boosting",
          "DOCTOR / ADMIN only, and a doctor only sees their own patients",
          "Model card and a “not clinically validated” disclaimer on every answer",
          "37 tests; the Docker image retrains the model at build time",
        ],
        tech: "Python, FastAPI, scikit-learn",
        talksTo: ["identity-service", "care-team-service"],
      },
    },
    { id: "pgid", label: "PostgreSQL 15", sub: "identity · Flyway", kind: "data", group: "g-data", x: 16, y: 40, details: { about: "4 tables with native enum types, migrated by Flyway. overall_score has a CHECK constraint (1–10)." } },
    { id: "mysql", label: "MySQL 8", sub: "care-team", kind: "data", group: "g-data", x: 216, y: 40, details: { about: "5 care-team tables: assignments, checklists, handovers and care profiles." } },
    { id: "pgev", label: "PostgreSQL 15", sub: "events · Flyway", kind: "data", group: "g-data", x: 416, y: 40, details: { about: "Devices, motion events and detected patterns, with an index on (patient_id, occurred_at) and a partial index on patterns not yet notified." } },
    {
      id: "rabbit", label: "RabbitMQ 3.12", sub: "alerts + DLQ", kind: "bus", group: "g-data", x: 616, y: 40,
      details: { about: "Exchange alert.notifications → notification.queue (30 s message TTL), with a dead-letter exchange and queue for failed messages.", talksTo: ["event-ingestion (publisher)", "notification-service (consumer)"] },
    },
    { id: "mongo", label: "MongoDB 6", sub: "notifications", kind: "data", group: "g-data", x: 816, y: 40, details: { about: "3 collections: notifications, notification_templates and scheduled_notification_rules." } },
    { id: "cloudinary", label: "Cloudinary", sub: "image hosting", kind: "external", group: "g-ext", x: 16, y: 40, details: { about: "Image uploads from the web app." } },
    { id: "apis", label: "Public APIs", sub: "3 APIs", kind: "external", group: "g-ext", x: 16, y: 344, details: { about: "Drug search (RxNav), air quality (IQAir) and Alzheimer's research news (NewsAPI), called by care-team-service." } },
  ],
  edges: [
    { from: "device", to: "gateway", label: "REST + device key", fromSide: "b", toSide: "t", cy: 124 },
    { from: "web", to: "gateway", label: "REST + JWT", fromSide: "b85", toSide: "t15" },
    { from: "web", to: "keycloak", label: "OIDC login", fromSide: "b32", toSide: "t85" },
    { from: "web", to: "cloudinary", label: "image upload", fromSide: "r", toSide: "l" },
    { from: "gateway", to: "keycloak", label: "JWKS", fromSide: "l", toSide: "r" },
    { from: "gateway", to: "g-services", label: "REST · role rules", fromSide: "b", toSide: "t" },
    { from: "g-services", to: "eureka", label: "register", fromSide: "t68", toSide: "b" },
    { from: "g-services", to: "config", label: "fetch config", fromSide: "t85", toSide: "b" },
    { from: "identity", to: "keycloak", label: "admin REST", fromSide: "t", toSide: "b15", cy: 290 },
    { from: "notification", to: "identity", label: "Feign via Eureka", fromSide: "t32", toSide: "t85", cy: 318 },
    { from: "careteam", to: "apis", label: "HTTPS", fromSide: "t68", toSide: "l", cy: 334 },
    { from: "event", to: "careteam", fromSide: "l", toSide: "r" },
    { from: "ml", to: "identity", fromSide: "t15", toSide: "b85" },
    { from: "ml", to: "careteam", label: "token forwarded", fromSide: "t85", toSide: "b15" },
    { from: "identity", to: "pgid", label: "JPA", fromSide: "b", toSide: "t" },
    { from: "careteam", to: "mysql", label: "JPA", fromSide: "b", toSide: "t" },
    { from: "event", to: "pgev", label: "JPA", fromSide: "b", toSide: "t" },
    { from: "event", to: "rabbit", label: "AMQP publish", fromSide: "b85", toSide: "t15", cy: 524 },
    { from: "rabbit", to: "notification", label: "AMQP", fromSide: "t", toSide: "b" },
    { from: "notification", to: "mongo", fromSide: "b85", toSide: "t15", cy: 524 },
  ],
  sim: {
    title: "A sensor detects motion at the front door at 03:10",
    button: "Replay an alert",
    done: "Done: one alert the doctor can trust — never duplicated, never lost",
    steps: [
      { id: "s1", node: "device", edges: ["device>gateway"], log: "ESP32 → POST /api/events with X-Device-Id + X-Device-Key (front door, 03:10)" },
      { id: "s2", node: "gateway", after: ["s1"], edges: ["gateway>g-services"], log: "Sensor path let through without a JWT · routed to event-ingestion via Eureka" },
      { id: "s3", node: "event", after: ["s2"], log: "Key hashed (SHA-256) and compared in constant time · patient + room taken from the pairing record" },
      { id: "s4", node: "pgev", after: ["s3"], edges: ["event>pgev"], log: "Event saved" },
      { id: "s5", node: "event", after: ["s4"], log: "PatternDetector: night rule (22:00–06:00, Africa/Tunis) → NIGHT_EXIT_ATTEMPT · sensor gets 202", ms: [900, 1200] },
      { id: "s6", node: "careteam", after: ["s5"], edges: ["event>careteam"], log: "After commit: client-credentials token · patient's active doctor + caregivers" },
      { id: "s7", node: "rabbit", after: ["s6"], edges: ["event>rabbit"], log: "One AlertCreated per recipient published on alert.notifications" },
      { id: "s8", node: "notification", after: ["s7"], edges: ["rabbit>notification", "notification>mongo"], log: "Consumed and stored in MongoDB" },
      { id: "s9", node: "web", after: ["s8"], edges: ["web>gateway"], log: "Doctor's bell (30 s poll): “Possible night exit: movement at the front door…” → Acknowledge" },
    ],
  },
};

export const alzcareDataModel: ArchitectureGraph = {
  id: "alzcare-data",
  title: "AlzCare — data model",
  groups: [
    { id: "d-kc", label: "Keycloak", kind: "gateway", x: 400, y: 0, w: 280, h: 112 },
    { id: "d-id", label: "identity · PostgreSQL", kind: "data", x: 0, y: 152, w: 400, h: 290 },
    { id: "d-ct", label: "care-team · MySQL", kind: "data", x: 440, y: 152, w: 400, h: 380 },
    { id: "d-ns", label: "notification · MongoDB", kind: "data", x: 880, y: 152, w: 200, h: 290 },
    { id: "d-ev", label: "event-ingestion · PostgreSQL", kind: "data", x: 0, y: 482, w: 400, h: 200 },
  ],
  nodes: [
    { id: "kcuser", label: "Keycloak user", sub: "user id (UUID)", kind: "entity", group: "d-kc", x: 56, y: 40, details: { about: "Services never join across databases: they reference each other only by Keycloak user ID strings." } },
    { id: "patient", label: "PatientProfile", sub: "unique user_id", kind: "entity", group: "d-id", x: 16, y: 40, details: { about: "Keyed by a unique, indexed Keycloak user_id. Gender and language are native PostgreSQL enums." } },
    { id: "autonomy", label: "AutonomyAssessment", sub: "score 1–10", kind: "entity", group: "d-id", x: 204, w: 190, y: 40, details: { about: "Hygiene, medication, mobility and feeding, each INDEPENDENT, ASSISTED or DEPENDENT, mapped to an overall score.", points: ["CHECK constraint keeps overall_score between 1 and 10", "Full history kept per patient (ON DELETE CASCADE)"] } },
    { id: "doctor", label: "DoctorProfile", sub: "unique user_id", kind: "entity", group: "d-id", x: 16, y: 130, details: { about: "A doctor's profile, keyed by Keycloak user_id." } },
    { id: "caregiver", label: "CaregiverProfile", sub: "unique user_id", kind: "entity", group: "d-id", x: 16, y: 220, details: { about: "A caregiver's profile, keyed by Keycloak user_id." } },
    { id: "docassign", label: "DoctorAssignment", sub: "≤ 1 active / patient", kind: "entity", group: "d-ct", x: 16, y: 40, details: { about: "Links a doctor to a patient, with at most one ACTIVE assignment per patient." } },
    { id: "cgassign", label: "CaregiverAssignment", sub: "role · status", kind: "entity", group: "d-ct", x: 16, w: 190, y: 130, details: { about: "Links a caregiver to a patient.", points: ["Role: PRIMARY, FAMILY or EMERGENCY", "Status: PENDING, ACTIVE or REVOKED", "Invite token, permissions and availability"] } },
    { id: "checklist", label: "ChecklistItem", sub: "per patient and day", kind: "entity", group: "d-ct", x: 16, y: 220, details: { about: "A daily care task with a category (MEDICATION, INCIDENT, COGNITIVE_TEST, GENERAL) and a priority, optionally assigned to a caregiver." } },
    { id: "handover", label: "CaregiverHandover", sub: "acknowledged notes", kind: "entity", group: "d-ct", x: 16, y: 310, details: { about: "Notes between caregivers about a patient, acknowledged by the next caregiver." } },
    { id: "careprofile", label: "PatientCareProfile", sub: "1 per patient", kind: "entity", group: "d-ct", x: 216, y: 40, details: { about: "Name, date of birth, address and diagnosis stage, upserted by identity-service." } },
    { id: "notif", label: "Notification", sub: "1 recipient", kind: "entity", group: "d-ns", x: 16, y: 40, details: { about: "One notification for one recipient, on one channel." } },
    { id: "rule", label: "ScheduledRule", sub: "indexed: next run", kind: "entity", group: "d-ns", x: 16, y: 130, details: { about: "A recurring campaign (interval or cron) targeting a role; it produces many notifications." } },
    { id: "template", label: "NotificationTemplate", sub: "reusable messages", kind: "entity", group: "d-ns", x: 10, w: 180, y: 220, details: { about: "Reusable titles and messages with placeholders." } },
    { id: "camera", label: "CameraDevice", sub: "unique MAC", kind: "entity", group: "d-ev", x: 16, y: 40, details: { about: "A paired sensor: patient, room, unique MAC address, SHA-256 hash of its key and a status (ACTIVE, PAUSED, OFFLINE)." } },
    { id: "activity", label: "ActivityEvent", sub: "motion only", kind: "entity", group: "d-ev", x: 216, y: 40, details: { about: "One motion event: time, room, duration and intensity — never an image. Indexed on (patient_id, occurred_at)." } },
    { id: "pattern", label: "DetectedPattern", sub: "OPEN / ACKNOWLEDGED", kind: "entity", group: "d-ev", x: 216, y: 120, details: { about: "A risky behaviour per patient: type, severity, rooms and event count.", points: ["Wandering, night activity or night exit attempt", "A partial index on patterns not yet notified feeds the retry job"] } },
  ],
  edges: [
    { from: "kcuser", to: "d-id", label: "user_id", fromSide: "l", toSide: "t85" },
    { from: "kcuser", to: "d-ct", label: "user ids", fromSide: "b", toSide: "t15" },
    { from: "kcuser", to: "d-ns", label: "recipientId", fromSide: "r", toSide: "t" },
    { from: "patient", to: "autonomy", label: "1–N" },
    { from: "rule", to: "notif", label: "1–N", fromSide: "t", toSide: "b" },
    { from: "camera", to: "activity", label: "1–N" },
    { from: "activity", to: "pattern", fromSide: "b", toSide: "t" },
  ],
};
