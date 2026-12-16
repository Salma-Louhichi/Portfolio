"use client";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ProjectDescription } from "./ProjectDescription";
import { ProjectLinksMeta } from "./ProjectLinksMeta";
import Link from "next/link";
import {
  ChevronRight,
  ChevronLeft,
  Pause,
  Play,
  Lock,
} from "lucide-react";
import Image from "next/image";
import useTimelyPercentage from "@/hooks/useTimelyPercentage";
import { cn } from "@/utils/cn";
import { useTheme } from "next-themes";
import { useTranslation } from "@/hooks/useTranslation";
import { projectGallery, projectLogo, projectStack } from "@/utils/projects";
import { RepoBadge } from "./RepoBadge";
import { ProjectWebsiteLink, type ProjectWebsite } from "./ProjectWebsiteLink";
import type { ProjectRole } from "@/utils/translations";

type FeaturedProject = {
  id: string;
  title: string;
  role?: ProjectRole;
  locked?: boolean;
  showEmptyGallery?: boolean;
  expandItem?: string;
  description: React.ReactNode;
  website?: ProjectWebsite;
  link?: string;
  gallery?: { images?: string[] };
  galleryPlayground?: React.ReactNode;
};
import { SectionLabel } from "@components/SectionLabel";
import { FEATURED_TEXTS } from "@/utils/featuredTexts";


/** Bullet list for a featured card; <b> in the text marks the highlights */
const FeaturedBullets = ({ lines }: { lines: string[] }) => (
  <ul className="leading-relaxed list-disc marker:text-pink-500">
    {lines.map((l) => (
      <li key={l} dangerouslySetInnerHTML={{ __html: l }} />
    ))}
  </ul>
);

export const MostInterestingProjects = () => {
  const { lang: language } = useTranslation();
  const lang = (language ?? "en") as keyof (typeof FEATURED_TEXTS)["talentyz"];
  const [selectedItem, setSelectedItem] = useState(0);
  const selectedRef = useRef<HTMLSpanElement>(null);
  const timelyPercentage = useTimelyPercentage(10, true);
  const projects = useMemo<FeaturedProject[]>(
    () => [
      {
        id: "roleminer",
        role: "backendData",
        title: "RoleMiner",
        expandItem: "RoleMiner",
        description: <FeaturedBullets lines={FEATURED_TEXTS["roleminer"][lang] ?? FEATURED_TEXTS["roleminer"].en} />,
        link: "/project/roleminer",
        gallery: { images: projectGallery["roleminer"].map((i) => i.src) },
      },
      {
        id: "proofline",
        role: "fullStack",
        title: "Proofline",
        expandItem: "Proofline",
        description: <FeaturedBullets lines={FEATURED_TEXTS["proofline"][lang] ?? FEATURED_TEXTS["proofline"].en} />,
        link: "/project/proofline",
        gallery: { images: projectGallery["proofline"].map((i) => i.src) },
      },
      {
        id: "patchproof",
        role: "fullStack",
        title: "PatchProof",
        expandItem: "PatchProof",
        description: <FeaturedBullets lines={FEATURED_TEXTS["patchproof"][lang] ?? FEATURED_TEXTS["patchproof"].en} />,
        link: "/project/patchproof",
        gallery: { images: projectGallery["patchproof"].map((i) => i.src) },
      },
      {
        id: "talentyz",
        role: "fullStackEngineer",
        title: "Talentyz",
        expandItem: "Talentyz",
        description: <FeaturedBullets lines={FEATURED_TEXTS["talentyz"][lang] ?? FEATURED_TEXTS["talentyz"].en} />,
        link: "/project/talentyz",
        gallery: { images: projectGallery["talentyz"].map((i) => i.src) },
      },
      {
        id: "alzcare",
        role: "fullStackEngineer",
        title: "AlzCare",
        expandItem: "AlzCare",
        description: <FeaturedBullets lines={FEATURED_TEXTS["alzcare"][lang] ?? FEATURED_TEXTS["alzcare"].en} />,
        link: "/project/alzcare",
        gallery: { images: projectGallery["alzcare"].map((i) => i.src) },
      },
    ],
    [lang],
  );
  const currentProject = useMemo(
    () => projects.at(selectedItem),
    [projects, selectedItem],
  );
  const [height, setHeight] = useState(250);

  const calculateHeight = useCallback(() => {
    if (!selectedRef.current) return;
    const size = selectedRef.current.getBoundingClientRect();
    setHeight(size.height);
  }, [selectedRef]);

  useEffect(() => {
    calculateHeight();
  }, [selectedRef, selectedItem, calculateHeight]);

  // No autoplay on mobile (below md): the slideshow only advances on user input
  const isMobileRef = useRef(false);
  const { stop: stopTimer, reset: resetTimer } = timelyPercentage;
  useEffect(() => {
    isMobileRef.current = window.matchMedia("(max-width: 767px)").matches;
    if (isMobileRef.current) {
      stopTimer();
      resetTimer();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on mount
  }, []);

  // Pause the slideshow while the section is completely off screen; resume on return,
  // but only if it was playing (a pause the user chose stays paused)
  const parentRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef(timelyPercentage);
  useEffect(() => {
    timerRef.current = timelyPercentage;
  });
  useEffect(() => {
    const el = parentRef.current;
    if (!el) return;
    let pausedOffscreen = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (isMobileRef.current) return;
      const timer = timerRef.current;
      if (!entry.isIntersecting) {
        if (timer.isRunning) {
          timer.stop();
          pausedOffscreen = true;
        }
      } else if (pausedOffscreen) {
        pausedOffscreen = false;
        timer.start();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /** select a project and restart its slideshow timer (desktop only) */
  const selectProject = (index: number) => {
    setSelectedItem(index);
    timelyPercentage.reset();
    if (!isMobileRef.current) timelyPercentage.start();
  };
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useTranslation();

  useEffect(() => {
    // if progress reached 100
    if (timelyPercentage.progress === 100) {
      timelyPercentage.reset();
      setSelectedItem((prev) => (prev + 1 >= projects.length ? 0 : prev + 1));
      timelyPercentage.start();
      return;
    }
  }, [
    projects.length,
    timelyPercentage,
    timelyPercentage.progress,
    timelyPercentage.reset,
    timelyPercentage.start,
    selectedItem,
  ]);

  return (
    <div
      id="projects-parent"
      ref={parentRef}
      dir="ltr"
      // desktop: visible so the cards' shadows aren't cut into squares; the content card clips the slides
      className="relative text-foreground !w-full p-0 flex flex-col normal-case gap-0 font-poppins !overflow-hidden md:!overflow-visible"
    >
      <div className="hidden md:flex !mb-3 px-4 md:px-0 items-center gap-2">
        <div className="flex items-center gap-2.5">
          <SectionLabel>{t.featured.title}</SectionLabel>
        </div>
      </div>
      {/* MOBILE HEADER: same section label as My Stack */}
      <div className="md:hidden px-4 pb-4">
        <SectionLabel>{t.featured.title}</SectionLabel>
      </div>
      {/* PROJECTS LISTING PART */}
      {/* MOBILE TARGET: logo circles + stepper (‹ title / role ›) */}
      <div className="md:hidden sticky top-14 z-40 bg-background border-y border-border px-4 pt-3 pb-2.5 flex flex-col gap-2.5">
        <div className="flex items-center justify-center gap-2.5">
          {projects.map((e, index) => {
            const isSelected = selectedItem === index;
            return (
              <button
                key={e.id}
                type="button"
                aria-label={e.title}
                aria-current={isSelected}
                onClick={() => selectProject(index)}
                className={cn(
                  "relative flex items-center justify-center size-10 shrink-0 rounded-full overflow-hidden transition-all duration-200 cursor-pointer",
                  isDark ? "bg-zinc-200" : "bg-zinc-100",
                  isSelected
                    ? "ring-2 ring-foreground ring-offset-2 ring-offset-background scale-105"
                    : "opacity-60",
                )}
              >
                <Image
                  alt=""
                  src={projectLogo(e.id)}
                  width={26}
                  height={26}
                  className="!max-h-[26px] object-contain mix-blend-multiply"
                />
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t.project.viewer.prev}
            onClick={() =>
              selectProject(
                (selectedItem - 1 + projects.length) % projects.length,
              )
            }
            className="flex items-center justify-center size-9 shrink-0 rounded-full border border-border text-muted-foreground active:bg-muted transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex flex-col items-center grow min-w-0 text-center">
            {/* Title only: the project page is linked from the Links section in the content */}
            <span className="flex items-center gap-1 max-w-full text-sm font-semibold text-foreground">
              {currentProject?.locked && (
                <Lock size={12} className="shrink-0 text-muted-foreground" />
              )}
              <span className="truncate">{currentProject?.title}</span>
            </span>
            {currentProject?.role && (
              <span className="text-[12px] text-muted-foreground truncate max-w-full">
                {t.project.roles[currentProject.role]}
              </span>
            )}
          </div>
          <button
            type="button"
            aria-label={t.project.viewer.next}
            onClick={() => selectProject((selectedItem + 1) % projects.length)}
            className="flex items-center justify-center size-9 shrink-0 rounded-full border border-border text-muted-foreground active:bg-muted transition-colors cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      {/* DESKTOP TARGET */}
      <div
        className="hidden md:flex items-center justify-between w-full pt-5 pb-3 px-4 relative rounded-t-xl overflow-hidden"
        style={{
          background: isDark ? "#120c10" : "#ffffff",
          border: isDark
            ? "1px solid rgba(138,113,128,0.2)"
            : "1px solid rgba(0,0,0,0.08)",
          boxShadow: isDark
            ? "0 4px 40px rgba(79,63,74,0.18), 0 1px 8px rgba(0,0,0,0.55)"
            : "0 4px 24px rgba(0,0,0,0.08)",
        }}
      >
        <div className="flex flex-col md:gap-2.5 font-semibold text-lg">
          <div className="flex items-center gap-2.5">
            {currentProject && (
              <span
                className={cn(
                  "flex items-center justify-center size-10 shrink-0 rounded-xl border p-1.5",
                  isDark
                    ? "bg-zinc-200 border-zinc-400/40"
                    : "bg-zinc-100 border-zinc-300",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={projectLogo(currentProject.id)}
                  alt=""
                  aria-hidden
                  className="size-full object-contain mix-blend-multiply"
                />
              </span>
            )}
            <div className="flex flex-col justify-center min-w-0">
              <span className="flex items-center gap-2 leading-tight">
                {currentProject?.title}
                {currentProject && <RepoBadge id={currentProject.id} />}
              </span>
              {currentProject?.role && (
                <span className="text-[12px] leading-tight font-semibold text-muted-foreground">
                  {t.project.roles[currentProject.role]}
                </span>
              )}
            </div>
          </div>
          <div
            className={`flex items-center w-fit gap-1 ${currentProject?.link ? "" : "flex-row-reverse"}`}
          >
            <div
              className={cn(
                "transition-all duration-200",
                currentProject?.link
                  ? "opacity-100 visible"
                  : "opacity-0 invisible pointer-events-none",
              )}
            >
              <Link
                href={currentProject?.link ?? ""}
                className="flex items-center gap-1 px-2.5 rounded-full text-[11px] font-semibold font-poppins"
                style={{ background: "#ec4899", color: "#fff" }}
              >
                <ChevronRight size={8} />
                {t.featured.caseStudy}
              </Link>
            </div>
            <Link
              href="/projects"
              className="flex items-center gap-1 px-2.5 rounded-full text-[11px] font-medium font-poppins border border-border/60 text-foreground"
            >
              <ChevronRight size={8} />
              {t.featured.allProjects}
            </Link>
            {currentProject?.website && (
              <ProjectWebsiteLink
                key={currentProject.id}
                website={currentProject.website}
              />
            )}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {projects.map((e, i) => (
            <button
              key={e.id}
              className={cn(
                "group/icon relative overflow-visible transition-all duration-300 size-12 rounded-full shadow-2xl flex items-center justify-center cursor-pointer",
                selectedItem === i
                  ? "!z-20 scale-[110%]"
                  : "opacity-85 hover:opacity-100",
              )}
              style={{
                zIndex: projects.length - i,
                // light tile in both modes so dark logos stay readable
                background: isDark ? "#f0dde7" : "#f9eff4",
                border: "none",
              }}
              title={e.title}
              onClick={() => {
                if (selectedItem === i) {
                  timelyPercentage.isRunning
                    ? timelyPercentage.stop()
                    : timelyPercentage.start();
                } else {
                  setSelectedItem(i);
                  timelyPercentage.reset();
                  timelyPercentage.start();
                }
              }}
            >
              {/* Progress ring */}
              <svg
                className="absolute inset-[-3px] w-[54px] h-[54px] -rotate-90 pointer-events-none"
                viewBox="0 0 54 54"
              >
                <circle
                  cx="27"
                  cy="27"
                  r="25"
                  fill="none"
                  // single border for every circle; the progress arc draws over it
                  stroke={isDark ? "#685462" : "#e3c8d6"}
                  strokeWidth="2"
                />
                {selectedItem === i && (
                  <circle
                    cx="27"
                    cy="27"
                    r="25"
                    fill="none"
                    stroke="#ec4899"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    // driven by a CSS style (not an animated attribute) so it repaints every frame
                    style={{
                      strokeDasharray: 2 * Math.PI * 25,
                      strokeDashoffset: 2 * Math.PI * 25 * (1 - timelyPercentage.progress / 100),
                    }}
                  />
                )}
              </svg>
              {/* Project logo */}
              <Image
                alt={e.title}
                src={projectLogo(e.id)}
                width={30}
                height={30}
                className={cn(
                  "!max-h-[30px] object-contain mix-blend-multiply transition-opacity duration-150",
                  selectedItem === i &&
                    (timelyPercentage.isRunning
                      ? "group-hover/icon:opacity-0"
                      : "opacity-20 group-hover/icon:opacity-0"),
                )}
              />
              {/* Pause indicator: hover-only when running, persistent when paused */}
              {selectedItem === i && (
                <span
                  className={cn(
                    "absolute inset-0 flex items-center justify-center transition-opacity duration-150 pointer-events-none",
                    timelyPercentage.isRunning
                      ? "opacity-0 group-hover/icon:opacity-100"
                      : "opacity-90 group-hover/icon:opacity-0",
                  )}
                >
                  <Pause size={14} className="text-zinc-900" />
                </span>
              )}
              {/* Play icon: hover-only when paused */}
              {selectedItem === i && !timelyPercentage.isRunning && (
                <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/icon:opacity-100 transition-opacity duration-150 pointer-events-none">
                  <Play size={14} className="text-zinc-900" />
                </span>
              )}
            </button>
          ))}
        </div>
        <div
          className="absolute left-0 bottom-0 h-[3px] rounded-r-full transition-none md:hidden"
          style={{
            width: `${timelyPercentage.progress}%`,
            background: "rgb(var(--foreground))",
          }}
        />
      </div>
      {/* BOTTOM PART */}
      <div
        className={cn(
          "relative flex flex-col gap-8 overflow-hidden md:rounded-b-xl",
          "max-md:mt-3 max-md:!border-x-0 max-md:!shadow-none",
        )}
        style={{
          background: isDark ? "#120c1070" : "#ffffff70",
          border: isDark
            ? "1px solid rgba(138,113,128,0.2)"
            : "1px solid rgba(0,0,0,0.08)",
          boxShadow: isDark
            ? "0 4px 40px rgba(79,63,74,0.18), 0 1px 8px rgba(0,0,0,0.55)"
            : "0 4px 24px rgba(0,0,0,0.08)",
        }}
      >
        <div
          className="flex z-10"
          style={{
            height,
            transform: `translateX(${-selectedItem * 100}%)`,
            transition:
              "transform 350ms cubic-bezier(0.4,0,0.2,1), height 300ms ease",
          }}
        >
          {projects.map((p, idx) => (
            <ProjectDescription
              isCurrent={selectedItem === idx}
              onGalleryOpened={timelyPercentage.stop}
              key={idx}
              {...p}
              stack={projectStack[p.id as keyof typeof projectStack]}
              headerActions={
                (p.website || p.link) && (
                  <div className="md:hidden">
                    <ProjectLinksMeta website={p.website} link={p.link} />
                  </div>
                )
              }
              description={p.description}
              className={cn(
                "!min-w-full h-fit",
                selectedItem === idx ? "opacity-100" : "opacity-0",
              )}
              ref={selectedItem === idx ? selectedRef : null}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
