import type { ArchitectureGraph } from "../types";

/* The sandbox (red, locked) is the only place untrusted code runs, and only the
   worker can reach it. */

export const patchproofArchitecture: ArchitectureGraph = {
  id: "patchproof",
  title: "PatchProof — system architecture",
  animated: true,
  groups: [
    { id: "g-client", label: "Client", kind: "client", x: 0, y: 0, w: 1000, h: 112 },
    { id: "g-gateway", label: "Gateway · only entry point for the browser", kind: "gateway", x: 0, y: 152, w: 1000, h: 112 },
    { id: "g-services", label: "Services · same Python package, 2 start commands", kind: "service", x: 0, y: 304, w: 1000, h: 112 },
    { id: "g-data", label: "Data", kind: "data", x: 0, y: 456, w: 1000, h: 112 },
    { id: "g-ext", label: "External", kind: "external", x: 1040, y: 152, w: 200, h: 264 },
  ],
  nodes: [
    {
      id: "web", label: "Web UI", sub: "React 19 + Vite", kind: "client", group: "g-client", x: 416, y: 40,
      details: {
        about: "Import projects, follow the agents live, review fixes, read reports and administer the platform. A public landing page, a split-screen sign-in and a light / dark theme.",
        tech: "React 19, TypeScript, Vite",
        talksTo: ["API (REST + WebSocket)"],
        points: ["English, French and Arabic (mirrored right-to-left layout), 300+ keys each, typed so a missing key fails the build", "Reloads the step history and reconnects the WebSocket with backoff (1 to 10 s)"],
      },
    },
    {
      id: "api", label: "API", sub: "FastAPI · :8000", kind: "gateway", group: "g-gateway", x: 416, y: 40,
      details: {
        about: "Auth (JWT), projects, analyses, reports, delivery and the WebSocket relay. Routes are loaded automatically from each module's routes.py, so a new module plugs in without touching the core.",
        tech: "FastAPI, uvicorn, SQLAlchemy 2, Pydantic",
        talksTo: ["PostgreSQL", "Redis", "GitHub"],
        points: ["33 REST endpoints + 1 WebSocket", "Errors as {detail, code} with machine-readable codes", "In production, refuses to start with a short or default JWT secret"],
      },
    },
    {
      id: "sandbox", label: "Sandbox", sub: "1 per analysis", kind: "sandbox", group: "g-services", x: 316, y: 40,
      details: {
        about: "The only place project code runs. One container per analysis: files are copied in as a tar archive, and the network is detached before any project code runs. pytest, Bandit and Semgrep run inside.",
        points: ["2 GB RAM, 120 s per command, 256 PIDs", "Non-root user, cap_drop=ALL, no-new-privileges, read-only root filesystem"],
        tech: "Docker (patchproof-sandbox image)",
        talksTo: ["Worker only (Docker API)"],
      },
    },
    {
      id: "worker", label: "Analysis worker", sub: "RQ · agents", kind: "service", group: "g-services", x: 716, y: 40,
      details: {
        about: "Runs the orchestrator and the Attacker / Defender loops: a hand-written tool-calling loop (172 lines, no LangChain), 3 attempts and 30 tool calls per alert, every answer validated against a Pydantic schema.",
        points: ["Only the Attacker can write tests; only the Defender can apply a diff, and never under tests/", "The only service that mounts docker.sock"],
        tech: "Python 3.12, RQ",
        talksTo: ["Redis", "PostgreSQL", "Sandbox", "OpenRouter"],
      },
    },
    {
      id: "pg", label: "PostgreSQL 16", sub: ":5432", kind: "data", group: "g-data", x: 516, y: 40,
      details: { about: "Users, projects, analyses, alerts, proof tests, fixes and the trace of every agent step.", tech: "PostgreSQL 16, SQLAlchemy 2, psycopg", talksTo: ["API", "Worker"] },
    },
    {
      id: "redis", label: "Redis 7", sub: "queue + pub/sub", kind: "data", group: "g-data", x: 776, y: 40,
      details: { about: "The RQ queue “analyses” for long jobs, and the pub/sub channel analyse:{id} that carries each step from the worker to the API.", talksTo: ["API", "Worker"] },
    },
    {
      id: "github", label: "GitHub", sub: "clone · OAuth · PRs", kind: "external", group: "g-ext", x: 16, y: 40,
      details: { about: "Source repositories (git clone --depth 1, hooks disabled), OAuth login with the public_repo scope, and pull requests with the accepted fixes. Tokens are stored Fernet-encrypted.", talksTo: ["API"] },
    },
    {
      id: "openrouter", label: "OpenRouter", sub: "Claude Sonnet / Haiku", kind: "external", group: "g-ext", x: 16, y: 192,
      details: {
        about: "The LLM behind both agents, through an OpenAI-compatible API with function calling.",
        points: ["Secrets, emails, phones and keys are masked before every call", "60 s timeout, 3 retries (1 s, 4 s, 16 s), 400,000-token budget per analysis"],
        talksTo: ["Worker"],
      },
    },
  ],
  edges: [
    { from: "web", to: "api", label: "REST /api/* · JWT", fromSide: "b32", toSide: "t32" },
    { from: "api", to: "web", label: "WebSocket · live steps", fromSide: "r", toSide: "r" },
    { from: "api", to: "github", label: "HTTPS", fromSide: "r32", toSide: "l" },
    { from: "api", to: "redis", label: "enqueue · subscribe", both: true, fromSide: "r68", toSide: "r" },
    { from: "api", to: "pg", label: "SQL", fromSide: "b68", toSide: "t15" },
    { from: "worker", to: "sandbox", label: "Docker API · tar, exec", fromSide: "l", toSide: "r" },
    { from: "worker", to: "openrouter", label: "function calling", fromSide: "r", toSide: "l" },
    { from: "worker", to: "redis", label: "job · publish", both: true, fromSide: "b85", toSide: "t" },
    { from: "worker", to: "pg", label: "SQL", fromSide: "b15", toSide: "r" },
  ],
  sim: {
    title: "An analysis, from launch to a validated fix",
    button: "Replay an analysis",
    done: "Done: fixes are accepted by tests, not by the LLM, and the browser saw every step live",
    steps: [
      { id: "s1", node: "web", edges: ["web>api"], log: "“Analyser” → POST /api/analyses with the Bearer JWT" },
      { id: "s2", node: "api", after: ["s1"], edges: ["api>pg", "api>redis"], log: "Analysis saved · job lancer_analyse enqueued on the “analyses” queue" },
      { id: "s3", node: "worker", after: ["s2"], edges: ["worker>redis"], log: "Worker picks up the job" },
      { id: "s4", node: "sandbox", after: ["s3"], edges: ["worker>sandbox"], log: "New container · files copied as tar · network detached · Bandit + Semgrep run", ms: [1000, 1300] },
      { id: "s5", node: "pg", after: ["s4"], edges: ["worker>pg"], log: "Alerts normalized, merged, filtered to 4 CWE families, prioritized and saved" },
      { id: "s6", node: "openrouter", after: ["s5"], edges: ["worker>openrouter"], log: "Attacker (secrets masked) writes a pytest proof with ecrire_test", ms: [1000, 1300] },
      { id: "s7", node: "sandbox", after: ["s6"], edges: ["worker>sandbox"], log: "Proof test passes → alert confirmed (demo: SQL injection proved in 15 steps, 17 s, $0.08)" },
      { id: "s8", node: "openrouter", after: ["s7"], edges: ["worker>openrouter"], log: "Defender proposes a minimal diff with appliquer_diff (changes under tests/ are refused)", ms: [1000, 1300] },
      { id: "s9", node: "sandbox", after: ["s8"], edges: ["worker>sandbox"], log: "valider_correctif: proof must now fail · existing tests must pass · scanners must stop reporting the alert", ms: [1000, 1300] },
      { id: "s10", node: "redis", after: ["s9"], edges: ["worker>redis"], log: "Each step published on analyse:{id} as it happens" },
      { id: "s11", node: "api", after: ["s10"], edges: ["api>redis"], log: "API subscribed to the channel, relays the steps" },
      { id: "s12", node: "web", after: ["s11"], edges: ["api>web"], log: "WebSocket → live console and alert path: Détectée → Attaquant → Défenseur → Corrigée" },
    ],
  },
};

export const patchproofDataModel: ArchitectureGraph = {
  id: "patchproof-data",
  title: "PatchProof — data model",
  groups: [
    { id: "d-m1", label: "Accounts & projects", kind: "client", x: 0, y: 0, w: 200, h: 290 },
    { id: "d-ana", label: "Analyses", kind: "service", x: 240, y: 0, w: 200, h: 290 },
    { id: "d-fail", label: "Vulnerabilities & fixes", kind: "service", x: 480, y: 0, w: 400, h: 290 },
  ],
  nodes: [
    { id: "user", label: "Utilisateur", sub: "3 roles", kind: "entity", group: "d-m1", x: 16, y: 40, details: { about: "developpeur < responsable_securite < administrateur. The first account becomes administrator.", points: ["bcrypt password, 12-hour JWT", "GitHub token stored Fernet-encrypted"] } },
    { id: "projet", label: "Projet", sub: "flask or fastapi", kind: "entity", group: "d-m1", x: 16, y: 130, details: { about: "An imported project: source (GitHub or ZIP), detected framework, test command, line count and commit SHA." } },
    { id: "params", label: "ParametresAdmin", sub: "single row", kind: "entity", group: "d-m1", x: 16, y: 220, details: { about: "Agent limits and models, initialized from .env and editable by admins." } },
    { id: "etape", label: "EtapeAgent", sub: "agent trace", kind: "entity", group: "d-ana", x: 16, y: 40, details: { about: "Trace of every LLM call and tool call (results truncated to 4,000 characters), streamed live over WebSocket." } },
    { id: "analyse", label: "Analyse", sub: "tokens · cost", kind: "entity", group: "d-ana", x: 16, y: 130, details: { about: "One run: tokens used, estimated cost and a copy of the limits at launch. Cascade-deleted with its project." } },
    { id: "faille", label: "Faille", sub: "CWE · severity", kind: "entity", group: "d-fail", x: 16, y: 130, details: { about: "One alert: CWE, family, severity, whether a web route can reach it, priority, excluded flag and state." } },
    { id: "preuve", label: "TestPreuve", sub: "proof test", kind: "entity", group: "d-fail", x: 216, y: 40, details: { about: "The proof test that reproduces the vulnerability (0 or 1 per alert)." } },
    { id: "correctif", label: "Correctif", sub: "1 row per attempt", kind: "entity", group: "d-fail", x: 216, y: 220, details: { about: "One Defender attempt with its diff, the validation result as JSON and a decision: en_attente, accepte or rejete." } },
  ],
  edges: [
    { from: "user", to: "projet", label: "1–N" },
    { from: "projet", to: "analyse", label: "1–N", fromSide: "r", toSide: "l" },
    { from: "analyse", to: "etape", label: "1–N" },
    { from: "analyse", to: "faille", label: "1–N", fromSide: "r", toSide: "l" },
    { from: "faille", to: "preuve", label: "0..1", fromSide: "r32", toSide: "l" },
    { from: "faille", to: "correctif", label: "1–N", fromSide: "r68", toSide: "l" },
  ],
};
