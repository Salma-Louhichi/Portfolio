"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Github,
  Globe,
  Lock,
  BellRing,
  Bot,
  Building2,
  CalendarCheck,
  Check,
  Coins,
  CreditCard,
  FileArchive,
  FileCheck2,
  Gauge,
  GitPullRequest,
  KeyRound,
  LayoutDashboard,
  Lightbulb,
  LineChart,
  ListChecks,
  Map,
  MessagesSquare,
  Radar,
  Radio,
  Route,
  ShieldCheck,
  Sparkles,
  Swords,
  Terminal,
  Trophy,
  UserPlus,
  Users,
  WifiOff,
  Zap,
  QrCode,
  Hand,
  Layers,
  Orbit,
  Package,
  ScanFace,
  Languages,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { useTranslation } from "@/hooks/useTranslation";

/* Blocks used by the case-study articles (public/articles/*.wordpress).
   Props come from JSON in the article, so icons are referenced by name. */

const ICONS: Record<string, LucideIcon> = {
  "bell-ring": BellRing, bot: Bot, "building-2": Building2, "calendar-check": CalendarCheck,
  coins: Coins, "credit-card": CreditCard, "file-archive": FileArchive, "file-check": FileCheck2,
  gauge: Gauge, "git-pull-request": GitPullRequest, "key-round": KeyRound,
  "layout-dashboard": LayoutDashboard, "line-chart": LineChart, "list-checks": ListChecks, map: Map,
  "messages-square": MessagesSquare, radar: Radar, radio: Radio, route: Route,
  "shield-check": ShieldCheck, sparkles: Sparkles, swords: Swords, terminal: Terminal,
  trophy: Trophy, "user-plus": UserPlus, users: Users, "wifi-off": WifiOff, zap: Zap,
  "qr-code": QrCode, "scan-face": ScanFace, languages: Languages, lock: Lock,
  hand: Hand, layers: Layers, orbit: Orbit,
};
const Icon = ({ name, ...p }: { name?: string } & React.ComponentProps<LucideIcon>) => {
  const C = (name && ICONS[name]) || Zap;
  return <C {...p} />;
};

/** Small uppercase label with a pink icon, used above titles */
const Eyebrow = ({ icon, children }: { icon?: string; children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-pink-600 dark:text-pink-400">
    {icon && <Icon name={icon} size={13} strokeWidth={2.4} />}
    {children}
  </span>
);

// ─── Facts strip ─────────────────────────────────────────────────────────────

type Fact = { label: string; value: string; href?: string };

export function ProjectFacts({ items }: { items: Fact[] }) {
  return (
    <dl className="not-prose grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-px overflow-hidden rounded-2xl border border-zinc-500/20 bg-zinc-500/15 font-poppins">
      {items.map((f) => (
        <div key={f.label} className="flex flex-col gap-1 bg-background px-4 py-3">
          <dt className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{f.label}</dt>
          <dd className="text-[14px] font-medium leading-snug text-foreground">
            {f.href ? (
              <a href={f.href} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-pink-600 underline-offset-4 hover:underline dark:text-pink-400">
                {f.value}
                <ArrowUpRight size={14} />
              </a>
            ) : (
              f.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// ─── Intro: links on top, then the summary ──────────────────────────────────

type IntroLink = { kind: "github" | "live" | "npm" | "private"; label: string; href?: string };

const LINK_STYLE: Record<IntroLink["kind"], { Icon: LucideIcon; cls: string }> = {
  github: { Icon: Github, cls: "border border-zinc-500/25 bg-white/85 text-foreground hover:border-pink-500/50 hover:text-pink-600 dark:bg-zinc-900/60 dark:hover:text-pink-400" },
  live: { Icon: Globe, cls: "bg-pink-500 text-white hover:bg-pink-600" },
  npm: { Icon: Package, cls: "border border-zinc-500/25 bg-white/85 text-foreground hover:border-pink-500/50 hover:text-pink-600 dark:bg-zinc-900/60 dark:hover:text-pink-400" },
  private: { Icon: Lock, cls: "border border-zinc-500/25 text-muted-foreground" },
};

export function ProjectIntro({ summary, links = [] }: { summary: string; links?: IntroLink[] }) {
  return (
    <section className="not-prose flex flex-col gap-4 font-poppins">
      {links.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {links.map((l) => {
            const { Icon: I, cls } = LINK_STYLE[l.kind];
            const inner = (
              <>
                <I size={15} strokeWidth={2.2} />
                {l.label}
                {l.href && <ArrowUpRight size={14} className="opacity-70" />}
              </>
            );
            const base = cn("inline-flex h-9 items-center gap-2 rounded-full px-4 text-[13.5px] font-semibold transition", cls);
            return l.href ? (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={base}>{inner}</a>
            ) : (
              <span key={l.label} className={base}>{inner}</span>
            );
          })}
        </div>
      )}
      <p className="max-w-[78ch] text-[17px] leading-relaxed text-foreground/80">{summary}</p>
    </section>
  );
}

// ─── Key numbers ─────────────────────────────────────────────────────────────

export function KeyNumbers({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="not-prose grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-500/15 bg-zinc-500/10 font-poppins sm:grid-cols-3 xl:grid-cols-6">
      {items.map((n) => (
        <div key={n.label} className="flex flex-col gap-1 bg-white/85 px-5 py-4 dark:bg-zinc-900/60">
          <span className="text-[28px] font-bold leading-none tracking-tight text-foreground tabular-nums"><bdi dir="ltr">{n.value}</bdi></span>
          <span className="text-[13px] leading-snug text-muted-foreground">{n.label}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Feature cards ───────────────────────────────────────────────────────────

/** Feature grid. `lead` may contain <b> for the highlighted words. */
export function FeatureGrid({
  lead,
  items,
}: {
  lead?: string;
  items: { icon?: string; title: string; text: string }[];
}) {
  return (
    <div className="not-prose flex flex-col gap-6 font-poppins">
      {lead && (
        <p
          className="text-center text-[19px] leading-relaxed text-muted-foreground [&_b]:font-semibold [&_b]:text-foreground"
          dangerouslySetInnerHTML={{ __html: lead }}
        />
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((f) => (
          <div key={f.title}
            className="group flex flex-col gap-3 rounded-2xl border border-zinc-500/20 bg-background/60 p-6 transition hover:-translate-y-0.5 hover:border-pink-500/40 hover:shadow-[0_10px_30px_-12px_rgba(236,72,153,0.25)]">
            <div className="flex items-start gap-3">
              <Icon name={f.icon} size={21} strokeWidth={2} className="mt-0.5 shrink-0 text-pink-500 transition group-hover:scale-110" />
              <h4 className="text-[17px] font-semibold leading-snug text-foreground">{f.title}</h4>
            </div>
            <p className="ps-[33px] text-[15px] leading-relaxed text-muted-foreground">{f.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Challenges ──────────────────────────────────────────────────────────────

export function Challenges({
  items,
}: {
  items: { title: string; problem: string; fix: string; result: string }[];
}) {
  const rows = (c: (typeof items)[number]) => [
    ["Problem", c.problem, "text-muted-foreground"],
    ["Fix", c.fix, "text-muted-foreground"],
    ["Result", c.result, "text-pink-600 dark:text-pink-400"],
  ] as const;
  return (
    <div className="not-prose grid gap-4 lg:grid-cols-3 font-poppins">
      {items.map((c, i) => (
        <div key={c.title} className="flex flex-col overflow-hidden rounded-2xl border border-zinc-500/20 bg-background/60">
          <div className="flex items-baseline gap-3 border-b border-zinc-500/15 px-5 py-4">
            <span className="font-mono text-[13px] font-semibold text-pink-500">0{i + 1}</span>
            <h4 className="text-[16px] font-semibold leading-snug text-foreground">{c.title}</h4>
          </div>
          <div className="flex flex-1 flex-col gap-3 px-5 py-4">
            {rows(c).map(([k, v, col]) => (
              <div key={k}>
                <div className={cn("text-[10.5px] font-bold uppercase tracking-[0.14em]", col)}>{k}</div>
                <p className={cn("mt-0.5 text-[14.5px] leading-relaxed", k === "Result" ? "font-medium text-foreground" : "text-foreground/80")}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Quality board ───────────────────────────────────────────────────────────

/** Counts up from 0 the first time the element is on screen (static with reduced motion) */
const useCountUp = (target: number) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(target);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setV(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / 1100);
        setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target]);
  return { ref, v };
};

const BigValue = ({ value }: { value: string }) => {
  const m = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const num = m ? Number(m[2].replace(/,/g, "")) : NaN;
  const { ref, v } = useCountUp(Number.isFinite(num) ? num : 0);
  return (
    <span ref={ref} className="text-[40px] font-bold leading-none tracking-tight text-foreground tabular-nums">
      {m && Number.isFinite(num) ? `${m[1]}${v.toLocaleString("en-US")}${m[3]}` : value}
    </span>
  );
};

const SEG = ["#ec4899", "#8b5cf6", "#0ea5e9", "#10b981", "#f59e0b", "#a1a1aa"];

type Tile =
  | { type: "stat"; eyebrow: string; icon?: string; value: string; caption: string; chips?: string[]; span?: number }
  | { type: "tests"; eyebrow: string; icon?: string; value: string; caption: string; parts: { label: string; value: number }[]; span?: number }
  | { type: "pipeline"; eyebrow: string; icon?: string; title: string; steps: string[]; caption?: string; span?: number }
  | { type: "checks"; eyebrow: string; icon?: string; items: string[]; span?: number }
  | { type: "terminal"; eyebrow: string; icon?: string; lines: string[]; span?: number }
  | { type: "chips"; eyebrow: string; icon?: string; title?: string; chips: string[]; span?: number };

const SPAN: Record<number, string> = {
  2: "lg:col-span-2", 3: "lg:col-span-3", 4: "lg:col-span-4", 6: "lg:col-span-6",
};

const Chips = ({ items }: { items: string[] }) => (
  <div className="flex flex-wrap gap-1.5">
    {items.map((c) => (
      <span key={c} className="rounded-full border border-zinc-500/20 bg-zinc-500/[0.06] px-2.5 py-1 text-[12.5px] font-medium text-foreground/85">{c}</span>
    ))}
  </div>
);

function TileBody({ t }: { t: Tile }) {
  switch (t.type) {
    case "stat":
      return (
        <>
          <BigValue value={t.value} />
          <p className="text-[14px] leading-snug text-muted-foreground">{t.caption}</p>
          {t.chips && <Chips items={t.chips} />}
        </>
      );
    case "tests": {
      const total = t.parts.reduce((a, p) => a + p.value, 0);
      return (
        <>
          <div className="flex items-baseline gap-2"><BigValue value={t.value} /><span className="text-[14px] text-muted-foreground">{t.caption}</span></div>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-zinc-500/10">
            {t.parts.map((p, i) => (
              <div key={p.label} title={`${p.label}: ${p.value}`} className="h-full transition-all duration-700 first:rounded-s-full last:rounded-e-full"
                style={{ width: `${(100 * p.value) / total}%`, background: SEG[i % SEG.length], marginInlineEnd: 2 }} />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {t.parts.map((p, i) => (
              <span key={p.label} className="inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
                <span className="size-2.5 rounded-sm" style={{ background: SEG[i % SEG.length] }} />
                {p.label} <b className="font-semibold text-foreground tabular-nums">{p.value}</b>
              </span>
            ))}
          </div>
        </>
      );
    }
    case "pipeline":
      return (
        <>
          <p className="text-[16px] font-semibold text-foreground">{t.title}</p>
          <div className="relative flex flex-wrap items-center gap-y-3">
            {t.steps.map((s, i) => (
              <React.Fragment key={s}>
                <span className="relative inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[12.5px] font-semibold text-emerald-700 dark:text-emerald-300 animate-[pipeline-glow_3.2s_ease-in-out_infinite]"
                  style={{ animationDelay: `${i * 0.35}s` }}>
                  <Check size={13} strokeWidth={3} />
                  {s}
                </span>
                {i < t.steps.length - 1 && <span className="mx-1 h-px w-5 bg-emerald-500/40 sm:w-7" />}
              </React.Fragment>
            ))}
          </div>
          {t.caption && <p className="text-[13.5px] leading-snug text-muted-foreground">{t.caption}</p>}
        </>
      );
    case "checks":
      return (
        <ul className="flex flex-col gap-2">
          {t.items.map((c) => (
            <li key={c} className="flex items-start gap-2.5 text-[14px] leading-snug text-foreground/85">
              <span className="mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full bg-pink-500/15 text-pink-600 dark:text-pink-400">
                <Check size={11} strokeWidth={3.2} />
              </span>
              {c}
            </li>
          ))}
        </ul>
      );
    case "terminal":
      return (
        <div dir="ltr" className="overflow-hidden rounded-xl bg-zinc-950 font-mono text-[12.5px] leading-relaxed text-zinc-300 ring-1 ring-zinc-800">
          <div className="flex gap-1.5 border-b border-zinc-800 px-3 py-2">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" /><span className="size-2.5 rounded-full bg-[#febc2e]" /><span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="px-3.5 py-3">
            {t.lines.map((l, i) => (
              <p key={i} className="whitespace-pre-wrap">
                {l.startsWith("$") ? (<><span className="text-pink-400">$</span>{l.slice(1)}</>)
                  : l.startsWith("✓") ? (<><span className="text-emerald-400">✓</span>{l.slice(1)}</>)
                  : l}
              </p>
            ))}
          </div>
        </div>
      );
    case "chips":
      return (
        <>
          {t.title && <p className="text-[15px] font-semibold text-foreground">{t.title}</p>}
          <Chips items={t.chips} />
        </>
      );
  }
}

export function QualityBoard({ tiles }: { tiles: Tile[] }) {
  return (
    <div className="not-prose grid gap-4 sm:grid-cols-2 lg:grid-cols-6 font-poppins">
      {tiles.map((t, i) => (
        <div key={i}
          className={cn(
            "flex flex-col gap-3 rounded-2xl border border-zinc-500/20 bg-background/60 p-5 transition hover:-translate-y-0.5 hover:border-pink-500/40",
            SPAN[t.span ?? 2],
            (t.span ?? 2) >= 4 && "sm:col-span-2",
          )}>
          <Eyebrow icon={t.icon}>{t.eyebrow}</Eyebrow>
          <TileBody t={t} />
        </div>
      ))}
    </div>
  );
}

// ─── Takeaways ───────────────────────────────────────────────────────────────

const TAKEAWAY_TITLES: Record<string, [string, string]> = {
  en: ["What I learned", "What I'd do next"],
  fr: ["Ce que j'ai appris", "Ce que je ferais ensuite"],
  de: ["Was ich gelernt habe", "Was ich als Nächstes tun würde"],
  ar: ["ما تعلّمته", "ما سأفعله لاحقاً"],
};

export function Takeaways({ learned = [], next = [] }: { learned?: string[]; next?: string[] }) {
  const { lang } = useTranslation();
  const [learnedTitle, nextTitle] = TAKEAWAY_TITLES[lang ?? "en"] ?? TAKEAWAY_TITLES.en;
  const card = (title: string, IconC: LucideIcon, items: string[]) => (
    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-500/20 bg-background/60 p-5">
      <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-foreground">
        <span className="flex size-8 items-center justify-center rounded-xl bg-pink-500/10 text-pink-500"><IconC size={17} /></span>
        {title}
      </span>
      <ul className="flex flex-col gap-2.5">
        {items.map((s) => (
          <li key={s} className="relative ps-4 text-[14.5px] leading-relaxed text-foreground/80 before:absolute before:start-0 before:top-[0.65em] before:size-1.5 before:rounded-full before:bg-pink-500"
            dangerouslySetInnerHTML={{ __html: s }} />
        ))}
      </ul>
    </div>
  );
  return (
    <div className={cn("not-prose grid gap-4 font-poppins", learned.length && next.length && "md:grid-cols-2")}>
      {learned.length > 0 && card(learnedTitle, Lightbulb, learned)}
      {next.length > 0 && card(nextTitle, ArrowRight, next)}
    </div>
  );
}
