"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";
import { projects } from "@/utils/projects";
import { RepoBadge } from "./RepoBadge";

/**
 * Projects page: a calm grid of cards (3 / 2 / 1 per row). Each card shows the project logo
 * large on a soft panel, then the name and the one-line description. New projects just add cards.
 */
export const ProjectsIndex = () => {
  const { t, lang } = useTranslation();
  const list = projects.filter((p) => p.ready !== false);

  return (
    <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7 px-4 md:px-0">
      {list.map((p) => {
        const id = p.href.replace("/project/", "");
        const desc = p.description[lang as keyof typeof p.description] ?? p.description.en;
        return (
          <li key={p.href} id={p.title} className="scroll-mt-24">
            <Link
              href={p.href}
              aria-label={`${p.title} · ${t.featured.caseStudy}`}
              className="group flex flex-col h-full gap-4 rounded-2xl bg-white dark:bg-zinc-900/60 p-5 lg:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_28px_-14px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.03] dark:ring-white/[0.06] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(236,72,153,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {/* logo panel */}
              <div className="relative flex items-center justify-center aspect-[2/1] rounded-xl bg-zinc-100/80 dark:bg-zinc-800/60 overflow-hidden">
                <img
                  src={p.logo}
                  alt=""
                  className="size-20 lg:size-[5.5rem] rounded-2xl transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none"
                />
                <RepoBadge id={id} className="absolute top-3 start-3 bg-white/90 dark:bg-zinc-900/90" />
              </div>

              {/* name + description */}
              <div className="flex flex-col gap-1.5 px-0.5">
                <h2 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-pink-600 dark:group-hover:text-pink-400">
                  {p.title}
                </h2>
                <p className="text-[14.5px] leading-relaxed text-zinc-500 dark:text-zinc-400">{desc}</p>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
};
