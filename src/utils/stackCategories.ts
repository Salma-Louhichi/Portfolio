// Categories for the "My Stack" section

export type Category =
  "web" | "backend" | "databases" | "devops" | "ai" | "tools";

/** Category of each stack item, by name. Shared by the My Stack filters (client) and site search (server). */
export const categoryOf: Record<string, Category> = {
  TypeScript: "web",
  JavaScript: "web",
  "React.js": "web",
  "Next.js": "web",
  Angular: "web",
  Flutter: "web",
  Dart: "web",
  Tailwind: "web",
  "Node.js": "backend",
  NestJS: "backend",
  Express: "backend",
  "Spring Boot": "backend",
  FastAPI: "backend",
  Symfony: "backend",
  Java: "backend",
  Python: "backend",
  MongoDB: "databases",
  PostgreSQL: "databases",
  MySQL: "databases",
  Redis: "databases",
  Kafka: "databases",
  RabbitMQ: "databases",
  Docker: "devops",
  Kubernetes: "devops",
  "GitHub Actions": "devops",
  Jenkins: "devops",
  Grafana: "devops",
  Ansible: "devops",
  "Claude API": "ai",
  "LLM agents": "ai",
  "scikit-learn": "ai",
  Pandas: "ai",
  Postman: "tools",
  Swagger: "tools",
  Figma: "tools",
  Jira: "tools",
};

export const categoryOrder: Category[] = [
  "web",
  "backend",
  "databases",
  "devops",
  "ai",
  "tools",
];

/** English category names, used as search tags */
export const categoryNames: Record<Category, string> = {
  web: "Frontend & Mobile",
  backend: "Backend",
  databases: "Databases & Messaging",
  devops: "DevOps CI/CD",
  ai: "AI & ML",
  tools: "Tools",
};
