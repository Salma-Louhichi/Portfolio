import type { ArchitectureGraph } from "../types";

/* Mon Constat Digital: one Express API with 5 feature modules, mirrored by the Flutter app.
   Clients on top, API in the middle, data and external services at the bottom. */

export const mcdArchitecture: ArchitectureGraph = {
  id: "mon-constat-digital",
  title: "Mon Constat Digital — system architecture",
  animated: true,
  groups: [
    { id: "g-clients", label: "Clients", kind: "client", x: 0, y: 0, w: 1020, h: 112 },
    { id: "g-api", label: "Express API · Node.js 22 · :3000 — modular monolith", kind: "service", x: 0, y: 184, w: 1020, h: 356 },
    { id: "g-data", label: "Data", kind: "data", x: 0, y: 612, w: 220, h: 112 },
    { id: "g-ext", label: "External services", kind: "external", x: 300, y: 612, w: 720, h: 112 },
  ],
  nodes: [
    {
      id: "pwa", label: "Verifier PWA", sub: "offline check", kind: "client", group: "g-clients", x: 16, y: 40,
      details: {
        about: "A standalone web page anyone can open: scan the report's QR code or drop the signed PDF, and the signature is checked in the browser with no server call.",
        tech: "Vanilla JavaScript, Web Crypto",
        talksTo: ["Nothing: the public key (JWK) is embedded"],
      },
    },
    {
      id: "local", label: "Local store", sub: "drift · SQLite / WASM", kind: "data", group: "g-clients", x: 300, y: 40, w: 190,
      details: {
        about: "Claims are kept on the phone (and in the browser through sqlite3.wasm), and writes are queued while the network is down.",
        tech: "drift (SQLite)",
        talksTo: ["Flutter app"],
        points: ["Each queued write carries an idempotency key"],
      },
    },
    {
      id: "app", label: "Flutter app", sub: "driver · agent · admin", kind: "client", group: "g-clients", x: 576, y: 40, w: 190,
      details: {
        about: "One app for drivers, insurance agents and admins, on Android, iOS and the web. It mirrors the API's 5 modules under lib/modules/, and the admin console switches to a sidebar layout from 1000 px wide.",
        tech: "Flutter / Dart, ML Kit (on-device face detection)",
        talksTo: ["API (REST + Socket.io)", "Local store", "OpenStreetMap tiles"],
        points: ["French, English and Arabic (right to left), 1,173 keys each", "Dark mode through a palette token system"],
      },
    },
    {
      id: "osm", label: "OpenStreetMap", sub: "map tiles", kind: "external", group: "g-clients", x: 836, y: 40,
      details: { about: "Map tiles for the accident location, loaded over HTTPS by the app.", talksTo: ["Flutter app"] },
    },
    {
      id: "router", label: "Express router", sub: "JWT · roles · companyScope", kind: "gateway", group: "g-api", x: 370, y: 40, w: 230,
      details: {
        about: "Mounts the 5 modules and checks every request: requireAuth validates the JWT, requireRole the role, and companyScope(req) limits an agent to their own insurer's claims.",
        tech: "Express, JWT (15-minute access tokens + refresh tokens)",
        talksTo: ["users", "vehicles", "accidents", "constats", "claims"],
        points: ["102 REST routes, documented with OpenAPI at /api/docs", "A test checks that every documented route exists", "requireVerifiedIdentity before a driver can sign"],
      },
    },
    {
      id: "socket", label: "Socket.io", sub: "/api/claims/socket", kind: "bus", group: "g-api", x: 690, y: 40,
      details: {
        about: "Attached to the same HTTP server. After a change, it tells the clients concerned which claim to reload, so the driver and the agent see the same status.",
        talksTo: ["Flutter app (WebSocket)"],
      },
    },
    {
      id: "users", label: "users", sub: "auth · identity", kind: "service", group: "g-api", x: 16, y: 150,
      details: {
        about: "Accounts, sessions, sign-in history with new-device alerts, OTP codes, biometric sign-in through device keys, and AI identity verification.",
        talksTo: ["Face / OCR engine", "PostgreSQL", "Notifications"],
        points: ["Unclear identity checks go to an admin review queue"],
      },
    },
    { id: "vehicles", label: "vehicles", sub: "cars · contracts", kind: "service", group: "g-api", x: 212, y: 150, details: { about: "Vehicles and their insurance contracts, with the insurer's companyId, and reminders by email or WhatsApp.", talksTo: ["PostgreSQL", "Notifications"] } },
    { id: "accidents", label: "accidents", sub: "declaration", kind: "service", group: "g-api", x: 408, y: 150, details: { about: "The accident declaration: place, time, vehicles, photos and the two drivers.", talksTo: ["PostgreSQL"] } },
    {
      id: "constats", label: "constats", sub: "JWS + PDF seal", kind: "service", group: "g-api", x: 604, y: 150,
      details: {
        about: "The digital report. Driver A invites driver B by QR code, both tick the 17 official circumstances and sign, then the report is sealed: an ES256 JWS goes in the QR code and an ECDSA P-256 signature block in the PDF.",
        talksTo: ["PostgreSQL", "Verifier PWA (offline, through the public key)"],
        points: ["Any change to the PDF or token breaks the signature (jws.test.js, constats.test.js)"],
      },
    },
    {
      id: "claims", label: "claims", sub: "workflow · AI", kind: "service", group: "g-api", x: 800, y: 150,
      details: {
        about: "The claim after the report: 9 statuses in a shared state machine (the same transitions in Dart and JavaScript), documents, expert appointments, messaging and notifications.",
        talksTo: ["PostgreSQL", "Socket.io", "AI insights", "Notifications"],
        points: ["canMove() rejects any transition that is not allowed", "Offline retries are deduplicated with ProcessedRequest"],
      },
    },
    {
      id: "face", label: "Face / OCR engine", sub: "in-process · WASM", kind: "service", group: "g-api", x: 16, y: 260,
      details: {
        about: "Runs inside the API, so no photo leaves the server. face-api compares the document photo with three liveness photos, and Tesseract reads the document: MRZ check digits, and Arabic names compared by their consonants.",
        tech: "face-api + TensorFlow.js (WebAssembly), Tesseract.js (ara + eng)",
        talksTo: ["users module"],
        points: ["Explicit, dated consent; face photos deleted after the decision; no face descriptor stored", "At most 30 analyses per account per hour (Tunisian law 2004-63)"],
      },
    },
    {
      id: "notify", label: "Notifications", sub: "email · WhatsApp · OTP", kind: "service", group: "g-api", x: 408, y: 260, w: 190,
      details: { about: "Emails, OTP codes, identity decisions, claim updates and vehicle reminders, in French, English or Arabic.", talksTo: ["SMTP", "OpenWA WhatsApp gateway"] },
    },
    {
      id: "ai", label: "AI insights", sub: "model.json + LLM", kind: "service", group: "g-api", x: 800, y: 260,
      details: {
        about: "For each claim: rejection risk with its main factors, a compensation range in TND and the remaining handling time, from a small model trained in-house (logistic and ridge regression) and stored in model.json. LLMs only write summaries and suggested replies.",
        talksTo: ["claims module", "LLM providers"],
        points: ["Trained on synthetic cases plus closed claims (npm run ml:train)", "Falls back to rules when no LLM is configured or one fails, so the app works with zero API keys"],
      },
    },
    {
      id: "pg", label: "PostgreSQL 16", sub: "Prisma 7 · 21 models", kind: "data", group: "g-data", x: 26, y: 40,
      details: { about: "21 models over 20 migrations, shared by the 5 modules. Runs in Docker; migrations and demo accounts are applied on start.", talksTo: ["All 5 modules (Prisma)"] },
    },
    { id: "smtp", label: "SMTP", sub: "Nodemailer", kind: "external", group: "g-ext", x: 16, y: 40, details: { about: "Sends emails and OTP codes.", talksTo: ["Notifications"] } },
    { id: "wa", label: "OpenWA WhatsApp", sub: "gateway · :2785", kind: "external", group: "g-ext", x: 216, y: 40, details: { about: "Optional WhatsApp gateway, started under its own Docker Compose profile.", talksTo: ["Notifications"] } },
    {
      id: "llm", label: "LLM providers", sub: "Claude · OpenAI", kind: "external", group: "g-ext", x: 516, y: 40, w: 188,
      details: { about: "Claude (API or CLI) or any OpenAI-compatible API (OpenAI, Perplexity), chosen with AI_PROVIDER. Used only for text: claim summaries, suggested replies and the agent's assistant.", talksTo: ["AI insights"] },
    },
  ],
  edges: [
    { from: "app", to: "local", label: "drift", fromSide: "l", toSide: "r" },
    { from: "app", to: "osm", label: "HTTPS", fromSide: "r", toSide: "l" },
    { from: "app", to: "router", label: "REST + JWT", fromSide: "b15", toSide: "t85" },
    { from: "socket", to: "app", label: "reload claim", fromSide: "t", toSide: "b85" },
    { from: "router", to: "users", fromSide: "b", toSide: "t" },
    { from: "router", to: "vehicles", fromSide: "b", toSide: "t" },
    { from: "router", to: "accidents", fromSide: "b", toSide: "t" },
    { from: "router", to: "constats", fromSide: "b", toSide: "t" },
    { from: "router", to: "claims", fromSide: "b", toSide: "t32" },
    { from: "claims", to: "socket", fromSide: "t85", toSide: "b85" },
    { from: "users", to: "face", fromSide: "b", toSide: "t" },
    { from: "claims", to: "notify", fromSide: "b15", toSide: "r", cy: 330 },
    { from: "claims", to: "ai", fromSide: "b68", toSide: "t68" },
    { from: "notify", to: "smtp", fromSide: "b15", toSide: "t" },
    { from: "notify", to: "wa", fromSide: "b85", toSide: "t" },
    { from: "ai", to: "llm", label: "HTTPS", fromSide: "b", toSide: "t" },
    { from: "g-api", to: "pg", label: "SQL (Prisma)", fromSide: "b15", toSide: "t" },
  ],
  sim: {
    title: "An agent requests a missing document",
    button: "Replay a request",
    done: "Done: both screens show the same status, and a retry would not apply the change twice",
    steps: [
      { id: "s1", node: "app", edges: ["app>router"], log: "Agent taps “Request a document” on SIN-2026-0418 → REST call with the JWT and an idempotency key" },
      { id: "s2", node: "router", after: ["s1"], log: "requireAuth: token valid · role agent · companyScope: the claim belongs to the agent's insurer" },
      { id: "s3", node: "claims", after: ["s2"], edges: ["router>claims"], log: "claims.workflow canMove(Under review → Document requested) ✓" },
      { id: "s4", node: "pg", after: ["s3"], edges: ["g-api>pg"], log: "One Prisma transaction: claim status · ClaimEvent · DocumentRequest · ClaimNotification · key stored in ProcessedRequest", ms: [1000, 1300] },
      { id: "s5", node: "socket", after: ["s4"], edges: ["claims>socket"], log: "Emits “reload claim SIN-2026-0418”" },
      { id: "s6", node: "app", after: ["s5"], edges: ["socket>app"], log: "Driver's phone reloads the timeline and shows a badge" },
      { id: "s7", node: "notify", after: ["s4"], edges: ["claims>notify", "notify>smtp", "notify>wa"], log: "Driver also notified by email or WhatsApp, in their language" },
      { id: "s8", node: "local", after: ["s6", "s7"], edges: ["app>local"], log: "Response back on the agent's app → local drift copy updated" },
    ],
  },
};

export const mcdDataModel: ArchitectureGraph = {
  id: "mon-constat-digital-data",
  title: "Mon Constat Digital — data model",
  groups: [
    { id: "d-acc", label: "Insurers & accounts", kind: "client", x: 0, y: 0, w: 400, h: 300 },
    { id: "d-rep", label: "Report", kind: "service", x: 440, y: 0, w: 200, h: 200 },
    { id: "d-sys", label: "Sync & AI usage", kind: "data", x: 440, y: 240, w: 200, h: 200 },
    { id: "d-claims", label: "Claims · multi-tenant by companyId", kind: "service", x: 680, y: 0, w: 400, h: 380 },
  ],
  nodes: [
    { id: "company", label: "Company", sub: "insurer", kind: "entity", group: "d-acc", x: 16, y: 40, details: { about: "An insurance company. Agents and claims carry its companyId, which is how one agent only sees their own insurer's claims." } },
    { id: "agency", label: "Agency", sub: "branch", kind: "entity", group: "d-acc", x: 216, y: 40, details: { about: "A company's branches." } },
    { id: "user", label: "User", sub: "3 roles", kind: "entity", group: "d-acc", x: 16, y: 136, details: { about: "One account with one role. Agents belong to a company; an admin sees everything." } },
    { id: "vehicle", label: "Vehicle", sub: "contract · companyId", kind: "entity", group: "d-acc", x: 216, y: 136, details: { about: "A driver's vehicle with its insurance contract and insurer." } },
    { id: "session", label: "Session", sub: "+ tokens, keys", kind: "entity", group: "d-acc", x: 16, y: 226, details: { about: "Sessions, refresh tokens, device keys for biometric sign-in, and the sign-in history (LoginEvent)." } },
    { id: "identity", label: "IdentityAttempt", sub: "AI check · consent", kind: "entity", group: "d-acc", x: 216, y: 226, details: { about: "One identity check: document type, AI match, checks passed, dated consent and the decision. Photos are deleted after the decision." } },
    { id: "accident", label: "Accident", sub: "place · time", kind: "entity", group: "d-rep", x: 16, y: 40, details: { about: "The declared accident." } },
    { id: "constat", label: "Constat", sub: "signatures · seal", kind: "entity", group: "d-rep", x: 16, y: 126, details: { about: "The digital report: status, both signatures and the cryptographic seal." } },
    { id: "processed", label: "ProcessedRequest", sub: "idempotency key", kind: "entity", group: "d-sys", x: 16, y: 40, details: { about: "Maps each idempotency key to the stored response, written in the same transaction as the change, so a retried offline request gets the original answer." } },
    { id: "aicall", label: "AiCall", sub: "per account", kind: "entity", group: "d-sys", x: 16, y: 126, details: { about: "Counts LLM calls per account." } },
    { id: "claim", label: "Claim", sub: "9 statuses", kind: "entity", group: "d-claims", x: 16, y: 160, details: { about: "One claim, moved through 9 statuses by the shared state machine. Its companyId scopes it to one insurer." } },
    { id: "notif", label: "ClaimNotification", sub: "per recipient", kind: "entity", group: "d-claims", x: 16, y: 40, details: { about: "Notifications shown as badges and sent by email or WhatsApp." } },
    { id: "ainote", label: "ClaimAiNote", sub: "summaries", kind: "entity", group: "d-claims", x: 16, y: 280, details: { about: "AI summaries and suggested replies stored per claim." } },
    { id: "event", label: "ClaimEvent", sub: "timeline", kind: "entity", group: "d-claims", x: 216, y: 40, details: { about: "The claim's timeline, one entry per change." } },
    { id: "doc", label: "ClaimDocument", sub: "photos · PDFs", kind: "entity", group: "d-claims", x: 216, y: 120, details: { about: "Files attached to the claim." } },
    { id: "docreq", label: "DocumentRequest", sub: "missing pieces", kind: "entity", group: "d-claims", x: 216, y: 200, details: { about: "A document the agent asked the driver for." } },
    { id: "chat", label: "ChatMessage", sub: "driver ↔ agent", kind: "entity", group: "d-claims", x: 216, y: 280, details: { about: "The claim's messages between the driver and the agent." } },
  ],
  edges: [
    { from: "company", to: "agency", label: "1–N", fromSide: "r", toSide: "l" },
    { from: "company", to: "user", label: "1–N", fromSide: "b", toSide: "t" },
    { from: "user", to: "vehicle", label: "1–N", fromSide: "r", toSide: "l" },
    { from: "user", to: "session", label: "1–N", fromSide: "b", toSide: "t" },
    { from: "user", to: "identity", fromSide: "b85", toSide: "l" },
    { from: "accident", to: "constat", label: "1–1", fromSide: "b", toSide: "t" },
    { from: "constat", to: "claim", label: "1–N", fromSide: "r", toSide: "l" },
    { from: "claim", to: "notif", label: "1–N", fromSide: "t", toSide: "b" },
    { from: "claim", to: "ainote", label: "1–N", fromSide: "b", toSide: "t" },
    { from: "claim", to: "event", fromSide: "r15", toSide: "l" },
    { from: "claim", to: "doc", fromSide: "r32", toSide: "l" },
    { from: "claim", to: "docreq", fromSide: "r68", toSide: "l" },
    { from: "claim", to: "chat", fromSide: "r85", toSide: "l" },
  ],
};
