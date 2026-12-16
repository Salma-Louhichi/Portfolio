import type { ArchitectureGraph } from "../types";

/* Two programs that share only the database: a Python batch job for the data science
   and an ASP.NET Core API for the business rules. */

export const roleminerArchitecture: ArchitectureGraph = {
  id: "roleminer",
  title: "RoleMiner — system architecture",
  animated: true,
  groups: [
    { id: "g-client", label: "Clients", kind: "client", x: 0, y: 0, w: 648, h: 112 },
    { id: "g-api", label: "API · C# / .NET 10", kind: "gateway", x: 0, y: 168, w: 404, h: 112 },
    { id: "g-miner", label: "Batch job · Python", kind: "service", x: 448, y: 168, w: 200, h: 112 },
    { id: "g-data", label: "Data", kind: "data", x: 224, y: 336, w: 200, h: 112 },
    { id: "g-ext", label: "External", kind: "external", x: 760, y: 168, w: 200, h: 112 },
  ],
  nodes: [
    {
      id: "swagger", label: "Swagger UI", sub: "/swagger", kind: "client", group: "g-client", x: 16, y: 40,
      details: { about: "Interactive documentation, served by the API. It is the only interface: RoleMiner has no screens of its own.", talksTo: ["API"] },
    },
    {
      id: "http", label: "HTTP client", sub: "curl, scripts", kind: "client", group: "g-client", x: 220, y: 40,
      details: { about: "Any program that calls the REST API, such as the end-to-end script that checks the full stack in CI.", talksTo: ["API"] },
    },
    {
      id: "cli", label: "Command line", sub: "generate · mine", kind: "client", group: "g-client", x: 464, y: 40,
      details: { about: "Starts the batch jobs: generate a company, mine its roles, or import a Keycloak realm.", talksTo: ["Miner"] },
    },
    {
      id: "api", label: "API", sub: "ASP.NET Core · :8080", kind: "gateway", group: "g-api", x: 16, y: 40,
      details: {
        about: "Serves users, permissions, proposed roles, rules, violations and reports. Its migrations create and own the database schema.",
        tech: "ASP.NET Core minimal APIs, EF Core",
        talksTo: ["SQL Server", "SodService"],
        points: ["13 endpoints, including the health check", "Errors in the standard ProblemDetails format", "No authentication yet: a local demo only"],
      },
    },
    {
      id: "sod", label: "SodService", sub: "pure C# logic", kind: "service", group: "g-api", x: 220, y: 40,
      details: {
        about: "Decides whether a set of permissions breaks a rule, and validates new rules. It never touches the database, so it is tested on its own.",
        tech: "C#",
        points: ["Rules work in both directions", "The same rules check the proposed roles"],
      },
    },
    {
      id: "miner", label: "Miner", sub: "scikit-learn", kind: "service", group: "g-miner", x: 16, y: 40,
      details: {
        about: "Reads who holds which permission, groups similar users and writes the proposed roles back with their scores.",
        tech: "Python 3.12, Pandas, scikit-learn, SQLAlchemy",
        talksTo: ["SQL Server", "CSV and JSON files"],
        points: ["Jaccard distance, agglomerative clustering", "Tries 4 to 15 roles and keeps the best silhouette score"],
      },
    },
    {
      id: "db", label: "SQL Server 2022", sub: ":1433", kind: "data", group: "g-data", x: 16, y: 40,
      details: {
        about: "The only thing the two programs share. The SodViolations view computes conflicts from the current grants, so it is never out of date.",
        talksTo: ["API", "Miner"],
        points: ["8 tables and 1 view", "Check constraints on severity and risk level"],
      },
    },
    {
      id: "kc", label: "Keycloak export", sub: "realm JSON", kind: "external", group: "g-ext", x: 16, y: 40,
      details: { about: "Users and their roles, exported from an identity server. Tested on a small sample only; roles inherited through groups are not read.", talksTo: ["Miner"] },
    },
  ],
  edges: [
    { from: "swagger", to: "api", label: "REST · JSON", fromSide: "b", toSide: "t" },
    { from: "http", to: "api", fromSide: "b", toSide: "t85" },
    { from: "cli", to: "miner", label: "commands", fromSide: "b", toSide: "t" },
    { from: "api", to: "sod", fromSide: "r", toSide: "l" },
    { from: "api", to: "db", label: "EF Core", both: true, fromSide: "b", toSide: "l" },
    { from: "miner", to: "db", label: "SQLAlchemy", both: true, fromSide: "b", toSide: "r" },
    { from: "kc", to: "miner", label: "JSON file", fromSide: "l", toSide: "r" },
  ],
  sim: {
    title: "Can an accounts payable clerk also approve payments?",
    button: "Replay an access check",
    done: "Done: the request is flagged with 2 conflicts before anything is granted",
    steps: [
      { id: "s1", node: "http", edges: ["http>api"], log: "POST /api/access-requests/check for ERP.payment.approve" },
      { id: "s2", node: "api", after: ["s1"], edges: ["api>db"], log: "The user and the permission both exist (otherwise: 404 ProblemDetails)" },
      { id: "s3", node: "db", after: ["s2"], edges: ["api>db"], log: "Permissions the user already holds (7) and SoD rules (5) loaded" },
      { id: "s4", node: "sod", after: ["s3"], edges: ["api>sod"], log: "Is the requested permission one side of a rule, and does the user hold the other?" },
      { id: "s5", node: "sod", after: ["s4"], log: "2 conflicts: the user already holds ERP.vendor.create and ERP.payment.create" },
      { id: "s6", node: "http", after: ["s5"], edges: ["http>api"], log: "200 · allowed: false, with both rule names. Nothing is written" },
    ],
  },
};

export const roleminerDataModel: ArchitectureGraph = {
  id: "roleminer-data",
  title: "RoleMiner — data model",
  groups: [
    { id: "d-sod", label: "Separation of duties", kind: "client", x: 0, y: 0, w: 200, h: 222 },
    { id: "d-access", label: "Access today", kind: "service", x: 280, y: 0, w: 200, h: 222 },
    { id: "d-mining", label: "Role mining", kind: "service", x: 560, y: 0, w: 200, h: 222 },
  ],
  nodes: [
    { id: "violation", label: "SodViolations", sub: "SQL view", kind: "entity", group: "d-sod", x: 16, y: 40, details: { about: "Every user who holds both sides of a rule. A view, not a table, so it always reflects the current grants." } },
    { id: "rule", label: "SodRule", sub: "side A · side B", kind: "entity", group: "d-sod", x: 16, y: 150, details: { about: "Two permissions that one person should not hold together, with a severity. The two sides must differ, and the same pair is refused in either order." } },
    { id: "user", label: "User", sub: "department · job", kind: "entity", group: "d-access", x: 16, y: 40, details: { about: "A person and their job. For generated data, the true role is stored too, and used only to score the mining." } },
    { id: "permission", label: "Permission", sub: "code · risk 1–3", kind: "entity", group: "d-access", x: 16, y: 150, details: { about: "One right in one application, for example ERP.payment.approve. Users hold permissions through UserPermissions, with the grant date." } },
    { id: "run", label: "MiningRun", sub: "settings · scores", kind: "entity", group: "d-mining", x: 16, y: 40, details: { about: "One execution of the mining: its settings, the number of roles, the coverage and the scores." } },
    { id: "role", label: "CandidateRole", sub: "members", kind: "entity", group: "d-mining", x: 16, y: 150, details: { about: "A proposed role, with its members and permissions. Support is the share of members who hold each permission.", points: ["A person still has to approve it"] } },
  ],
  edges: [
    { from: "user", to: "permission", label: "N–N", fromSide: "b", toSide: "t" },
    { from: "permission", to: "rule", label: "1–N ×2", fromSide: "l", toSide: "r" },
    { from: "rule", to: "violation", label: "1–N", fromSide: "t", toSide: "b" },
    { from: "user", to: "violation", label: "1–N", fromSide: "l", toSide: "r" },
    { from: "run", to: "role", label: "1–N", fromSide: "b", toSide: "t" },
    { from: "role", to: "permission", label: "N–N", fromSide: "l", toSide: "r" },
    { from: "role", to: "user", label: "N–N", fromSide: "l15", toSide: "r", cx: 520 },
  ],
};
