import { GetInTouch } from "@components/GetInTouch";
import { AboutMe } from "@components/AboutMe";
import { MostInterestingProjects } from "@components/MostInterestingProjects";
import { TechStackSection } from "@components/TechStackSection";
import { AskedQuestions } from "@components/AskedQuestions";
import { SectionLabel } from "@components/SectionLabel";

const NewsLetter = () =>
  process.env.NEXT_PUBLIC_NEWSLETTER_ENABLED === "true" && (
    <div className="relative rounded-2xl border border-zinc-400/30 dark:border-zinc-500/25 bg-gradient-to-br from-zinc-500/8 via-zinc-400/8 to-zinc-500/8 p-4 flex flex-col gap-3 w-full mb-3">
      {/* inset gradient border */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          padding: "1px",
          background:
            "linear-gradient(135deg,rgba(138,113,128,0.4) 0%,rgba(185,160,174,0.25) 50%,rgba(138,113,128,0.35) 100%)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <SectionLabel>Newsletter</SectionLabel>
        </div>
        <span className="rounded-full py-0.5 px-2.5 border border-zinc-400/30 text-[11px] font-medium font-poppins bg-zinc-500/10 text-zinc-600 dark:text-zinc-300 select-none">
          Soon
        </span>
      </div>
      <p className="text-xs text-muted-foreground font-poppins leading-relaxed">
        Follow me for news about tech. I&apos;m telling you, you might miss
        things if you don&apos;t.
      </p>
      <div className="flex w-full rounded-xl overflow-hidden items-center border border-zinc-400/30 dark:border-zinc-500/25 bg-background/60 pl-3 gap-0">
        <input
          className="bg-transparent outline-none grow py-2 text-sm text-foreground placeholder:text-muted-foreground font-poppins"
          placeholder="Enter your email"
        />
        <button className="bg-gradient-to-r from-zinc-500/20 via-zinc-400/20 to-zinc-500/20 border-l border-zinc-400/20 flex items-center px-4 py-2 font-semibold font-poppins text-xs text-foreground hover:from-zinc-500/35 hover:via-zinc-400/35 hover:to-zinc-500/35 transition-all">
          Subscribe
        </button>
      </div>
    </div>
  );

export default function Home() {
  return (
    <div className="!flex flex-col items-center justify-center md:items-center md:justify-center gap-10 md:gap-12 !pb-0">
      <AboutMe />
      {/* Desktop only (hidden on mobile): avatar + certificates bento, right after the hero */}
      <GetInTouch />
      <MostInterestingProjects />
      <TechStackSection />
      <AskedQuestions />
      <NewsLetter />
    </div>
  );
}
