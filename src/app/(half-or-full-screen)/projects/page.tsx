import { projects } from "@/utils/projects";
import Link from "next/link";
import { ProjectsClientWrapper } from "./clientWrapper";
import { ProjectsPageHeading } from "@components/ProjectsPageHeading";
import { cookies } from "next/headers";
import { pageTitles, validateLang } from "@/utils/titleTranslations";

export const generateMetadata = async () => {
  const cookieStore = await cookies();
  const lang = validateLang(cookieStore.get("lang")?.value);
  return {
    title: `${pageTitles.projects[lang]} | Salma Louhichi`,
  };
};

export default function Projects() {
  return (
    <div className="flex items-center justify-center w-full font-poppins text-foreground transition-all duration-200">
      <div className="w-full pt-8 pb-12 px-0">
        <ProjectsPageHeading />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch mt-6 lg:px-0 px-4">
          {projects.map((e, i) => {
            return (
              <Link
                key={i}
                href={e.ready ? e.href : "#"}
                scroll={false}
                className="w-full h-full group"
                id={e.title}
              >
                <ProjectsClientWrapper item={e} />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
