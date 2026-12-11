import type { ArchitectureGraph } from "../types";

/* PostgreSQL is both the state store and the work queue. Agents reach their tools
   only through MCP servers, and generated tests only run in the sandbox (red). */

export const prooflineArchitecture: ArchitectureGraph = {
  id: "proofline",
  title: "Proofline — system architecture",
  animated: true,
  groups: [
    { id: "g-data", label: "Data", kind: "data", x: 0, y: 152, w: 200, h: 384 },
    { id: "g-client", label: "Clients", kind: "client", x: 240, y: 0, w: 812, h: 112 },
    { id: "g-gateway", label: "Web process · no model key, no Docker access", kind: "gateway", x: 240, y: 152, w: 812, h: 112 },
    { id: "g-services", label: "Worker and its tools · MCP over stdio", kind: "service", x: 240, y: 304, w: 812, h: 232 },
    { id: "g-run", label: "Test run · isolated", kind: "sandbox", x: 240, y: 576, w: 812, h: 112 },
    { id: "g-ext", label: "External", kind: "external", x: 1092, y: 0, w: 200, h: 536 },
  ],
  nodes: [
    {
      id: "ci", label: "GitHub Action / CI", sub: "API key", kind: "client", group: "g-client", x: 118, y: 40,
      details: {
        about: "Starts a run on a pull request or after a deploy, then reports back with a check and one comment kept up to date.",
        talksTo: ["API (REST)"],
        points: ["An API key can start and read runs, but cannot approve anything"],
      },
    },
    {
      id: "browser", label: "Reviewer's browser", sub: "HTMX pages", kind: "client", group: "g-client", x: 526, y: 40,
      details: {
        about: "Where people read the evidence, edit a bug report, then approve or reject it.",
        talksTo: ["API and web app", "Identity provider"],
        points: ["Light and dark themes", "Public pages in English, French, German and Arabic"],
      },
    },
    {
      id: "api", label: "API & web app", sub: "FastAPI · :8080", kind: "gateway", group: "g-gateway", x: 322, y: 40,
      details: {
        about: "Serves the pages and the REST API, handles sign-in and roles, and signs approvals. It has no model key and no Docker access.",
        tech: "FastAPI, Jinja2, HTMX, SQLAlchemy",
        talksTo: ["PostgreSQL", "Browser", "CI"],
        points: ["Four roles: owner, admin, reviewer, viewer", "Approvals signed with Ed25519 over the exact title and text"],
      },
    },
    {
      id: "pg", label: "PostgreSQL", sub: ":5432 · work queue", kind: "data", group: "g-data", x: 16, y: 40,
      details: {
        about: "Runs, reports, organizations and the audit log. It is also the work queue, so there is no message broker to run.",
        tech: "PostgreSQL 17 with pgvector locally, 16 on Azure; Alembic",
        talksTo: ["API", "Worker"],
        points: ["Row-level security keeps each organization's rows apart", "The application can add audit entries, not change or delete them"],
      },
    },
    {
      id: "search", label: "Azure AI Search", sub: "hybrid index", kind: "data", group: "g-data", x: 16, y: 312,
      details: {
        about: "Finds the user stories and API operations that matter for a test: keyword (BM25) and vector results, merged with reciprocal rank fusion.",
        talksTo: ["Worker"],
      },
    },
    {
      id: "worker", label: "Worker", sub: "6 AI agents", kind: "service", group: "g-services", x: 322, y: 40,
      details: {
        about: "Claims runs and drives them step by step: plan, explore, write, run, triage, report. Each step can resume after a crash.",
        tech: "Python 3.12, asyncio",
        talksTo: ["PostgreSQL", "Azure OpenAI", "MCP servers"],
        points: ["Code decides what it can prove (flaky tests, invented endpoints) before any model is asked", "A cost limit per run, $1.50 by default"],
      },
    },
    {
      id: "specs", label: "specs-mcp", sub: "MCP server", kind: "service", group: "g-services", x: 16, y: 160,
      details: { about: "Lets an agent search the stories and the operations of the OpenAPI document.", talksTo: ["Exported search index"] },
    },
    {
      id: "pw", label: "Playwright MCP", sub: "Docker only", kind: "service", group: "g-services", x: 220, y: 160,
      details: { about: "Lets the Explorer agent browse the application and build a site map. It needs Docker, so this step is off on Azure.", talksTo: ["Application under test"] },
    },
    {
      id: "runnermcp", label: "runner-mcp", sub: "MCP server", kind: "service", group: "g-services", x: 424, y: 160,
      details: { about: "Writes the test files and starts sandboxed executions.", talksTo: ["Docker, or the Azure runner job"] },
    },
    {
      id: "trackermcp", label: "tracker-mcp", sub: "checks signatures", kind: "service", group: "g-services", x: 628, y: 160,
      details: { about: "Files issues and opens the test pull request, but only with a valid signed approval. Content changed after the approval is refused.", talksTo: ["GitHub", "Jira", "Linear"] },
    },
    {
      id: "app", label: "App under test", sub: "ShopLite · :8000", kind: "service", group: "g-run", x: 220, y: 40,
      details: { about: "The application being checked. ShopLite, a small sample shop, is the benchmark target: 20 bugs were planted in it.", tech: "FastAPI" },
    },
    {
      id: "runner", label: "Test runner", sub: "pytest + Playwright", kind: "sandbox", group: "g-run", x: 424, y: 40,
      details: {
        about: "Runs one batch of AI-written tests in isolation and records every HTTP request, with secrets masked.",
        tech: "pytest, httpx, Playwright",
        talksTo: ["Application under test"],
        points: ["Locally: a non-root, read-only Docker container that reaches only the application under test", "On Azure: a separate Container Apps Job that fetches its tests with a one-time token; isolation is weaker than in local Docker"],
      },
    },
    {
      id: "idp", label: "Identity provider", sub: "OpenID Connect", kind: "external", group: "g-ext", x: 16, y: 40,
      details: { about: "Company sign-in. The deployment pins the provider's public keys, so the server never has to call it and the Azure network stays closed.", tech: "Auth0 in the deployment" },
    },
    {
      id: "otel", label: "Telemetry", sub: "OpenTelemetry", kind: "external", group: "g-ext", x: 16, y: 192,
      details: { about: "Traces of every step, with tokens and cost per agent.", tech: "OpenTelemetry to Jaeger or Application Insights", talksTo: ["API", "Worker"] },
    },
    {
      id: "aoai", label: "Azure OpenAI", sub: "gpt-5-mini", kind: "external", group: "g-ext", x: 16, y: 344,
      details: { about: "The model behind the agents: planning, writing, triage and reports.", talksTo: ["Worker"] },
    },
    {
      id: "trackers", label: "Issue trackers", sub: "GitHub, Jira, Linear", kind: "external", group: "g-ext", x: 16, y: 464,
      details: { about: "Approved bugs become issues here. Each project's token is encrypted with AES-256-GCM.", talksTo: ["tracker-mcp"] },
    },
  ],
  edges: [
    { from: "ci", to: "api", label: "REST · API key", fromSide: "b", toSide: "t32" },
    { from: "browser", to: "api", label: "HTTPS · HTMX", both: true, fromSide: "b", toSide: "t68" },
    { from: "browser", to: "idp", label: "OpenID Connect", fromSide: "r", toSide: "l" },
    { from: "api", to: "pg", label: "SQL", fromSide: "l", toSide: "r" },
    { from: "api", to: "otel", label: "traces", fromSide: "r", toSide: "l" },
    { from: "worker", to: "pg", label: "SQL · lease, heartbeat", both: true, fromSide: "l15", toSide: "b" },
    { from: "worker", to: "search", label: "HTTPS", fromSide: "l85", toSide: "t" },
    { from: "worker", to: "otel", label: "traces", fromSide: "r15", toSide: "l85", cx: 1070 },
    { from: "worker", to: "aoai", label: "HTTPS", fromSide: "r68", toSide: "l" },
    { from: "worker", to: "specs", label: "MCP", fromSide: "b15", toSide: "t", cy: 420 },
    { from: "worker", to: "pw", label: "MCP", fromSide: "b32", toSide: "t", cy: 438 },
    { from: "worker", to: "runnermcp", label: "MCP", fromSide: "b68", toSide: "t", cy: 438 },
    { from: "worker", to: "trackermcp", label: "MCP", fromSide: "b85", toSide: "t", cy: 420 },
    { from: "pw", to: "app", label: "HTTP", fromSide: "b", toSide: "t" },
    { from: "runnermcp", to: "runner", label: "docker run · Azure job", fromSide: "b", toSide: "t" },
    { from: "runner", to: "app", fromSide: "l", toSide: "r" },
    { from: "trackermcp", to: "trackers", label: "HTTPS", fromSide: "r", toSide: "l" },
  ],
  sim: {
    title: "A reviewer approves a bug report",
    button: "Replay an approval",
    done: "Done: the issue holds exactly what the reviewer signed, and the decision is in the audit log",
    steps: [
      { id: "s1", node: "browser", edges: ["browser>api"], log: "“Approve and file” → POST /review/{run_id}/bugs/{bug_id} with the edited title and text" },
      { id: "s2", node: "api", after: ["s1"], log: "Session, reviewer role, request origin and organization checked" },
      { id: "s3", node: "api", after: ["s2"], log: "Title and text hashed with SHA-256 · approval signed with Ed25519" },
      { id: "s4", node: "pg", after: ["s3"], edges: ["api>pg"], log: "Approval stored in approvals · decision added to audit_events" },
      { id: "s5", node: "browser", after: ["s4"], edges: ["browser>api"], log: "Only the updated bug card comes back; HTMX swaps it into the page" },
      { id: "s6", node: "worker", after: ["s5"], edges: ["worker>pg"], log: "Every item decided → the run moves to publishing, claimed with one conditional SQL UPDATE" },
      { id: "s7", node: "trackermcp", after: ["s6"], edges: ["worker>trackermcp"], log: "Signature checked with the public key; changed content would be refused" },
      { id: "s8", node: "trackers", after: ["s7"], edges: ["trackermcp>trackers"], log: "Issue created in GitHub, Jira or Linear", ms: [900, 1200] },
      { id: "s9", node: "pg", after: ["s8"], edges: ["worker>pg"], log: "Issue URL saved in bug_reports" },
      { id: "s10", node: "browser", after: ["s9"], edges: ["browser>api"], log: "The open page checks for news every 5 seconds and shows the link" },
    ],
  },
};

export const prooflineDataModel: ArchitectureGraph = {
  id: "proofline-data",
  title: "Proofline — data model",
  groups: [
    { id: "d-org", label: "Organization", kind: "client", x: 0, y: 0, w: 416, h: 290 },
    { id: "d-run", label: "Projects & runs", kind: "service", x: 456, y: 0, w: 200, h: 290 },
    { id: "d-res", label: "Results & decisions", kind: "service", x: 696, y: 0, w: 416, h: 290 },
  ],
  nodes: [
    { id: "user", label: "User", sub: "4 roles", kind: "entity", group: "d-org", x: 16, y: 130, details: { about: "A person signed in through the identity provider. A membership links them to each organization with a role: owner, admin, reviewer or viewer." } },
    { id: "key", label: "API key", sub: "stored as a hash", kind: "entity", group: "d-org", x: 232, y: 40, details: { about: "Lets CI start and read runs. Shown once, stored as a hash, revocable." } },
    { id: "org", label: "Organization", sub: "org_id everywhere", kind: "entity", group: "d-org", x: 232, y: 130, details: { about: "One customer. Customer rows carry its id, and PostgreSQL row-level security checks it again behind the application's own filter.", points: ["Requests start with access to no organization", "A query that forgets its filter returns no rows"] } },
    { id: "audit", label: "Audit event", sub: "append-only", kind: "entity", group: "d-org", x: 232, y: 220, details: { about: "Who did what and when: sign-ins, members, keys, runs and every decision. Exported as CSV or JSON." } },
    { id: "project", label: "Project", sub: "stories + OpenAPI", kind: "entity", group: "d-run", x: 16, y: 130, details: { about: "An application to test: its base URL, user stories, OpenAPI document, test access and schedule." } },
    { id: "run", label: "Run", sub: "state · cost", kind: "entity", group: "d-run", x: 16, y: 220, details: { about: "One execution of the pipeline. It keeps a frozen copy of the project's configuration, so later edits do not change it." } },
    { id: "file", label: "Test file", sub: "pytest", kind: "entity", group: "d-res", x: 16, y: 40, details: { about: "A generated test module. Stories that did not change keep the files of the previous run." } },
    { id: "failure", label: "Failure", sub: "verdict · reruns", kind: "entity", group: "d-res", x: 16, y: 130, details: { about: "A failed test with its reruns, its recorded requests and a verdict: product bug, broken test, flaky or environment." } },
    { id: "approval", label: "Approval", sub: "Ed25519 signature", kind: "entity", group: "d-res", x: 16, y: 220, details: { about: "A signed decision over the SHA-256 of the exact content." } },
    { id: "bug", label: "Bug report", sub: "story · criterion", kind: "entity", group: "d-res", x: 232, y: 130, details: { about: "A drafted report linked to a user story and an acceptance criterion, with its evidence and, once filed, the issue URL." } },
  ],
  edges: [
    { from: "user", to: "org", label: "N–N", fromSide: "r", toSide: "l" },
    { from: "org", to: "key", label: "1–N", fromSide: "t", toSide: "b" },
    { from: "org", to: "audit", label: "1–N", fromSide: "b", toSide: "t" },
    { from: "org", to: "project", label: "1–N", fromSide: "r", toSide: "l" },
    { from: "project", to: "run", label: "1–N", fromSide: "b", toSide: "t" },
    { from: "run", to: "file", label: "1–N", fromSide: "r15", toSide: "l", cx: 668 },
    { from: "run", to: "failure", label: "1–N", fromSide: "r32", toSide: "l", cx: 686 },
    { from: "run", to: "approval", label: "1–N", fromSide: "r68", toSide: "l68" },
    { from: "failure", to: "bug", label: "1–N", fromSide: "r", toSide: "l" },
  ],
};
