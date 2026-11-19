import { htmlToText } from "html-to-text";
import fs from "fs";
import path from "path";
import { projects, projectStack } from "@/utils/projects";
import { experience } from "@/utils/experience";
import { marqueeTextsExpanded, skillId } from "@/utils/marqueeTexts";
import { categoryNames, categoryOf } from "@/utils/stackCategories";

/** One searchable item (page, project, experience or skill) */
export type SearchEntry = {
  id: string;
  title: string;
  breadcrumb: { name: string; href?: string }[];
  href?: string;
  type: string;
  content?: string;
  description?: string;
  tags?: string[];
  /** Experience entries: opens this company in the experience modal */
  companyId?: string;
};

const getArticleContent = async (id: string) => {
  // articles ship with the app (public/articles), so read them from disk; fetch only as a fallback
  let text: string;
  try {
    text = fs.readFileSync(
      path.join(process.cwd(), "public/articles", `${id}.wordpress`),
      { encoding: "utf-8" },
    );
  } catch {
    text = await (
      await fetch(`${process.env.PUBLIC_DOMAIN}/articles/${id}.wordpress`)
    ).text();
  }
  return htmlToText(text)
    .split("\n")
    .slice(1)
    .join("\n")
    .replaceAll(new RegExp("\n", "g"), " ")
    .trim();
};

const projectEntries = await Promise.all(
  projects.map(async (p) => {
    const id = p.href.split("/").pop() as keyof typeof projectStack;
    return {
      id,
      title: p.title,
      breadcrumb: [
        { name: "Home", href: "/" },
        { name: "Projects", href: "/projects" },
        p.ready ? { name: p.title, href: p.href } : { name: p.title },
      ],
      href: p.ready
        ? p.href
        : `/projects/#${p.title.replace(/ /g, "-").toLowerCase()}`,
      type: "Project",
      description: p.description.en,
      ...(p.ready ? { content: await getArticleContent(id) } : {}),
      tags: [p.type, ...(projectStack[id] ?? [])],
    };
  }),
);

const baseData: SearchEntry[] = [
  {
    id: "projects",
    title: "Projects",
    breadcrumb: [
      { name: "Home", href: "/" },
      { name: "Projects", href: "/projects" },
    ],
    content:
      "Explore the web, mobile and AI projects I've built during my internships and studies",
    type: "Page",
  },
  ...projectEntries,
];

/** One entry per role, so work-experience bullets and stacks are searchable too */
const experienceData = experience.flatMap((company) =>
  company.roles.map((role, i) => ({
    id: `experience-${company.id}-${i}`,
    title: `${role.title.en} · ${company.name}`,
    breadcrumb: [
      { name: "Home", href: "/" },
      { name: "Experience" },
      { name: company.name },
    ],
    href: "/",
    type: "Experience",
    /** opens this company's entry in the experience modal */
    companyId: company.id,
    content: role.description.map((d) => `${d.en} ${d.fr}`).join(" "),
    tags: [company.name, ...(role.stack ?? [])],
  })),
);

/** Projects built at a company, so searching the company name finds them */
const companyById: Record<string, string> = {
  talentyz: "JeelQuest",
  igamez: "Pikoro",
};

/**
 * Adds spelling variants for tags with hyphens/spaces, e.g. "IP-LABEL" → "IPLABEL", "IP LABEL",
 * so users don't need the exact punctuation.
 */
const withAliases = (tags: string[]) => [
  ...new Set(
    tags.flatMap((tag) =>
      /[-\s]/.test(tag)
        ? [tag, tag.replace(/[-\s]+/g, ""), tag.replace(/-+/g, " ")]
        : [tag],
    ),
  ),
];

/** One entry per "My Stack" item; clicking it highlights that tile on the home page */
const skillData = marqueeTextsExpanded.map((item) => {
  const category = categoryOf[item.text];
  return {
    id: `skill-${skillId(item.text)}`,
    title: item.text,
    breadcrumb: [
      { name: "Home", href: "/" },
      { name: "My Stack", href: `/#skill-${skillId(item.text)}` },
    ],
    href: `/#skill-${skillId(item.text)}`,
    type: "Skill",
    description: `${item.level}${category ? ` · ${categoryNames[category]}` : ""}`,
    tags: [
      item.text,
      item.level,
      ...(category ? [categoryNames[category]] : []),
    ],
  };
});

export const fuseData: SearchEntry[] = [
  // projects: add the company they were built at to their search tags
  ...baseData.map((entry) => {
    const company = companyById[entry.id];
    return {
      ...entry,
      tags: withAliases([
        ...(entry.tags ?? []),
        ...(company ? [company] : []),
      ]),
    };
  }),
  ...experienceData.map((entry) => ({
    ...entry,
    tags: withAliases(entry.tags),
  })),
  ...skillData.map((entry) => ({ ...entry, tags: withAliases(entry.tags) })),
];

export const fuseSearchKeys = [
  { name: "title", weight: 2 },
  "type",
  "content",
  "description",
  { name: "tags", weight: 1.5 },
];
