import { ProjectsIndex } from "@components/ProjectsIndex";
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
      <div className="w-full pt-4 pb-8 px-0">
        <ProjectsPageHeading />
        <ProjectsIndex />
      </div>
    </div>
  );
}
