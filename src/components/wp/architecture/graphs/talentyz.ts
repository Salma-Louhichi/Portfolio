import type { ArchitectureGraph } from "../types";

/* Layout: layers top to bottom, 168 px boxes on a 200 px grid. The second row of
   services is offset by half a step so the lines from the first row pass between them. */

export const talentyzArchitecture: ArchitectureGraph = {
  id: "talentyz",
  title: "Talentyz — system architecture",
  animated: true,
  groups: [
    { id: "g-client", label: "Client layer", kind: "client", x: 0, y: 0, w: 1000, h: 112 },
    { id: "g-gateway", label: "Gateway layer", kind: "gateway", x: 0, y: 152, w: 1000, h: 112 },
    { id: "g-services", label: "Domain services · NestJS", kind: "service", x: 0, y: 304, w: 1000, h: 200 },
    { id: "g-data", label: "Event bus & data layer", kind: "data", x: 0, y: 544, w: 1000, h: 112 },
    { id: "g-external", label: "External", kind: "external", x: 1040, y: 304, w: 200, h: 200 },
  ],
  nodes: [
    {
      id: "web", label: "Next.js web app", sub: "EN · FR · AR (RTL)", kind: "client", group: "g-client", x: 416, y: 40,
      details: {
        about: "Role-based interface in English, French and Arabic, with three themes and a bottom tab bar on phones. The sidebar adapts to 3 personas: admin, staff and player.",
        tech: "Next.js, React, TypeScript, Tailwind, SWR, Recharts",
        talksTo: ["API gateway (REST)", "Real-time gateway (SSE)"],
      },
    },
    {
      id: "rt", label: "Real-time gateway", sub: ":3002 · SSE", kind: "gateway", group: "g-gateway", x: 216, y: 40,
      details: {
        about: "Keeps one Server-Sent Events stream per signed-in user and pushes live notifications, such as “XP earned”, without a page reload.",
        tech: "NestJS, Server-Sent Events",
        talksTo: ["Redis (pub/sub)", "Web app (SSE)"],
      },
    },
    {
      id: "api", label: "API gateway", sub: ":3003 · JWT + proxy", kind: "gateway", group: "g-gateway", x: 616, y: 40,
      details: {
        about: "The only REST entry point. It verifies the HS256 access token, attaches the user and organization context, and forwards /api/<domain> to the right service.",
        tech: "NestJS, http-proxy-middleware",
        talksTo: ["All 9 domain services (REST)"],
      },
    },
    // services, first row
    {
      id: "notification", label: "notification-service", sub: ":3105", kind: "service", group: "g-services", x: 16, y: 40,
      details: {
        about: "In-app inbox, emails and per-type preferences. Notifications are stored as an i18n key with parameters, so each user reads them in their own language.",
        tech: "NestJS, MongoDB, Kafka consumer, Redis publisher",
        talksTo: ["Kafka", "MongoDB", "Redis"],
      },
    },
    {
      id: "user", label: "user-service", sub: ":3101", kind: "service", group: "g-services", x: 216, y: 40,
      details: {
        about: "Profiles, the XP ledger, levels and achievements. It turns a validated submission into XP.",
        tech: "NestJS, MongoDB, Kafka",
        talksTo: ["Kafka", "MongoDB"],
        points: ["Unique index on (userId, sourceType, sourceId): a replayed event never pays twice", "Publishes xp.awarded, xp.level_up and achievement.unlocked"],
      },
    },
    {
      id: "validation", label: "validation-service", sub: ":3104", kind: "service", group: "g-services", x: 416, y: 40,
      details: {
        about: "Submissions and the validation pipeline: manual review, automatic check, QR check-in, time tracking or AI review. It assigns each review to a named or to the least busy reviewer.",
        tech: "NestJS, MongoDB, Kafka",
        talksTo: ["Kafka", "MongoDB", "intelligence-service (AI pre-score)"],
        points: ["Publishes submission.submitted, validation.requested and submission.validated"],
      },
    },
    {
      id: "quest", label: "quest-service", sub: ":3103", kind: "service", group: "g-services", x: 616, y: 40,
      details: {
        about: "Quests and their typed steps (more than 20 step types), assignments, programs, competencies and levels.",
        tech: "NestJS, MongoDB, Kafka",
        talksTo: ["Kafka", "MongoDB"],
        points: ["Difficulty sets the XP multiplier, from 0.75× to 1.5×, with a per-quest cap", "Adds competency evidence when work is validated"],
      },
    },
    {
      id: "auth", label: "auth-service", sub: ":3100", kind: "service", group: "g-services", x: 816, y: 40,
      details: {
        about: "Sign-up, login, access and refresh tokens, email verification and password reset, plus a forced password change on first login for partner owners.",
        tech: "NestJS, bcrypt, JWT",
        talksTo: ["MongoDB", "Kafka"],
      },
    },
    // services, second row
    {
      id: "file", label: "file-service", sub: ":3107", kind: "service", group: "g-services", x: 116, y: 120,
      details: {
        about: "Evidence uploads up to 50 MB, served through signed URLs.",
        tech: "NestJS, S3 API",
        talksTo: ["MinIO"],
      },
    },
    {
      id: "config", label: "config-service", sub: ":3106", kind: "service", group: "g-services", x: 316, y: 120,
      details: {
        about: "Settings for each workspace.",
        tech: "NestJS, MongoDB",
        talksTo: ["MongoDB"],
      },
    },
    {
      id: "workspace", label: "workspace-service", sub: ":3102", kind: "service", group: "g-services", x: 516, y: 120,
      details: {
        about: "Organizations, memberships with several roles, departments, teams, invitations with domain checks, the audit log and the scheduled sync with JeelQuest's partner database.",
        tech: "NestJS, MongoDB, Kafka",
        talksTo: ["MongoDB (Talentyz)", "JeelQuest database", "Kafka"],
      },
    },
    {
      id: "intelligence", label: "intelligence-service", sub: ":3108", kind: "service", group: "g-services", x: 716, y: 120,
      details: {
        about: "Analytics, predictions, talent decisions, the Altair AI assistant and the translation of user-created content.",
        tech: "NestJS, MongoDB, Kafka",
        talksTo: ["Kafka (activity events)", "Claude API", "LibreTranslate"],
        points: ["Altair falls back to deterministic heuristics when no API key is set"],
      },
    },
    // data layer
    {
      id: "redis", label: "Redis", sub: "cache · pub/sub", kind: "data", group: "g-data", x: 16, y: 40,
      details: { about: "Cache, and the fan-out of live notifications to the real-time gateway.", tech: "Redis", talksTo: ["notification-service", "Real-time gateway"] },
    },
    {
      id: "minio", label: "MinIO", sub: "S3 · evidence files", kind: "data", group: "g-data", x: 196, y: 40,
      details: { about: "S3-compatible object storage for evidence files.", tech: "MinIO", talksTo: ["file-service"] },
    },
    {
      id: "kafka", label: "Kafka", sub: "25 typed events", kind: "bus", group: "g-data", x: 380, y: 40, w: 240,
      details: {
        about: "Domain event bus. Side effects such as crediting XP, notifying people or updating analytics react to events instead of direct calls, so a slow consumer never blocks a review.",
        tech: "Apache Kafka, Zookeeper",
        talksTo: ["All services"],
        points: ["25 event names typed in a shared package"],
      },
    },
    {
      id: "mongo", label: "MongoDB Atlas", sub: "41 schemas", kind: "data", group: "g-data", x: 636, y: 40,
      details: {
        about: "System of record. Every document carries an organizationId, and a shared tenant guard scopes each query to one organization.",
        tech: "MongoDB Atlas, Mongoose",
        talksTo: ["Services"],
      },
    },
    {
      id: "jq", label: "JeelQuest DB", sub: "partner source", kind: "data", group: "g-data", x: 816, y: 40,
      details: { about: "JeelQuest's existing partner database, the source of truth for partners, synced on a schedule.", tech: "MongoDB", talksTo: ["workspace-service"] },
    },
    // external
    {
      id: "claude", label: "Claude API", sub: "Altair", kind: "external", group: "g-external", x: 16, y: 40,
      details: { about: "Language model behind Altair: quest generation, submission pre-scores, feedback rewrites, coaching and reports.", tech: "Anthropic Claude API", talksTo: ["intelligence-service"] },
    },
    {
      id: "libre", label: "LibreTranslate", sub: "self-hosted", kind: "external", group: "g-external", x: 16, y: 120,
      details: { about: "Self-hosted translation of user-created content between English, French and Arabic, at no cost per character.", tech: "LibreTranslate container", talksTo: ["intelligence-service"] },
    },
  ],
  edges: [
    { from: "web", to: "api", label: "REST · HTTPS", fromSide: "b", toSide: "t" },
    { from: "rt", to: "web", label: "SSE", fromSide: "t", toSide: "b" },
    { from: "api", to: "g-services", label: "REST /api/*", fromSide: "b", toSide: "t68" },
    // Kafka: each service reaches the bus at its own point
    { from: "notification", to: "kafka", both: true, fromSide: "b", toSide: "t15", cy: 522 },
    { from: "user", to: "kafka", both: true, fromSide: "b", toSide: "t32", cy: 512 },
    { from: "validation", to: "kafka", label: "submission.validated", both: true, fromSide: "b", toSide: "t" },
    { from: "quest", to: "kafka", both: true, fromSide: "b", toSide: "t68", cy: 512 },
    { from: "intelligence", to: "kafka", both: true, fromSide: "b", toSide: "t85", cy: 522 },
    { from: "notification", to: "redis", label: "pub/sub", fromSide: "b", toSide: "t" },
    { from: "redis", to: "rt", label: "pub/sub", fromSide: "l", toSide: "l" },
    { from: "file", to: "minio", label: "S3 API", fromSide: "b", toSide: "t15", cy: 530 },
    { from: "g-services", to: "mongo", fromSide: "b68", toSide: "t", cy: 534 },
    { from: "workspace", to: "jq", label: "partner sync", fromSide: "b", toSide: "t", cy: 548 },
    { from: "intelligence", to: "claude", label: "HTTPS", fromSide: "r", toSide: "l" },
    { from: "intelligence", to: "libre", fromSide: "r", toSide: "l" },
  ],
  sim: {
    title: "A reviewer approves a submission",
    button: "Replay a request",
    done: "Done: the talent sees “+45 XP earned” live, in their own language",
    steps: [
      { id: "s1", node: "web", edges: ["web>api"], log: "Reviewer clicks “Submit review” → POST /api/validations/…/review (token + x-locale)" },
      { id: "s2", node: "api", after: ["s1"], edges: ["api>g-services"], log: "HS256 token verified, user + organization attached, proxied to validation-service" },
      { id: "s3", node: "validation", after: ["s2"], edges: ["g-services>mongo"], log: "Assigned reviewer checked · 3/3 step decisions saved · submission approved" },
      { id: "s4", node: "kafka", after: ["s3"], edges: ["validation>kafka"], log: "submission.validated published" },
      { id: "s5", node: "user", after: ["s4"], edges: ["user>kafka"], log: "+45 XP written once (unique userId, sourceType, sourceId) · level recomputed → xp.awarded", ms: [900, 1300] },
      { id: "s6", node: "quest", after: ["s4"], edges: ["quest>kafka"], log: "Competency evidence added", ms: [500, 800] },
      { id: "s7", node: "intelligence", after: ["s4"], edges: ["intelligence>kafka"], log: "Activity event consumed · analytics updated", ms: [600, 900] },
      { id: "s8", node: "notification", after: ["s5"], edges: ["notification>kafka"], log: "xp.awarded consumed · notification stored as an i18n key + params" },
      { id: "s9", node: "redis", after: ["s8"], edges: ["notification>redis"], log: "Published on the user's channel" },
      { id: "s10", node: "rt", after: ["s9"], edges: ["redis>rt"], log: "Fan-out to the talent's open SSE stream" },
      { id: "s11", node: "web", after: ["s10"], edges: ["rt>web"], log: "“+45 XP earned” pop-up and bell badge, no reload" },
    ],
  },
};

/** Main collections, grouped by the service that owns them */
export const talentyzDataModel: ArchitectureGraph = {
  id: "talentyz-data",
  title: "Talentyz — data model",
  groups: [
    { id: "d-ws", label: "workspace-service", kind: "service", x: 0, y: 0, w: 400, h: 290 },
    { id: "d-user", label: "user-service", kind: "service", x: 440, y: 0, w: 400, h: 290 },
    { id: "d-quest", label: "quest-service", kind: "service", x: 0, y: 330, w: 600, h: 290 },
    { id: "d-val", label: "validation-service", kind: "service", x: 640, y: 330, w: 200, h: 290 },
  ],
  nodes: [
    { id: "org", label: "Organization", sub: "branding · domains", kind: "entity", group: "d-ws", x: 16, y: 40, details: { about: "One tenant: a partner organization with its own branding, custom domains and roles." } },
    { id: "membership", label: "Membership", sub: "roles[] · department", kind: "entity", group: "d-ws", x: 216, y: 40, details: { about: "Links a user to an organization with several roles and a department, so one person can belong to several organizations." } },
    { id: "dept", label: "Department", sub: "organizationId", kind: "entity", group: "d-ws", x: 16, y: 130, details: { about: "An organization has many departments." } },
    { id: "team", label: "Team", sub: "managerId", kind: "entity", group: "d-ws", x: 16, y: 220, details: { about: "A department has many teams, each with one manager." } },
    { id: "u", label: "User", sub: "auth · profile", kind: "entity", group: "d-user", x: 16, y: 40, details: { about: "A person. They can be a member of several organizations." } },
    { id: "profile", label: "TalentProfile", sub: "level · totalXp", kind: "entity", group: "d-user", x: 216, y: 40, details: { about: "One per user: level, XP and growth data." } },
    { id: "xp", label: "XpTransaction", sub: "idempotent ledger", kind: "entity", group: "d-user", x: 216, y: 130, details: { about: "Ledger of XP gains.", points: ["Unique index on (userId, sourceType, sourceId): idempotent", "Index on (organizationId, sourceType) for analytics", "Levels store minXp as running totals"] } },
    { id: "quest", label: "Quest", sub: "XP rules · pipeline", kind: "entity", group: "d-quest", x: 216, y: 40, details: { about: "A mission with typed steps, a difficulty that sets the XP multiplier, and an ordered validation pipeline." } },
    { id: "step", label: "Step", sub: "20+ types", kind: "entity", group: "d-quest", x: 216, y: 130, details: { about: "A typed sub-quest: long text, link, file upload, rating, multiple choice…" } },
    { id: "comp", label: "Competency", sub: "N–N quests", kind: "entity", group: "d-quest", x: 416, y: 40, details: { about: "A skill. Quests link to many competencies, and validated work adds evidence to them." } },
    { id: "assign", label: "QuestAssignment", sub: "status", kind: "entity", group: "d-quest", x: 416, y: 130, details: { about: "A quest given to a user.", points: ["assigned → in progress → submitted → under review → approved / rejected → completed"] } },
    { id: "program", label: "Program", sub: "N–N quests", kind: "entity", group: "d-quest", x: 16, y: 40, details: { about: "A learning program made of quests, run in cohorts." } },
    { id: "cohort", label: "Cohort", kind: "entity", group: "d-quest", x: 16, y: 130, details: { about: "A group of people following a program together." } },
    { id: "enroll", label: "Enrollment", kind: "entity", group: "d-quest", x: 16, y: 220, details: { about: "A person enrolled in a program." } },
    { id: "sub", label: "Submission", sub: "AI pre-score", kind: "entity", group: "d-val", x: 16, y: 130, details: { about: "Step responses, files and the Altair pre-score out of 100." } },
    { id: "valid", label: "Validation", sub: "method · reviewer", kind: "entity", group: "d-val", x: 16, y: 220, details: { about: "One review: the method, the reviewer and a decision for each step." } },
  ],
  edges: [
    { from: "org", to: "membership", label: "1–N" },
    { from: "u", to: "membership", label: "1–N", fromSide: "l", toSide: "r" },
    { from: "org", to: "dept", label: "1–N" },
    { from: "dept", to: "team", label: "1–N" },
    { from: "u", to: "profile", label: "1–1" },
    { from: "profile", to: "xp", label: "1–N" },
    { from: "quest", to: "step", label: "1–N" },
    { from: "quest", to: "comp", label: "N–N" },
    { from: "quest", to: "assign", label: "1–N", fromSide: "b85", toSide: "l" },
    { from: "u", to: "assign", label: "1–N", fromSide: "b", toSide: "r85", cx: 620 },
    { from: "assign", to: "sub", label: "1–N", fromSide: "r", toSide: "l" },
    { from: "sub", to: "valid", label: "1–N" },
    { from: "program", to: "quest", label: "N–N" },
    { from: "program", to: "cohort", label: "1–N" },
    { from: "cohort", to: "enroll", label: "1–N" },
  ],
};
