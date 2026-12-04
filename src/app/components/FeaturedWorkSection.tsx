import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_WORK, type FeaturedProject } from "../data/portfolio";

const EASE_APPLE: [number, number, number, number] = [0.32, 0.72, 0, 1];

type FeaturedWorkSectionProps = {
  onSelectProject: (project: FeaturedProject) => void;
};

export function FeaturedWorkSection({ onSelectProject }: FeaturedWorkSectionProps) {
  return (
    <section id="work" className="work relative max-md:snap-start">
      {FEATURED_WORK.map((project, index) => (
        <article
          key={project.id}
          aria-labelledby={`work-${project.id}`}
          className="flex min-h-svh flex-col justify-center pt-[var(--top)] pb-[var(--nav-reserve)] md:h-svh md:snap-start md:snap-normal"
          style={index === 0 ? ({ "--head": "var(--band)" } as React.CSSProperties) : undefined}
        >
          <div className="mx-auto w-[var(--tw)]">
            {/* Consistent Top Band Rhythm across all 3 Full-Viewport Project Articles */}
            {index === 0 ? (
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, ease: EASE_APPLE }}
                className="display mb-6 text-[clamp(22px,2.222vw,32px)] text-white md:mb-10"
              >
                Featured work:
              </motion.h2>
            ) : (
              <div aria-hidden="true" className="h-[var(--band)] max-md:hidden" />
            )}

            {/* Header Row: Display Title + Subtitle (Left) & White Pill CTA (Right) */}
            <div className="flex items-center justify-between gap-6">
              <div className="min-w-0">
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{ duration: 0.65, ease: EASE_APPLE }}
                  style={{ transformOrigin: "0% 50%" }}
                >
                  <h3
                    id={`work-${project.id}`}
                    className="display text-[clamp(36px,10vw,48px)] leading-[0.9] text-white md:text-[clamp(40px,5.17vw,74px)]"
                  >
                    {project.title}
                  </h3>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.45 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: EASE_APPLE }}
                  className="mt-2"
                  style={{ transformOrigin: "0% 50%" }}
                >
                  <p className="text-[clamp(15px,1.39vw,20px)] leading-[1.4] text-white/95">
                    {project.subtitle}
                  </p>
                </motion.div>
              </div>

              {/* Desktop Pill CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE_APPLE }}
                className="shrink-0 max-md:hidden"
                style={{ transformOrigin: "100% 50%" }}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  data-pointer-tint="dark"
                  className="inline-flex h-10 items-center gap-3 rounded-full bg-white px-[18px] text-[14px] font-medium text-black shadow-[0_10px_24px_-8px_rgba(8,28,64,0.35)] transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.03] active:scale-[0.96]"
                >
                  <span>Xem dự án</span>
                  <ArrowUpRight className="size-4" />
                </button>
              </motion.div>
            </div>

            {/* 16:9 Rounded-20 Teaser Stage */}
            <motion.button
              type="button"
              onClick={() => onSelectProject(project)}
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.1, ease: EASE_APPLE }}
              aria-label={`Mở case study ${project.title}`}
              className="work-teaser group relative mt-6 block overflow-hidden rounded-[20px] bg-[#0b1626] text-left shadow-[0_28px_70px_-24px_rgba(8,28,64,0.48)] ring-1 ring-white/25 max-md:mt-5"
            >
              <img
                src={project.image}
                alt={project.imageAlt}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.035]"
              />
              {/* Subtle vignette + stack tags */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060e]/80 via-[#04060e]/10 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 md:inset-x-6 md:bottom-6">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="glass rounded-full px-3 py-1 text-[12px] font-medium text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="glass hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium text-white transition-transform duration-300 group-hover:translate-x-0.5 md:inline-flex">
                  {project.category} · {project.year}
                </span>
              </div>
            </motion.button>

            {/* Mobile Pill CTA */}
            <div className="mt-[18px] md:hidden">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                data-pointer-tint="dark"
                className="inline-flex h-10 items-center gap-3 rounded-full bg-white px-[18px] text-[14px] font-medium text-black shadow-md"
              >
                <span>Xem dự án</span>
                <ArrowUpRight className="size-4" />
              </button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
