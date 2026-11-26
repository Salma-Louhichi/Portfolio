# Project brief prompt

Copy everything below the line into an AI (Claude, ChatGPT…) **together with the project**: the repo link, a zip of the code, the README, your report, or a few screenshots. Use one conversation per project. Save each answer as `<project-id>.md` (for example `talentyz.md`) and give the files back to Claude Code to fill in the portfolio.

---

You are a senior software engineer and a technical recruiter helping me write the case study page for one of my projects in my developer portfolio. I am **Salma Louhichi**, a software engineering student at ESPRIT (Tunisia) looking for an end-of-studies internship (PFE). Recruiters and engineering leads will read this page in about 60 seconds. It must show what I built, how it is engineered, and what I personally did.

Read the whole project I give you: code, README, configs, docker files, CI, database schemas and any report or screenshots. Then answer **using exactly the template below**: same headings, same order, nothing before or after it.

## Rules
- **Do not invent anything.** Every claim must come from the material I gave you. If something is useful but you cannot confirm it (a metric, a team size, a date), write it as `[TO CONFIRM: …]` so I can fill it in or delete it.
- Do not use filler such as "cutting-edge", "seamless", "robust", "leveraging" or "passionate". Write concrete, short and specific sentences, with numbers wherever they exist (count of services, endpoints, entities, tests, languages, users…).
- Write in the first person ("I designed…"). Use "we" only for teamwork, and always state what *I* did.
- Base the architecture on the real code: real service names, real ports or queues, real databases and real external APIs.
- Use English for everything except the fields marked **FR**, which must be in French.

## Template

```
# <Project name>

## 1. Identity
- id: <kebab-case, e.g. alzcare>
- title: <name>
- tagline_en: <one sentence, max 110 characters: what it is + the key tech>
- tagline_fr: <the same in French>
- type: <Professional | Academic | Side Project | Freelance>
- context: <company / school / personal, and why the project existed>
- period: <Month YYYY – Month YYYY>
- team: <solo, or N people + my role in the team>
- my_role: <e.g. Full-stack developer, Back-end lead>
- status: <In production | Delivered | Prototype | In progress>
- links: <live URL / GitHub / demo video, or "none">
- stack: <comma-separated list, max 12 items, most important first>

## 2. The 30-second summary
<3 sentences: the problem, what I built, the result or impact.>

## 3. Key numbers
<3 to 5 lines "value — label", e.g. "9 — NestJS microservices", "3 — languages incl. Arabic RTL". Only real numbers, or [TO CONFIRM].>

## 4. The problem
<Who suffers, what was wrong before, and why it mattered. 1 short paragraph.>

## 5. What I built (features)
<4 to 6 features. For each one: a bold name, 1–2 sentences on what the user can do, and the technical point behind it.>

## 6. Architecture
### 6.1 Overview
<1 paragraph: architectural style (monolith, microservices, MVC, event-driven…) and why.>

### 6.2 Components
| Component | Technology | Responsibility | Talks to |
|---|---|---|---|
<one row per service / app / database / queue / external API>

### 6.3 Diagram
<A Mermaid "flowchart LR" diagram of the real components, grouped with subgraphs (Clients, Gateway, Services, Data, External). Label each arrow with the protocol: REST, gRPC, Kafka topic, WebSocket, SQL…>

### 6.4 A request, step by step
<Follow ONE important user action from click to database and back, in 4–7 numbered steps.>

### 6.5 Data model
<The main entities and their relations, in 3–8 lines (e.g. "Workspace 1–N Member"). Mention multi-tenancy, indexing or anything notable.>

## 7. Technical challenges
<2 or 3 challenges. For each one:
**Challenge:** the hard problem
**Approach:** what I tried and chose, and why (the trade-offs)
**Result:** what it achieved, with a number if possible>

## 8. Quality, security and DevOps
<Bullets: tests (type and count), CI/CD, Docker, environments, auth, roles and permissions, validation, logging and monitoring, i18n, accessibility. Only include what actually exists.>

## 9. What I learned / what I would improve
<2 bullets learned, 2 bullets I would do next. Honest, not generic.>

## 10. Screens to design (3 pages)
Describe the 3 most impressive screens of this app, in enough detail that a designer can redraw them pixel by pixel WITHOUT seeing the app. Use the real features, entities and wording found in the code (route names, components, labels, enums, seed data). For each page:

### Page <n> — <page name>
- route: <e.g. /dashboard/doctor>
- user: <which role is looking at it>
- caption_en: <one-line caption for the gallery, max 120 characters>
- purpose: <what the user achieves here>
- brand: <app name and logo idea, primary color hex, secondary color hex, font, light or dark theme, border radius, overall mood>
- layout: <viewport 1440×900; the regions with their approximate widths and heights>
- sidebar / navigation: <the exact items in order with an icon name (lucide icon names), the active item, a group label, the user block at the bottom (name, role, avatar)>
- top bar: <breadcrumb or title, search, notifications, language, profile, action buttons>
- content, top to bottom, left to right: for EVERY block give:
    - the block type (KPI cards, table, chart, form, kanban, timeline, map, chat, detail panel…)
    - its title
    - its exact data: realistic values, names, dates, statuses and badges with colors. For a table, give the columns plus 5–8 rows; for a chart, the type, axis labels and the series values; for KPIs, the value, label and trend.
- states and details: <hover or selected item, a toast or modal if it is relevant, empty or error states, badges, avatars, tooltips>
- why this screen impresses: <1 sentence: which engineering skill it shows>

Use realistic data that fits the domain and the country (Tunisian/French names where it makes sense). Make the 3 pages clearly different (e.g. a dashboard, a list or table, and a detail or workflow screen).
```

Before answering, check that every section is filled, that nothing is invented without a `[TO CONFIRM]` mark, and that the Mermaid diagram only contains components that exist in the code.
