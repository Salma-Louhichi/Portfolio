// Where each "My Stack" skill was used: projects (their Tech & Keywords tags)
// and work-experience roles (their stack). Pure data, usable on client and server.

import { projects, projectStack } from "@/utils/projects";
import { experience, type BilingualStr } from "@/utils/experience";
import { skillId } from "@/utils/marqueeTexts";

/**
 * Normalises tech names so spelling variants match:
 * "ReactJS" / "React.js" / "React" → "react", "Prisma.io" → "prisma", "Tailwind CSS" → "tailwindcss".
 */
const normalize = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .replace(/(js|io)$/, "");

export type SkillProjectUsage = { key: string; title: string; href: string };
export type SkillExperienceUsage = {
  companyId: string;
  company: string;
  role: BilingualStr;
};
export type SkillUsage = {
  projects: SkillProjectUsage[];
  experiences: SkillExperienceUsage[];
};

/** Project page (or projects list anchor) for a projectStack key */
const projectFor = (key: string): SkillProjectUsage => {
  const p = projects.find(
    (e) => e.href.endsWith(`/${key}`) || skillId(e.title) === key,
  );
  const title = p?.title ?? key;
  return {
    key,
    title,
    href: p?.ready
      ? p.href
      : `/projects#${title.replace(/ /g, "-").toLowerCase()}`,
  };
};

export const getSkillUsage = (skillName: string): SkillUsage => {
  const target = normalize(skillName);
  const uses = (list: string[] | undefined) =>
    !!list?.some((name) => normalize(name) === target);

  return {
    projects: Object.entries(projectStack)
      .filter(([, stack]) => uses(stack))
      .map(([key]) => projectFor(key)),
    experiences: experience.flatMap((company) =>
      company.roles
        .filter((role) => uses(role.stack))
        .map((role) => ({
          companyId: company.id,
          company: company.name,
          role: role.title,
        })),
    ),
  };
};
