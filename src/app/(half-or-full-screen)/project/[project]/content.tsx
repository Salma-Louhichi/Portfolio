"use client";
import React from "react";
import { RelativeToPageLink } from "@components/RelativeToPageLink";
import { Summary } from "./summary";
import { useEffect } from "react";
import { Briefcase, ChevronLeft } from "lucide-react";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { renderWordpressContent } from "@/wp/registry";
import { projectMyRole, projectStack } from "@/utils/projects";
import { useTranslation } from "@/hooks/useTranslation";
import { TechStackList } from "@components/TechStackList";
import { RepoBadge } from "@components/RepoBadge";
import { FloatingBack } from "./floating-back";

export const Content = ({
  id,
  title: titleEn,
  content: contentEn,
  translations,
}: {
  id: keyof typeof projectStack;
  title: string;
  content: string;
  /** Same article in other languages, by language code */
  translations?: Record<string, { title: string; content: string }>;
}) => {
  // show the article in the visitor's language when it exists, English otherwise
  const { lang } = useTranslation();
  const article = (lang && lang !== "en" && translations?.[lang]) || {
    title: titleEn,
    content: contentEn,
  };
  const { title, content } = article;
  const listenToScroll = () => {
    const parent = document.querySelector("#project-title") as HTMLElement;
    // const child = document.querySelector(
    //   "#project-title-container"
    // ) as HTMLElement;
    // const header = document.querySelector("#portfolio-header") as HTMLElement;
    if (!parent) return;
    window.addEventListener("scroll", () => {
      if (window.scrollY > 90) {
        // if (location.pathname.split("/").at(1) === "project")
        //   header!.classList.add(
        //     "md:!rounded-t-3xl",
        //     "md:rounded-b-none",
        //     "md:!shadow-none"
        //   );
        // child!.classList.add("md:!px-5");
        parent!.classList.add(
          "!bg-zinc-100/80",
          "md:!bg-transparent",
          "md:dark:!bg-transparent",
          "dark:!bg-zinc-500/50",
          "backdrop-blur-sm",
          "md:backdrop-blur-none",
          "!text-xl",
          "md:!text-2xl",
          // "md:w-[81.9vw]",
          // "lg:w-[41.36vw]",
          // "md:rounded-b-3xl",
          // "md:py-5",
          // "md:!text-2xl",
          "!shadow-lg",
          "md:!shadow-none",
        );
      } else {
        // header!.classList.remove(
        //   "md:!rounded-t-3xl",
        //   "md:rounded-b-none",
        //   "md:!shadow-none"
        // );
        // child!.classList.remove("md:!px-5");
        parent!.classList.remove(
          "!bg-zinc-100/80",
          "md:!bg-transparent",
          "md:dark:!bg-transparent",
          "dark:!bg-zinc-500/50",
          "backdrop-blur-sm",
          "md:backdrop-blur-none",
          "!text-xl",
          "md:!text-2xl",
          // "md:w-[81.9vw]",
          // "lg:w-[41.36vw]",
          // "md:rounded-b-3xl",
          // "md:py-5",
          // "md:!text-2xl",
          "!shadow-lg",
          "md:!shadow-none",
        );
      }
    });
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    listenToScroll();
  }, []);

  const scrollDirection = useScrollDirection({ threshold: 10 });
  // "Talentyz — multi-tenant …": name as the title, the rest as a subtitle
  const [name, ...rest] = String(title).split(" — ");
  const tagline = rest.join(" — ");
  const myRole = projectMyRole(id, lang);

  return (
    <>
      <FloatingBack />
      <div className="parent-of-all flex lg:grid flex-col-reverse lg:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_280px] lg:gap-10 items-start justify-center w-full md:px-6 lg:px-10 xl:px-14 font-poppins text-foreground transition-all duration-200">
        <div className="min-w-0 w-full sticky md:flex flex-col gap-4 py-10 px-0">
          <div
            className={`sticky md:relative w-full py-4 mb-4 md:py-0 pl-6 md:!px-0 text-2xl z-20 transition-all md:!top-auto ${scrollDirection === "down" ? "top-0" : "top-14"}`}
            id="project-title"
          >
            <div
              className="flex items-center gap-2 pe-6 md:pe-0 font-semibold transition-all"
              id="project-title-container"
            >
              <RelativeToPageLink action="back">
                <ChevronLeft
                  size={20}
                  className="text-foreground cursor-pointer"
                />
              </RelativeToPageLink>
              <span className="flex min-w-0 flex-col">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {name}
                  <RepoBadge id={id} />
                </span>
                {(tagline || myRole) && (
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-medium leading-snug text-muted-foreground">
                    {tagline}
                    {myRole && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/10 px-2.5 py-0.5 text-[12.5px] font-semibold text-pink-600 dark:text-pink-400">
                        <Briefcase size={13} strokeWidth={2.2} />
                        {myRole}
                      </span>
                    )}
                  </span>
                )}
              </span>
            </div>
          </div>
          {projectStack[id] && (
            <div className="px-6 md:px-0 pb-4 md:pb-0 flex flex-col gap-2">
              <TechStackList list={projectStack[id]} />
              <hr className="!border-muted" />
            </div>
          )}
          <div className="flex flex-col gap-4 md:px-0 px-6">
            {/* keyed by language so diagrams and counters restart in the new language */}
            <React.Fragment key={lang ?? "en"}>{renderWordpressContent(content)}</React.Fragment>
          </div>
        </div>
        <div className="hidden lg:flex lg:py-10 lg:sticky lg:top-[50px]">
          <Summary content={content} />
        </div>
      </div>
    </>
  );
};
