"use client";
import { Pill } from "./Pill";
import { cn } from "@/utils/cn";
import {
  MapPin,
  Languages,
  Clock,
  Layers,
  Zap,
  Database,
  ShieldCheck,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  ArrowUpRight,
  ArrowLeft,
  ArrowDownToLine,
  Milestone,
  FileUser,
} from "lucide-react";
import { awardsAndCertifs } from "@/utils/awardsAndCertifs";
import { useTranslation } from "@/hooks/useTranslation";
import { RESUMES } from "@/utils/resumes";
import { useMailtoHref } from "./LetsTalk";
import { LetsTalkButton } from "./LetsTalk";
import { SlowLoadWarning } from "./GetInTouch";
import { AI_TOOLS, AiToolIcon } from "./AiToolIcons";
import { useState } from "react";
import { useAppDispatch } from "@/hooks/redux";
import { appActions } from "@/redux/reducers/app";

const certificates = awardsAndCertifs.filter((e) => e.label === "Certificate");
/** Shown by name + logo in the mobile profile band */
const featuredCertificate = certificates[0];

/** Mobile ghost actions inside the Resume / Experiences group */
const ghostBtn =
  "flex items-center justify-center gap-1.5 h-full px-3 text-foreground text-xs font-semibold whitespace-nowrap first:rounded-s-full last:rounded-e-full active:bg-muted transition-colors";

/** Mobile secondary actions (CV language picker) */
const secondaryBtn =
  "shrink-0 flex items-center justify-center gap-1.5 h-10 px-3 rounded-full border border-border bg-background text-foreground text-xs font-semibold whitespace-nowrap active:bg-muted transition-colors";

const capabilitiesEnabled =
  process.env.NEXT_PUBLIC_CAPABILITIES_ENABLED === "true";

export const AboutMe = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const [certHref, setCertHref] = useState<string | null>(null);
  const [resumePicking, setResumePicking] = useState(false);

  const capabilityIcons = [Layers, Zap, Database, ShieldCheck] as const;

  const mailtoHref = useMailtoHref();

  return (
    <div className="relative text-foreground !w-full !p-0 md:px-12  flex flex-col normal-case font-poppins !px-0 !pb-0 !gap-4 !overflow-hidden md:!overflow-visible">
      {/* Hero panel (md+): same glowy card as the avatar card below, in both modes */}
      <div
        className={cn(
          "md:py-0 py-4",
          "md:relative md:flex md:flex-col md:justify-center md:min-h-[9.5rem] md:p-6 md:rounded-2xl",
          // gradient borders below (light and dark), drawn as overlays
          "md:backdrop-blur-xl md:backdrop-saturate-150",
          // same glowy card as the avatar card (GetInTouch): zinc gradient, soft outer + inner glow
          "md:bg-[linear-gradient(145deg,#ffffff_0%,#fdfdfd_50%,#f8f8f9_100%)] dark:md:bg-[linear-gradient(145deg,#33272f_0%,#21181e_45%,#120c10_100%)]",
          "md:shadow-[0px_0px_20px_1px_rgba(0,0,0,0.06),inset_0_0_60px_10px_rgba(138,113,128,0.03),inset_0_0_120px_20px_rgba(185,160,174,0.02)] dark:md:shadow-[0px_0px_20px_1px_rgba(0,0,0,0.2),inset_0_0_60px_10px_rgba(138,113,128,0.12),inset_0_0_120px_20px_rgba(185,160,174,0.07)]",
        )}
      >
        {/* inset gradient border (desktop, light mode): same soft zinc tones as the avatar card */}
        <div
          className="hidden md:block dark:md:hidden absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            padding: "1.5px",
            background:
              "linear-gradient(135deg, rgba(227,200,214,0.95) 0%, rgba(249,239,244,0.9) 45%, rgba(227,200,214,0.85) 100%)",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
        {/* inset gradient border (desktop, dark mode) */}
        <div
          className="hidden dark:md:block absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            padding: "1.5px",
            background:
              "linear-gradient(135deg, rgba(138,113,128,0.75) 0%, rgba(185,160,174,0.55) 45%, rgba(138,113,128,0.65) 100%)",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
        {/* Profile facts (md+): stacked on the far right of the panel, vertically centred */}
        <dl className="hidden md:grid absolute end-6 top-1/2 -translate-y-1/2 grid-cols-[auto_auto_auto] items-center gap-x-2.5 gap-y-2 ps-5 border-s border-border font-poppins">
          {(
            [
              {
                Icon: MapPin,
                caption: t.about.facts.basedIn,
                value: t.about.pills.location,
              },
              {
                Icon: Languages,
                caption: t.about.facts.speaks,
                value: t.about.pills.languages,
              },
              {
                Icon: Clock,
                caption: t.about.facts.experience,
                value: t.about.pills.experience,
              },
            ] as const
          ).map(({ Icon, caption, value }) => (
            <div key={caption} className="contents">
              <Icon size={13} className="shrink-0 text-muted-foreground" />
              <dt className="text-[12px] text-zinc-600 dark:text-zinc-300">
                {caption}
              </dt>
              <dd className="text-xs font-semibold text-foreground">
                {/* "4 internships" opens the internships panel */}
                {caption === t.about.facts.experience ? (
                  <button
                    type="button"
                    onClick={() => dispatch(appActions.openExperience("all"))}
                    className="block p-0 [font:inherit] leading-[inherit] text-inherit underline-offset-2 hover:underline hover:text-pink-600 cursor-pointer"
                  >
                    {value}
                  </button>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
          <div className="contents">
            <span className="flex items-center justify-center size-[13px] shrink-0">
              <span className="size-1.5 rounded-full bg-pink-500 animate-pulse" />
            </span>
            <dt className="text-[12px] text-zinc-600 dark:text-zinc-300">
              {t.about.facts.currentlyAt}
            </dt>
            <dd className="text-xs font-semibold text-foreground">Esprit</dd>
          </div>
        </dl>
        {/* ── Heading + Role Pills ── */}
        <div className="px-4 md:px-0 md:pe-72 flex flex-col gap-0.5 !mb-4">
          {/* Name heading */}
          <h1 className="text-2xl md:text-3xl font-bold leading-tight">
            <span className="text-foreground">{t.about.name}</span>
          </h1>
          {/* Positioning tagline */}
          <p className="text-sm md:text-base text-foreground/80 font-medium leading-snug">
            {t.about.tagline}
          </p>
        </div>

        {/* ── Description + Mobile Photo/Marquee ── */}
        <div className="flex flex-col md:flex-row gap-0 md:gap-2 !items-center !justify-between">
          <div className="hidden md:flex basis-full flex-col gap-3 md:pe-72">
            {/* Contact pills (md+) with the Let's talk CTA; profile info sits on the right of the panel */}
            <div className="hidden md:flex flex-wrap items-center gap-1.5">
              {(
                [
                  {
                    Icon: Github,
                    label: "GitHub",
                    href: "https://github.com/Salma-Louhichi",
                    // brand colour, light / dark pair; hover switches to the stronger brand shade (classes spelled out for Tailwind)
                    tone: "text-[#57606a] dark:text-[#e6ebf0] border-[#57606a]/30 dark:border-[#e6ebf0]/25 hover:text-[#24292f] dark:hover:text-[#ffffff] hover:border-[#24292f]/50 dark:hover:border-[#ffffff]/50 hover:bg-[#24292f]/10 dark:hover:bg-[#ffffff]/15",
                  },
                  {
                    Icon: Linkedin,
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/in/salma-louhichi/",
                    tone: "text-[#5fa5ee] dark:text-[#b9dafc] border-[#5fa5ee]/30 dark:border-[#b9dafc]/25 hover:text-[#0a66c2] dark:hover:text-[#70b5f9] hover:border-[#0a66c2]/50 dark:hover:border-[#70b5f9]/50 hover:bg-[#0a66c2]/10 dark:hover:bg-[#70b5f9]/15",
                  },
                  {
                    Icon: MessageCircle,
                    label: "WhatsApp",
                    href: "https://wa.me/21651703123",
                    tone: "text-[#3fcf75] dark:text-[#a3ecc2] border-[#3fcf75]/30 dark:border-[#a3ecc2]/25 hover:text-[#008069] dark:hover:text-[#25d366] hover:border-[#008069]/50 dark:hover:border-[#25d366]/50 hover:bg-[#008069]/10 dark:hover:bg-[#25d366]/15",
                  },
                ] as const
              ).map(({ Icon, label, href, tone }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group/link"
                >
                  <Pill icon={<Icon size={10} />} className={tone}>
                    {label}
                    <ArrowUpRight
                      size={10}
                      className="transition-transform group-hover/link:-translate-y-px group-hover/link:translate-x-px"
                    />
                  </Pill>
                </a>
              ))}
              <LetsTalkButton className="h-[26px] px-3 text-[12px] font-medium" />
            </div>
            {/* Capability rows */}
            {capabilitiesEnabled && (
              <div className="hidden md:grid grid-cols-2 gap-2">
                {t.about.capabilities.map((cap, idx) => {
                  const Icon = capabilityIcons[idx];
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg border border-border/40 bg-muted/20"
                    >
                      <Icon
                        size={13}
                        className="mt-[1px] shrink-0 text-muted-foreground"
                      />
                      <p className="text-[12.5px] leading-snug">
                        <span className="font-semibold text-foreground">
                          {cap.label}
                        </span>
                        <span className="text-muted-foreground block mt-0.5 font-normal">
                          {cap.desc}
                        </span>
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          {/* MOBILE: Premium Photo + Marquee */}
          <div className="relative flex md:hidden flex-col items-center w-full gap-4">
            {/* Profile band (mobile only): full-bleed strip, avatar far left, facts beside it */}
            <div className="flex items-stretch w-full border-y border-border bg-[linear-gradient(145deg,#ffffff_0%,#f9eff4_50%,#f0dde7_100%)] dark:bg-[linear-gradient(145deg,#33272f_0%,#21181e_45%,#120c10_100%)]">
              <div className="relative w-1/2 aspect-[6/7] shrink-0 overflow-hidden">
                {/* AI tools I ship with (where the photo used to be) */}
                <div className="absolute inset-0 p-3 flex flex-col items-center justify-center gap-3 text-center font-poppins">
                  <div className="flex items-center justify-center gap-2" aria-hidden>
                    {AI_TOOLS.map(({ name, badge, path }, i) => (
                      <span
                        key={name}
                        title={name}
                        className={cn(
                          "flex items-center justify-center size-9 rounded-full ring-1 ring-black/10 dark:ring-white/15 shadow-[0_3px_8px_rgba(0,0,0,0.25)] animate-float motion-reduce:animate-none",
                          badge,
                        )}
                        style={{ animationDelay: `${i * 0.35}s` }}
                      >
                        <AiToolIcon path={path} size={17} />
                      </span>
                    ))}
                  </div>
                  <p>
                    <span className="block text-[13px] font-semibold text-foreground leading-tight">
                      {t.contact.aiTileTitle}
                    </span>
                    <span className="block mt-1 text-[11px] text-zinc-600 dark:text-zinc-300 leading-snug">
                      {t.contact.aiTileDesc}
                    </span>
                  </p>
                </div>
              </div>
              {/* Facts: 5 equal cells filling the right half, last one is the current employer */}
              <dl className="flex-1 min-w-0 flex flex-col border-s border-border divide-y divide-border font-poppins">
                {(
                  [
                    {
                      Icon: MapPin,
                      caption: t.about.facts.basedIn,
                      value: t.about.pills.location,
                    },
                    {
                      Icon: Languages,
                      caption: t.about.facts.speaks,
                      value: t.about.pills.languages,
                    },
                    {
                      Icon: Clock,
                      caption: t.about.facts.experience,
                      value: t.about.pills.experience,
                    },
                  ] as const
                ).map(({ Icon, caption, value }) => {
                  // "4 internships" opens the internships panel
                  const opensInternships = caption === t.about.facts.experience;
                  const Cell = opensInternships ? "button" : "div";
                  return (
                  <Cell
                    key={caption}
                    {...(opensInternships
                      ? { type: "button" as const, onClick: () => dispatch(appActions.openExperience("all")) }
                      : {})}
                    className={cn(
                      "flex-1 min-h-0 flex items-center justify-between gap-2 px-3 text-start",
                      opensInternships && "active:bg-pink-500/10 transition-colors",
                    )}
                  >
                    <div className="min-w-0 flex flex-col">
                      <dt className="text-[10px] uppercase tracking-[0.12em] text-zinc-600 dark:text-zinc-300 leading-tight">
                        {caption}
                      </dt>
                      <dd className="text-xs font-semibold text-foreground leading-tight truncate">
                        {value}
                      </dd>
                    </div>
                    {opensInternships ? (
                      <ArrowUpRight size={13} className="shrink-0 text-pink-500" />
                    ) : (
                      <Icon
                        size={13}
                        className="shrink-0 text-muted-foreground/70"
                      />
                    )}
                  </Cell>
                  );
                })}
                {/* Featured certificate: logo + issuer, opens the slow-load notice, then the credential */}
                {featuredCertificate && (
                  <button
                    type="button"
                    onClick={() =>
                      featuredCertificate.slowLoadWarning
                        ? setCertHref(featuredCertificate.href ?? null)
                        : window.open(
                            featuredCertificate.href,
                            "_blank",
                            "noopener,noreferrer",
                          )
                    }
                    className="flex-1 min-h-0 flex items-center justify-between gap-2 px-3 text-start active:bg-muted transition-colors"
                  >
                    <span className="min-w-0 flex flex-col">
                      <span className="text-[10px] uppercase tracking-[0.12em] text-zinc-600 dark:text-zinc-300 leading-tight">
                        {t.about.facts.certifications}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground leading-tight truncate">
                        {featuredCertificate.issuer}
                        <span
                          title={featuredCertificate.course}
                          className="text-[11px] font-medium text-zinc-600 dark:text-zinc-300 truncate"
                        >
                          {featuredCertificate.shortCourse}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="shrink-0 text-muted-foreground"
                    />
                  </button>
                )}
                <div className="flex-1 min-h-0 flex items-center justify-between gap-2 px-3 bg-foreground text-background text-start">
                  <span className="min-w-0 flex flex-col">
                    <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-background/80 leading-tight">
                      <span className="size-1.5 rounded-full bg-pink-400 animate-pulse" />
                      {t.about.facts.currentlyAt}
                    </span>
                    <span className="text-xs font-semibold leading-tight truncate">
                      Esprit
                    </span>
                  </span>
                </div>
              </dl>
            </div>
            {/* Actions (mobile only), one row: Let's talk is the CTA; Resume and Experiences as separate secondary buttons */}
            <div className="w-full px-4 font-poppins">
              {resumePicking ? (
                // Resume language picker: ← back, one download per language
                <div className="flex items-center gap-2 animate-fade-in">
                  <button
                    type="button"
                    aria-label={t.common.back}
                    onClick={() => setResumePicking(false)}
                    className={cn(secondaryBtn, "aspect-square px-0")}
                  >
                    <ArrowLeft size={15} className="rtl:-scale-x-100" />
                  </button>
                  {RESUMES.map(({ lang, label, href }) => (
                    <a
                      key={lang}
                      href={href}
                      download
                      hrefLang={lang}
                      className={cn(secondaryBtn, "flex-1")}
                    >
                      {label}
                      <ArrowDownToLine size={13} />
                    </a>
                  ))}
                </div>
              ) : (
                <div className="flex items-stretch h-10 gap-2">
                  {/* one fixed-height row; both children stretch to it so they always match */}
                  <a
                    href={mailtoHref}
                    className="flex-1 min-w-0 flex items-center justify-center gap-1.5 px-3 box-border rounded-full bg-foreground text-background text-xs font-semibold shadow-md whitespace-nowrap active:scale-[0.98] active:bg-pink-500 active:text-white transition"
                  >
                    <Mail size={14} className="shrink-0" />
                    {t.about.letsTalk}
                  </a>
                  {/* Resume + Experiences: one outlined group, ghost buttons split by a hairline */}
                  <div
                    role="group"
                    className="shrink-0 flex items-center p-0.5 box-border rounded-full border border-border bg-background divide-x divide-border"
                  >
                    <button
                      type="button"
                      aria-expanded={resumePicking}
                      onClick={() => setResumePicking(true)}
                      className={ghostBtn}
                    >
                      <FileUser size={14} className="shrink-0" />
                      {t.common.resume}
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch(appActions.openExperience("all"))}
                      className={ghostBtn}
                    >
                      <Milestone size={14} className="shrink-0" />
                      {t.common.experiences}
                    </button>
                  </div>
                </div>
              )}
            </div>
            <SlowLoadWarning
              href={certHref}
              onClose={() => setCertHref(null)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
