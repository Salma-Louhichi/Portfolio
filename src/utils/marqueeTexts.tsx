import Image from "next/image";

type Level = "Expert" | "Highly advanced" | "Advanced" | "Intermediate";

export type StackItem = {
  Icon: React.ReactNode;
  CustomIcon: (width?: number, height?: number) => React.ReactNode;
  text: string;
  level: Level;
};

/** URL-safe id of a stack item, e.g. "TanStack Query" → "tanstack-query" (used for /#skill-<id> links) */
export const skillId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** `slug` → /images/my-stack/<slug>.png; a slug with an extension stays in that folder; a "/..." path is used as is */
const iconSrc = (slug: string) =>
  slug.startsWith("/")
    ? slug
    : `/images/my-stack/${slug.includes(".") ? slug : `${slug}.png`}`;

/** One image for both themes, or a `{ light, dark }` pair for logos that need contrast swapping */
type IconSource = string | { light: string; dark: string };

const imageItem = (
  slug: IconSource,
  text: string,
  level: Level,
  defaultWidth = 30,
  defaultHeight = 8,
): StackItem => {
  const img = (src: string, width: number, height: number, className = "") => (
    <Image
      width={width}
      height={height}
      src={iconSrc(src)}
      alt={text}
      className={`!p-0 scale-75 md:scale-100 ${className}`}
    />
  );
  const render = (width = defaultWidth, height = defaultHeight) =>
    typeof slug === "string" ? (
      img(slug, width, height)
    ) : (
      <>
        {img(slug.light, width, height, "dark:hidden")}
        {img(slug.dark, width, height, "hidden dark:block")}
      </>
    );
  return { Icon: render(), CustomIcon: render, text, level };
};

const emojiItem = (emoji: string, text: string, level: Level): StackItem => ({
  Icon: emoji,
  CustomIcon: () => <span className="text-xl">{emoji}</span>,
  text,
  level,
});

// Home page marquee — ordered by importance
export const marqueeTexts: StackItem[] = [
  imageItem("reactjs", "React.js", "Expert", 40, 10),
  imageItem(
    { light: "next-light.svg", dark: "next-dark.svg" },
    "Next.js",
    "Expert",
  ),
  imageItem("nestjs.svg", "NestJS", "Expert"),
  imageItem("nodejs", "Node.js", "Expert"),
  imageItem("spring.svg", "Spring Boot", "Highly advanced"),
  imageItem("angular.svg", "Angular", "Highly advanced"),
  imageItem("flutter.svg", "Flutter", "Advanced"),
  imageItem(
    { light: "apachekafka.svg", dark: "apachekafka-dark.svg" },
    "Kafka",
    "Highly advanced",
  ),
  imageItem("docker", "Docker", "Highly advanced"),
  imageItem("claude.svg", "Claude API", "Highly advanced"),
  imageItem("fastapi.svg", "FastAPI", "Highly advanced"),
];

// "My stack" sheet — ordered by importance
export const marqueeTextsExpanded: StackItem[] = [
  // Languages
  imageItem("typescript.svg", "TypeScript", "Expert"),
  imageItem("javascript.svg", "JavaScript", "Expert"),
  imageItem("java.svg", "Java", "Highly advanced"),
  imageItem("python", "Python", "Highly advanced"),
  imageItem("dart.svg", "Dart", "Advanced"),
  // Frontend & mobile
  imageItem("reactjs", "React.js", "Expert", 40, 10),
  imageItem(
    { light: "next-light.svg", dark: "next-dark.svg" },
    "Next.js",
    "Expert",
  ),
  imageItem("angular.svg", "Angular", "Highly advanced"),
  imageItem("flutter.svg", "Flutter", "Advanced"),
  imageItem("tailwindcss.svg", "Tailwind", "Highly advanced"),
  imageItem({ light: "threejs-light.svg", dark: "threejs-dark.svg" }, "Three.js", "Advanced"),
  imageItem("vite.svg", "Vite", "Advanced"),
  imageItem({ light: "webrtc-light.svg", dark: "webrtc-dark.svg" }, "WebRTC", "Advanced"),
  imageItem({ light: "htmx-light.svg", dark: "htmx-dark.svg" }, "HTMX", "Advanced"),
  imageItem("redux.svg", "Redux Toolkit", "Advanced"),
  imageItem("tanstack.svg", "TanStack Query", "Advanced"),
  // Backend
  imageItem("nodejs", "Node.js", "Expert"),
  imageItem("nestjs.svg", "NestJS", "Expert"),
  imageItem("expressjs", "Express", "Expert"),
  imageItem("spring.svg", "Spring Boot", "Highly advanced"),
  imageItem("fastapi.svg", "FastAPI", "Highly advanced"),
  imageItem(
    { light: "symfony.svg", dark: "symfony-dark.svg" },
    "Symfony",
    "Advanced",
  ),
  imageItem("spring.svg", "Spring Cloud", "Advanced"),
  imageItem({ light: "socketio-light.svg", dark: "socketio-dark.svg" }, "Socket.IO", "Advanced"),
  imageItem({ light: "sqlalchemy-light.svg", dark: "sqlalchemy-dark.svg" }, "SQLAlchemy", "Advanced"),
  imageItem("prisma.png", "Prisma", "Advanced"),
  imageItem({ light: "keycloak-light.svg", dark: "keycloak-dark.svg" }, "Keycloak", "Advanced"),
  // Databases & messaging
  imageItem("mongodb.svg", "MongoDB", "Expert"),
  imageItem("postgresql", "PostgreSQL", "Highly advanced"),
  imageItem("mysql", "MySQL", "Highly advanced"),
  imageItem("redis.svg", "Redis", "Highly advanced"),
  imageItem(
    { light: "apachekafka.svg", dark: "apachekafka-dark.svg" },
    "Kafka",
    "Highly advanced",
  ),
  imageItem("rabbitmq.svg", "RabbitMQ", "Advanced"),
  imageItem("sqlite.svg", "SQLite", "Advanced"),
  imageItem({ light: "minio-light.svg", dark: "minio-dark.svg" }, "MinIO", "Advanced"),
  // DevOps & tools
  imageItem("docker", "Docker", "Highly advanced"),
  imageItem("kubernetes.svg", "Kubernetes", "Advanced"),
  imageItem("githubactions.svg", "GitHub Actions", "Highly advanced"),
  imageItem("jenkins.svg", "Jenkins", "Advanced"),
  imageItem("grafana", "Grafana", "Advanced"),
  imageItem("ansible.svg", "Ansible", "Advanced"),
  imageItem("azure.svg", "Azure", "Advanced"),
  imageItem("terraform.svg", "Terraform", "Advanced"),
  imageItem("nginx.svg", "Nginx", "Advanced"),
  imageItem("zabbix.svg", "Zabbix", "Advanced"),
  // AI & ML
  imageItem("claude.svg", "Claude API", "Highly advanced"),
  emojiItem("🤖", "LLM agents", "Highly advanced"),
  imageItem("scikitlearn.svg", "scikit-learn", "Advanced"),
  imageItem("pandas.svg", "Pandas", "Advanced"),
  imageItem({ light: "mcp-light.svg", dark: "mcp-dark.svg" }, "MCP", "Advanced"),
  imageItem("azure.svg", "Azure OpenAI", "Advanced"),
  imageItem("tensorflow.svg", "TensorFlow.js", "Advanced"),
  imageItem({ light: "mediapipe-light.svg", dark: "mediapipe-dark.svg" }, "MediaPipe", "Advanced"),
  imageItem({ light: "ollama-light.svg", dark: "ollama-dark.svg" }, "Ollama", "Advanced"),
  // Tools
  imageItem("postman.svg", "Postman", "Highly advanced"),
  imageItem("swagger.svg", "Swagger", "Highly advanced"),
  imageItem("figma", "Figma", "Advanced", 40),
  imageItem("jira.svg", "Jira", "Highly advanced"),
  imageItem("playwright.svg", "Playwright", "Advanced"),
  imageItem("pytest.svg", "pytest", "Advanced"),
  imageItem("vitest.svg", "Vitest", "Advanced"),
  imageItem("jest.svg", "Jest", "Advanced"),
  imageItem("espressif.svg", "ESP32-CAM", "Advanced"),
  imageItem("trello.svg", "Trello", "Advanced"),
  imageItem("cloudinary.svg", "Cloudinary", "Advanced"),
  imageItem("twilio.svg", "Twilio", "Advanced"),
  imageItem("sendgrid.svg", "SendGrid", "Advanced"),
  imageItem("jitsi.svg", "Jitsi", "Advanced"),
  emojiItem("💊", "OpenFDA", "Advanced"),
  // .NET stack and identity
  imageItem("csharp.svg", "C#", "Intermediate"),
  imageItem("dotnet.svg", ".NET", "Intermediate"),
  imageItem("sqlserver.svg", "SQL Server", "Intermediate"),
  imageItem("xunit.png", "xUnit", "Intermediate"),
  imageItem("testcontainers.png", "Testcontainers", "Intermediate"),
  imageItem("auth0.svg", "Auth0", "Intermediate"),
  imageItem("opentelemetry.svg", "OpenTelemetry", "Intermediate"),
  imageItem("openid.svg", "OAuth2 / OIDC", "Advanced"),
  imageItem({ light: "jwt-light.svg", dark: "jwt-dark.svg" }, "JWT", "Advanced"),
  imageItem("openapi.svg", "OpenAPI", "Advanced"),
  imageItem("git.svg", "Git", "Advanced"),
  imageItem("claude.svg", "Claude Code", "Advanced"),
];
