import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { SIDE_QUESTS, type SideQuestItem } from "../data/portfolio";

const EASE_APPLE: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TOTAL_TICKS = 16;

function DeviceMockup({ quest }: { quest: SideQuestItem }) {
  if (quest.device === "iphone") {
    return (
      <div className="relative mx-auto flex aspect-[9/18.2] w-[min(64%,256px)] flex-col overflow-hidden rounded-[40px] border-[7px] border-[#0f172a] bg-[#08101f] p-4 shadow-[0_32px_70px_-20px_rgba(8,28,64,0.55),inset_0_0_0_1px_rgba(255,255,255,0.18)]">
        {/* Dynamic Island */}
        <div className="mx-auto mb-4 h-[18px] w-[78px] rounded-full bg-black ring-1 ring-white/10" />
        <div className="flex items-center justify-between text-[10px] text-white/60">
          <span className="font-mono-code uppercase">{quest.badge}</span>
          <span className="h-2 w-2 rounded-full" style={{ background: quest.accent }} />
        </div>
        <div className="mt-4">
          <p className="display text-[26px] leading-[0.95] text-white">{quest.screenTitle}</p>
          <p className="mt-1 text-[11px] leading-snug text-white/65">{quest.screenSubtitle}</p>
        </div>
        <div className="mt-4 flex flex-1 flex-col gap-2.5">
          {quest.screenLines.map((line) => (
            <div
              key={line.label}
              className="rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-2.5 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code text-[10px] text-white/60">{line.label}</span>
                {line.tag && (
                  <span
                    className="rounded-full px-2 py-0.5 text-[9px] font-semibold text-black"
                    style={{ background: quest.accent }}
                  >
                    {line.tag}
                  </span>
                )}
              </div>
              <p className="mt-1 text-[12px] font-medium text-white">{line.value}</p>
            </div>
          ))}
        </div>
        {/* Home Indicator */}
        <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-white/35" />
      </div>
    );
  }

  // MacBook Air Device Mockup
  return (
    <div className="relative mx-auto flex w-full max-w-[440px] flex-col items-center">
      <div className="relative w-full overflow-hidden rounded-t-[20px] border-[6px] border-[#0f172a] bg-[#070f20] p-4 shadow-[0_32px_70px_-20px_rgba(8,28,64,0.55),inset_0_0_0_1px_rgba(255,255,255,0.16)] md:p-5">
        {/* Top window bar */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-mono-code rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[10px] text-white/70">
            {quest.repo}
          </span>
          <span className="size-2 rounded-full" style={{ background: quest.accent }} />
        </div>

        <div className="flex items-end justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <p className="display text-[28px] leading-[0.95] text-white md:text-[32px]">{quest.screenTitle}</p>
            <p className="mt-1 text-[11px] text-white/65">{quest.screenSubtitle}</p>
          </div>
          <span
            className="font-mono-code shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold text-black"
            style={{ background: quest.accent }}
          >
            {quest.badge}
          </span>
        </div>

        <div className="mt-3.5 grid gap-2">
          {quest.screenLines.map((line) => (
            <div
              key={line.label}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5"
            >
              <div>
                <p className="font-mono-code text-[10px] text-white/55">{line.label}</p>
                <p className="text-[12.5px] font-medium text-white">{line.value}</p>
              </div>
              {line.tag && (
                <span className="font-mono-code rounded-md bg-white/10 px-2 py-0.5 text-[10px] text-white/90">
                  {line.tag}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Aluminum MacBook base */}
      <div className="h-[12px] w-[108%] rounded-b-[14px] bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] shadow-[0_14px_28px_-8px_rgba(8,28,64,0.45)]">
        <div className="mx-auto h-[4px] w-16 rounded-b-full bg-[#64748b]/50" />
      </div>
    </div>
  );
}

export function SideQuestsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      const idx = Math.min(SIDE_QUESTS.length - 1, Math.max(0, Math.floor(v * SIDE_QUESTS.length)));
      setActiveIndex(idx);
    });
  }, [scrollYProgress]);

  const activeQuest = SIDE_QUESTS[activeIndex];
  const litTicks = Math.round(((activeIndex + 1) / SIDE_QUESTS.length) * TOTAL_TICKS);

  const jumpToQuest = (idx: number) => {
    setActiveIndex(idx);
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
    const targetY = trackTop + (idx / SIDE_QUESTS.length) * scrollable + 12;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section id="side-quests" ref={trackRef} className="snap-section relative lg:h-[320svh]">
      <div className="sticky top-0 flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 pt-[clamp(56px,7.5vh,96px)] pb-[108px] lg:h-[100svh]">
        {/* Section Heading + Glowing Segmented Progress Bar */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: EASE_APPLE }}
            className="display text-center text-[clamp(22px,2.222vw,32px)] text-white"
          >
            Side quests
          </motion.h2>

          {/* 16 Luminous Segmented Ticks */}
          <div
            role="progressbar"
            aria-label="Side quests progress"
            aria-valuemin={1}
            aria-valuemax={SIDE_QUESTS.length}
            aria-valuenow={activeIndex + 1}
            className="mt-3 flex w-max items-center gap-[4px] p-1"
          >
            {Array.from({ length: TOTAL_TICKS }).map((_, i) => {
              const isOn = i < litTicks;
              return (
                <span
                  key={i}
                  aria-hidden="true"
                  className="relative h-4 w-[4px] rounded-full bg-white/25"
                >
                  <span
                    className={`absolute inset-0 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.75)] transition-opacity duration-200 ease-out ${
                      isOn ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </span>
              );
            })}
          </div>

          {/* Direct Selector Pills for Effortless Navigation */}
          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {SIDE_QUESTS.map((q, idx) => (
              <button
                key={q.id}
                type="button"
                onClick={() => jumpToQuest(idx)}
                className={`rounded-full px-3 py-1 text-[12px] font-medium transition-all duration-200 ${
                  idx === activeIndex
                    ? "bg-white text-black shadow-sm"
                    : "bg-white/15 text-white/85 hover:bg-white/25"
                }`}
                data-pointer-tint={idx === activeIndex ? "dark" : undefined}
              >
                0{idx + 1} · {q.title}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Stage: Left Display Title | Center Device Mockup | Right Description + CTA */}
        <div className="mx-auto my-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-8 py-6 lg:grid-cols-[1fr_minmax(320px,440px)_1fr] lg:gap-10">
          {/* Left: Giant Display Title */}
          <div className="text-center lg:text-right">
            <AnimatePresence mode="wait">
              <motion.div
                key={`title-${activeQuest.id}`}
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{ duration: 0.4, ease: EASE_APPLE }}
              >
                <p className="sky-legible display text-[clamp(36px,4.8vw,70px)] leading-[0.9] text-white">
                  {activeQuest.title}
                </p>
                <p className="font-mono-code mt-2 text-[12px] text-white/80">{activeQuest.repo}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center: Floating Device Mockup */}
          <div className="flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`device-${activeQuest.id}`}
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 0.94 }}
                transition={{ duration: 0.45, ease: EASE_APPLE }}
                className="w-full"
              >
                <DeviceMockup quest={activeQuest} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Description + White Pill CTA */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={`desc-${activeQuest.id}`}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{ duration: 0.4, ease: EASE_APPLE }}
                className="flex max-w-[340px] flex-col items-center lg:items-start"
              >
                <p className="text-[clamp(15px,1.3vw,19px)] leading-[1.5] text-white/95">
                  {activeQuest.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                  <a
                    href={activeQuest.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-pointer-tint="dark"
                    className="inline-flex h-10 items-center gap-3 rounded-full bg-white px-[18px] text-[14px] font-medium text-black shadow-[0_10px_24px_-8px_rgba(8,28,64,0.35)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.96]"
                  >
                    <span>{activeQuest.ctaLabel}</span>
                    <ArrowUpRight className="size-4" />
                  </a>
                  {activeQuest.secondaryHref && (
                    <a
                      href={activeQuest.secondaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-medium text-white transition-transform duration-200 hover:scale-[1.03]"
                    >
                      <Github className="size-3.5" />
                      <span>Repo</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
