import type { ArchitectureGraph } from "../types";

/* Same grid as Talentyz: layers top to bottom, 168 px boxes on a 200 px grid,
   second row of modules offset by half a step. */

export const igamezArchitecture: ArchitectureGraph = {
  id: "igamez",
  title: "iGamez — system architecture",
  animated: true,
  groups: [
    { id: "g-client", label: "Client layer · React + Vite", kind: "client", x: 0, y: 0, w: 1000, h: 112 },
    { id: "g-gateway", label: "Gateway · one Nginx per app", kind: "gateway", x: 0, y: 152, w: 1000, h: 112 },
    { id: "g-api", label: "Express API · TypeScript · :7010 — modular monolith", kind: "service", x: 0, y: 304, w: 1000, h: 200 },
    { id: "g-data", label: "Data layer", kind: "data", x: 0, y: 544, w: 1000, h: 112 },
    { id: "g-external", label: "External", kind: "external", x: 1040, y: 304, w: 200, h: 200 },
  ],
  nodes: [
    {
      id: "student", label: "Student & club app", sub: ":7013", kind: "client", group: "g-client", x: 66, y: 40,
      details: {
        about: "Student app (dashboard, quests, tasks, leaderboard, events, purchase history) with the club-manager space under /admin.",
        tech: "React, Vite, Tailwind, shadcn/Radix, Redux Toolkit, TanStack Query, Recharts, html5-qrcode",
        talksTo: ["API through Nginx (/api)"],
      },
    },
    {
      id: "univ", label: "University console", sub: ":7012", kind: "client", group: "g-client", x: 416, y: 40,
      details: {
        about: "University admin: clubs, students, event verification, payment review and event feedback.",
        tech: "React, Vite, wouter, TanStack Query, Recharts / Chart.js, jsPDF",
        talksTo: ["API through Nginx (/api)"],
      },
    },
    {
      id: "admin", label: "Super-admin console", sub: ":7011 · Three.js", kind: "client", group: "g-client", x: 766, y: 40,
      details: {
        about: "Super-admin dashboard: partners, admins, quest XP and level management.",
        tech: "React, Vite, Three.js (react-three-fiber), Zustand",
        talksTo: ["API through Nginx (/api)"],
      },
    },
    ...(["student", "univ", "admin"] as const).map((app, i) => ({
      id: `ng-${app}`,
      label: "Nginx",
      sub: "SPA + /api proxy",
      kind: "gateway" as const,
      group: "g-gateway",
      x: [66, 416, 766][i],
      y: 40,
      details: {
        about: "Serves the built single-page app and proxies /api/ to backend:7010, so the front end only ever calls a same-origin relative /api URL.",
        tech: "nginx 1.27-alpine",
        talksTo: ["Express API"],
      },
    })),
    // API modules, first row
    {
      id: "quests", label: "quests & tasks", sub: "11 validation types", kind: "service", group: "g-api", x: 16, y: 40,
      details: {
        about: "Quests, tasks and student progress. Each task declares how it is validated, and the Task.type enum drives the logic: 10 PATCH endpoints, one per validation path.",
        points: ["Plain completion, feedback, photo / file / video upload, QR scan, club or university validation, prerequisite quest, dropdown answer, team assembly", "questAccessGuard returns 403 QUEST_LOCKED until a non-refunded purchase exists"],
        tech: "Express, Mongoose",
        talksTo: ["MongoDB"],
      },
    },
    {
      id: "xp", label: "xp & levels", sub: "101 levels", kind: "service", group: "g-api", x: 216, y: 40,
      details: {
        about: "Completing a task awards XP. AdjustXpForUser walks the seeded level table to recompute the current level, next level and XP to next level, and never lets XP go below zero.",
        points: ["101 levels (0–100) seeded at startup with a tiered XP curve", "Leaderboards stored per range: weekly, monthly, yearly"],
        talksTo: ["MongoDB"],
      },
    },
    {
      id: "events", label: "events & teams", sub: "team roles", kind: "service", group: "g-api", x: 416, y: 40,
      details: {
        about: "Events validated by the university, and event teams with roles (business lead, pitch owner, finance lead…). Team quests split XP between members, with an optional individual bonus.",
        talksTo: ["MongoDB"],
      },
    },
    {
      id: "coupons", label: "coupons & refunds", sub: "expiry · max uses", kind: "service", group: "g-api", x: 616, y: 40,
      details: {
        about: "Percentage coupons checked for expiry, maximum uses, minimum amount and quest eligibility. Club managers handle refund requests; a refund removes access without deleting history.",
        talksTo: ["payments", "MongoDB"],
      },
    },
    {
      id: "auth", label: "auth", sub: "JWT · OTP", kind: "service", group: "g-api", x: 816, y: 40,
      details: {
        about: "JWT from the Bearer header or a cookie, bcrypt hashing, OTP tokens for email verification and password reset. 4 roles enforced with authorize(...).",
        points: ["Login: 5 attempts per 15 min · registration: 3 per hour"],
        talksTo: ["MongoDB", "Brevo SMTP"],
      },
    },
    // API modules, second row
    {
      id: "uploads", label: "uploads", sub: "Multer", kind: "service", group: "g-api", x: 116, y: 120,
      details: { about: "Photo, file and video evidence and transfer receipts, written to local disk.", tech: "Multer", talksTo: ["Local disk"] },
    },
    {
      id: "stats", label: "statistics", sub: "per-period analytics", kind: "service", group: "g-api", x: 316, y: 120,
      details: { about: "Aggregation endpoints behind the club and university dashboards, filtered by period (all time, today, this week, this month) and scoped to the manager's own club.", tech: "MongoDB aggregation", talksTo: ["MongoDB"] },
    },
    {
      id: "cron", label: "scheduler", sub: "node-cron · 01:00", kind: "service", group: "g-api", x: 516, y: 120,
      details: { about: "In-process job that runs every day at 01:00 and dissolves the teams of events that have ended.", tech: "node-cron", talksTo: ["MongoDB"] },
    },
    {
      id: "payments", label: "payments", sub: "VAT · invoices", kind: "service", group: "g-api", x: 716, y: 120,
      details: {
        about: "Checkout pricing (coupon discount, 19% VAT, total rounded to 3 decimals for TND), bank-transfer receipts reviewed by the university, and PDF invoices.",
        points: ["One unlockQuestForPayment function for both the manual-transfer flow and a simulated provider ready for Flouci", "5 statuses: pending, completed, failed, refund_pending, refunded"],
        tech: "Express, Mongoose, PDFKit",
        talksTo: ["coupons", "MongoDB", "ExchangeRate-API"],
      },
    },
    // data
    {
      id: "disk", label: "Local disk", sub: "images · files", kind: "data", group: "g-data", x: 116, y: 40,
      details: { about: "Uploaded evidence and receipts.", talksTo: ["uploads"] },
    },
    {
      id: "mongo", label: "MongoDB", sub: "27 models", kind: "data", group: "g-data", x: 380, y: 40, w: 240,
      details: { about: "One database for the whole domain, so every role sees consistent data with no cross-service sync. DB_ENV switches between local MongoDB and Atlas.", tech: "MongoDB, Mongoose 8", talksTo: ["Express API"] },
    },
    // external
    {
      id: "brevo", label: "Brevo SMTP", sub: "Nodemailer", kind: "external", group: "g-external", x: 16, y: 40,
      details: { about: "Welcome, email verification, password reset and OTP emails.", talksTo: ["auth"] },
    },
    {
      id: "fx", label: "ExchangeRate-API", sub: "TND base · 1 h cache", kind: "external", group: "g-external", x: 16, y: 120,
      details: { about: "Exchange rates to show prices in TND, USD or EUR, with TND as the base and a 1-hour in-memory cache.", talksTo: ["payments"] },
    },
  ],
  edges: [
    { from: "student", to: "ng-student", label: "HTTPS", fromSide: "b", toSide: "t" },
    { from: "univ", to: "ng-univ", label: "HTTPS", fromSide: "b", toSide: "t" },
    { from: "admin", to: "ng-admin", label: "HTTPS", fromSide: "b", toSide: "t" },
    { from: "ng-student", to: "g-api", fromSide: "b", toSide: "t15" },
    { from: "ng-univ", to: "g-api", label: "REST /api → :7010", fromSide: "b", toSide: "t" },
    { from: "ng-admin", to: "g-api", fromSide: "b", toSide: "t85" },
    { from: "auth", to: "brevo", label: "SMTP", fromSide: "r", toSide: "l" },
    { from: "payments", to: "fx", label: "rates", fromSide: "r", toSide: "l" },
    { from: "payments", to: "coupons", fromSide: "t", toSide: "r" },
    { from: "uploads", to: "disk", label: "Multer", fromSide: "b", toSide: "t" },
    { from: "g-api", to: "mongo", label: "Mongoose", fromSide: "b", toSide: "t" },
    { from: "cron", to: "mongo", label: "daily 01:00", fromSide: "b", toSide: "t68", cy: 522 },
  ],
  sim: {
    title: "A student buys a paid quest by bank transfer",
    button: "Replay a purchase",
    done: "Done: quest unlocked after a manual transfer review, invoice ready",
    steps: [
      { id: "s1", node: "student", edges: ["student>ng-student"], log: "Checkout → POST /api/payments/initiate {questId, currency: TND, couponCode: ENACTUS20}" },
      { id: "s2", node: "ng-student", after: ["s1"], edges: ["ng-student>g-api"], log: "/api proxied to backend:7010" },
      { id: "s3", node: "auth", after: ["s2"], log: "protect: JWT verified, user loaded · authorize(\"student\") passed" },
      { id: "s4", node: "payments", after: ["s3"], log: "Quest is paid and not owned yet (UserQuestPurchase.exists)" },
      { id: "s5", node: "coupons", after: ["s4"], edges: ["payments>coupons"], log: "ENACTUS20: active, not expired, under maxUses, quest eligible → −20%" },
      { id: "s6", node: "payments", after: ["s5"], edges: ["g-api>mongo"], log: "29.750 − 20% + 19% VAT = 28.322 TND · Payment created (pending)" },
      { id: "s7", node: "student", after: ["s6"], edges: ["student>ng-student", "ng-student>g-api"], log: "Transfer receipt uploaded → POST /api/payments/:id/receipt" },
      { id: "s8", node: "uploads", after: ["s7"], edges: ["uploads>disk"], log: "Receipt saved to disk · listed in GET /api/payments/pending-review" },
      { id: "s9", node: "univ", after: ["s8"], edges: ["univ>ng-univ", "ng-univ>g-api"], log: "University admin approves → POST /api/payments/:id/approve", ms: [900, 1200] },
      { id: "s10", node: "payments", after: ["s9"], edges: ["g-api>mongo"], log: "unlockQuestForPayment: Payment completed · UserQuestPurchase + UserQuest + UserTasks created · Coupon.usedCount +1", ms: [1000, 1300] },
      { id: "s11", node: "quests", after: ["s10"], log: "questAccessGuard: purchase found → access granted" },
      { id: "s12", node: "student", after: ["s11"], edges: ["student>ng-student"], log: "Quest unlocked · PDF invoice at GET /api/payments/:id/invoice" },
    ],
  },
};

export const igamezDataModel: ArchitectureGraph = {
  id: "igamez-data",
  title: "iGamez — data model",
  groups: [
    { id: "d-campus", label: "Universities & clubs", kind: "service", x: 0, y: 0, w: 400, h: 290 },
    { id: "d-quests", label: "Quests", kind: "service", x: 440, y: 0, w: 400, h: 120 },
    { id: "d-pay", label: "Payments", kind: "service", x: 880, y: 0, w: 400, h: 200 },
    { id: "d-users", label: "Users & progress", kind: "service", x: 440, y: 240, w: 840, h: 120 },
  ],
  nodes: [
    { id: "uni", label: "University", sub: "validates events", kind: "entity", group: "d-campus", x: 16, y: 40, details: { about: "A university. It validates its clubs' events and reviews payments." } },
    { id: "club", label: "Club", sub: "club_manager", kind: "entity", group: "d-campus", x: 216, y: 40, details: { about: "A student club that belongs to one university and publishes quests." } },
    { id: "event", label: "Event", sub: "validationStatus", kind: "entity", group: "d-campus", x: 16, y: 130, details: { about: "Belongs to a club and a university.", points: ["validationStatus: pending, approved or rejected"] } },
    { id: "member", label: "Member", sub: "role · status", kind: "entity", group: "d-campus", x: 216, y: 130, details: { about: "Club membership.", points: ["role: vice_president, treasurer, event_coordinator…", "status: pending, active or inactive"] } },
    { id: "team", label: "Team", sub: "auto-dissolved", kind: "entity", group: "d-campus", x: 16, y: 220, details: { about: "An event team with member roles. A daily job dissolves the teams of ended events. Team quests track progress in TeamQuestProgress." } },
    { id: "quest", label: "Quest", sub: "free or paid", kind: "entity", group: "d-quests", x: 16, y: 40, details: { about: "A quest published by a club. It links to a category and to a QuestXp rule, and is free or paid." } },
    { id: "task", label: "Task", sub: "11 validation types", kind: "entity", group: "d-quests", x: 216, y: 40, details: { about: "A step of a quest; its type decides how it is validated." } },
    { id: "payment", label: "Payment", sub: "5 statuses", kind: "entity", group: "d-pay", x: 16, y: 40, details: { about: "One purchase attempt with the full price breakdown.", points: ["pending, completed, failed, refund_pending, refunded"] } },
    { id: "refund", label: "RefundRequest", kind: "entity", group: "d-pay", x: 216, y: 130, details: { about: "A refund request handled by the club manager." } },
    { id: "purchase", label: "UserQuestPurchase", sub: "unique (user, quest)", kind: "entity", group: "d-pay", x: 16, y: 130, details: { about: "Proof of access to a paid quest.", points: ["Unique index on (user, quest): double purchases are blocked by the database", "Checked with one indexed exists() query on each quest request"] } },
    { id: "coupon", label: "Coupon", sub: "unique code · expiry", kind: "entity", group: "d-pay", x: 216, y: 40, details: { about: "Percentage discount.", points: ["Unique uppercase code", "Compound index {isActive, expiresAt}"] } },
    { id: "level", label: "Level", sub: "101 seeded", kind: "entity", group: "d-users", x: 16, y: 40, details: { about: "XP thresholds, seeded at startup if none exist." } },
    { id: "user", label: "User", sub: "4 roles", kind: "entity", group: "d-users", x: 216, y: 40, details: { about: "student, club_manager, university or admin, with a current and next level." } },
    { id: "uq", label: "UserQuest", sub: "progress", kind: "entity", group: "d-users", x: 416, y: 40, details: { about: "A student's progress in a quest." } },
    { id: "ut", label: "UserTask", sub: "file_url · feedback", kind: "entity", group: "d-users", x: 616, y: 40, details: { about: "A student's answer to a task: pending or completed, with the uploaded file and feedback." } },
  ],
  edges: [
    { from: "uni", to: "club", label: "1–N" },
    { from: "uni", to: "event", label: "1–N" },
    { from: "event", to: "team", label: "1–N" },
    { from: "club", to: "member", label: "1–N" },
    { from: "club", to: "quest", label: "1–N", fromSide: "r", toSide: "l" },
    { from: "quest", to: "task", label: "1–N" },
    { from: "quest", to: "payment", label: "1–N", fromSide: "t", toSide: "t", cy: -12 },
    { from: "payment", to: "refund", label: "1–N", fromSide: "r68", toSide: "l" },
    { from: "payment", to: "purchase", label: "1–1" },
    { from: "coupon", to: "payment", label: "1–N", fromSide: "l", toSide: "r32" },
    { from: "user", to: "level", label: "N–1", fromSide: "l", toSide: "r" },
    { from: "user", to: "uq", label: "1–N" },
    { from: "uq", to: "ut", label: "1–N" },
    { from: "quest", to: "uq", label: "1–N", fromSide: "b", toSide: "t", cy: 212 },
    { from: "task", to: "ut", label: "1–N", fromSide: "b", toSide: "t", cy: 226 },
  ],
};
