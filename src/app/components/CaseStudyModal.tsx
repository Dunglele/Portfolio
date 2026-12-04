import { useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Globe } from "lucide-react";
import { PROFILE, type FeaturedProject } from "../data/portfolio";
import { BrandLogo } from "./BrandLogo";

const EASE_APPLE: [number, number, number, number] = [0.32, 0.72, 0, 1];

type CaseStudyModalProps = {
  project: FeaturedProject;
  onClose: () => void;
};

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const themeClass =
    project.theme === "dark"
      ? "case-study-dark"
      : project.theme === "warm"
        ? "case-study-warm"
        : "case-study-light";

  const isDarkHero = project.theme === "dark" || project.theme === "light";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.36, ease: EASE_APPLE }}
      className={`${themeClass} fixed inset-0 z-[90] overflow-y-auto`}
      style={{ background: "var(--cs-bg)", color: "var(--cs-text)" }}
      role="dialog"
      aria-modal="true"
      aria-label={`Case study ${project.title}`}
    >
      {/* Top Floating Header Bar with Centered qdungdev Logo */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--cs-border)] bg-[var(--cs-bg)]/85 px-6 py-3.5 backdrop-blur-xl md:px-10">
        <button
          type="button"
          onClick={onClose}
          data-pointer-tint={project.theme !== "dark" ? "dark" : undefined}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--cs-border)] px-3.5 py-1.5 text-[13px] font-medium transition hover:opacity-80"
        >
          <ArrowLeft className="size-3.5" />
          <span>Quay lại</span>
        </button>

        <BrandLogo ink={project.theme === "dark" ? "white" : "black"} onClick={onClose} />

        <div className="flex items-center gap-2">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-pointer-tint={project.theme !== "dark" ? "dark" : undefined}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cs-border)] px-3.5 py-1.5 text-[13px] font-medium transition hover:opacity-80"
          >
            <Github className="size-3.5" />
            <span className="max-sm:hidden">GitHub</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-pointer-tint={project.theme === "dark" ? "dark" : undefined}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition hover:opacity-90"
              style={{
                background: project.theme === "dark" ? "#ffffff" : "#111517",
                color: project.theme === "dark" ? "#000000" : "#ffffff",
              }}
            >
              <Globe className="size-3.5" />
              <span>Live</span>
            </a>
          )}
        </div>
      </header>

      {/* Split Editorial Hero (Black for Dark/Light themes, Warm Neutral for Warm theme) */}
      <section
        className="border-b border-[var(--cs-border)]"
        style={{
          background: isDarkHero ? "#000000" : "var(--cs-bg)",
          color: isDarkHero ? "#ffffff" : "var(--cs-text)",
        }}
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-10 px-6 py-14 md:px-10 lg:grid-cols-[1fr_1.15fr] lg:py-20">
          <div className="flex flex-col gap-6">
            <p
              className="text-[14px] font-medium"
              style={{ color: isDarkHero ? "#EDEDED" : "var(--cs-muted)" }}
            >
              {project.title} · {project.category} · {project.year}
            </p>
            <h1
              className="font-semibold tracking-[-0.02em]"
              style={{ fontSize: "clamp(32px, 3.24vw, 52px)", lineHeight: 1.1 }}
            >
              {project.heroHeadline}
            </h1>
            <p
              className="max-w-[560px] text-[16px] leading-[1.55]"
              style={{ color: isDarkHero ? "#d4d4d8" : "var(--cs-muted)" }}
            >
              {project.heroSummary}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full px-3 py-1 text-[12px] font-medium"
                  style={{
                    background: isDarkHero ? "rgba(255,255,255,0.1)" : "var(--cs-surface)",
                    color: isDarkHero ? "#ffffff" : "var(--cs-text)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
            <p
              className="font-mono-code text-[12px]"
              style={{ color: isDarkHero ? "rgba(255,255,255,0.6)" : "var(--cs-muted)" }}
            >
              Vai trò: {project.roleSummary}
            </p>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#0b1626] shadow-2xl">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Sticky Section Anchor Bar */}
      <div className="sticky top-[57px] z-20 hidden border-b border-[var(--cs-border)] bg-[var(--cs-bg)]/90 backdrop-blur-md lg:block">
        <div className="mx-auto flex max-w-[1360px] items-center gap-8 px-10 py-3.5 text-[13px] font-medium">
          {project.sections.map((sec, idx) => (
            <a
              key={sec.id}
              href={`#cs-${sec.id}`}
              className="opacity-70 transition hover:opacity-100"
            >
              0{idx + 1}. {sec.label}
            </a>
          ))}
        </div>
      </div>

      {/* Editorial 2-Column Narrative Sections */}
      <div className="mx-auto flex max-w-[1360px] flex-col gap-20 px-6 py-16 md:px-10 md:py-24">
        {project.sections.map((sec) => (
          <section
            key={sec.id}
            id={`cs-${sec.id}`}
            className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-16"
          >
            <div className="flex flex-col gap-6">
              <h2
                className="font-semibold tracking-[-0.015em]"
                style={{ fontSize: "clamp(24px, 2.2vw, 34px)", lineHeight: 1.18 }}
              >
                {sec.title}
              </h2>
              {sec.blocks.map((b) => (
                <div key={b.overline} className="space-y-2">
                  <h3
                    className="text-[12px] font-semibold tracking-[0.04em] uppercase"
                    style={{ color: "var(--cs-muted)" }}
                  >
                    {b.overline}
                  </h3>
                  <p className="text-[15.5px] leading-[1.65] opacity-90">{b.body}</p>
                </div>
              ))}
            </div>

            <div
              className="flex flex-col justify-between gap-6 rounded-[24px] border border-[var(--cs-border)] p-7 md:p-9"
              style={{ background: "var(--cs-surface)" }}
            >
              {sec.metric && (
                <div className="border-b border-[var(--cs-border)] pb-6">
                  <p
                    className="display text-[clamp(42px,4.5vw,64px)]"
                    style={{ color: "var(--cs-accent)" }}
                  >
                    {sec.metric.value}
                  </p>
                  <p className="mt-2 text-[14px]" style={{ color: "var(--cs-muted)" }}>
                    {sec.metric.caption}
                  </p>
                </div>
              )}

              <ul className="space-y-3.5">
                {sec.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.5]">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0"
                      style={{ color: "var(--cs-accent)" }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {/* Case Study Footer (.csf) */}
      <footer className="border-t border-[var(--cs-border)] px-6 py-20 text-center md:px-10">
        <h2 className="display mx-auto max-w-[900px] text-[clamp(30px,3.9vw,54px)] leading-none">
          Có dự án thú vị cần xây cùng nhau?
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-medium transition hover:opacity-90"
            style={{
              background: project.theme === "dark" ? "#ffffff" : "#111517",
              color: project.theme === "dark" ? "#000000" : "#ffffff",
            }}
          >
            <span>Mở kho mã nguồn</span>
            <ArrowUpRight className="size-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}?subject=Trao đổi về dự án ${project.title}`}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--cs-border)] px-6 text-[14px] font-medium transition hover:opacity-80"
          >
            <span>Email {PROFILE.brand}</span>
          </a>
        </div>
      </footer>
    </motion.div>
  );
}
