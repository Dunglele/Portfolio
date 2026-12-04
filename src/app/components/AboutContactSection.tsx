import { useRef, useState, type MouseEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { FileText, Mail } from "lucide-react";
import { PROFILE, type ResumeRoleId } from "../data/portfolio";

type AboutContactSectionProps = {
  onOpenResume: (role?: ResumeRoleId) => void;
};

export function AboutContactSection({ onOpenResume }: AboutContactSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Phase 1: Giant skills softly recede as Phase 2 card rises into center
  const skillsOpacity = useTransform(scrollYProgress, [0, 0.36, 0.62], [1, 0.92, 0.14]);
  const skillsScale = useTransform(scrollYProgress, [0.25, 0.72], [1, 0.92]);
  const skillsY = useTransform(scrollYProgress, [0.25, 0.72], [0, -32]);

  // Phase 2: Floating Liquid Glass Profile Card glides from below viewport to center
  const cardY = useTransform(scrollYProgress, [0.16, 0.68], ["86svh", "0svh"]);
  const cardOpacity = useTransform(scrollYProgress, [0.14, 0.42], [0, 1]);
  const cardContentOpacity = useTransform(scrollYProgress, [0.46, 0.72], [0, 1]);
  const cardContentY = useTransform(scrollYProgress, [0.46, 0.72], [22, 0]);

  // Interactive Polaroid radial spotlight reveal (.ac-suits)
  const [spot, setSpot] = useState({ x: 140, y: 140, active: false });

  const handlePhotoMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="ac snap-section relative"
      style={{ "--pin-d": "165svh", "--pin-m": "125svh" } as React.CSSProperties}
    >
      <div ref={trackRef} className="ac-track">
        <div className="ac-stage">
          {/* Phase 1 — Giant Skills Stack */}
          <motion.div
            className="ac-skills"
            style={{ opacity: skillsOpacity, scale: skillsScale, y: skillsY }}
          >
            <h2
              id="about-heading"
              className="display text-[clamp(22px,2.222vw,32px)] text-white"
            >
              Những gì mình xây:
            </h2>

            <ul className="ac-skills-list display">
              <li className="ac-skills-line">Backend &amp; APIs</li>
              <li className="ac-skills-line">AI &amp; Vision</li>
              <li className="ac-skills-line">
                0{" "}
                <span className="sr-only">→</span>
                <svg aria-hidden="true" className="ac-glyph" viewBox="0 0 1000 700">
                  <path
                    d="M60 350H900M640 120L900 350L640 580"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="92"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>{" "}
                1 Products
              </li>
              <li className="ac-skills-line">System &amp; SRS</li>
              <li className="ac-skills-line">UI/UX &amp; Web</li>
            </ul>
          </motion.div>

          {/* Phase 2 — Floating Liquid Glass Profile Card (.ac-card) */}
          <div className="ac-card">
            <motion.div
              className="absolute inset-0"
              style={{ y: cardY, opacity: cardOpacity }}
            >
              {/* Refractive Liquid Glass Body */}
              <div
                aria-hidden="true"
                className="ac-glass"
                style={{
                  backdropFilter: "blur(14px) saturate(140%) url(#glass-card)",
                  WebkitBackdropFilter: "blur(14px) saturate(140%) url(#glass-card)",
                }}
              />

              {/* Tilted -5.67deg Polaroid Frame with Cursor Spotlight Reveal */}
              <div
                className="ac-photo cursor-pointer"
                onMouseMove={handlePhotoMove}
                onMouseEnter={() => setSpot((s) => ({ ...s, active: true }))}
                onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
              >
                <div className="ac-window">
                  <img
                    src={PROFILE.avatar}
                    alt={`Ảnh chân dung ${PROFILE.fullName}`}
                    className="size-full object-cover object-top select-none"
                    draggable={false}
                  />

                  {/* Alternate "GnuD Blueprint Mode" Layer Revealed by Radial Cursor Spotlight */}
                  <div
                    aria-hidden="true"
                    className="ac-suits flex flex-col justify-between bg-gradient-to-br from-[#071a38] via-[#0e3975] to-[#1d6fd6] p-5 text-white"
                    style={
                      {
                        "--x": `${spot.x}px`,
                        "--y": `${spot.y}px`,
                        "--r": spot.active ? "135px" : "0px",
                        opacity: spot.active ? 1 : 0,
                      } as React.CSSProperties
                    }
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono-code text-[#83ff9e]">
                      <span>@{PROFILE.nickname}</span>
                      <span>HCMC · VN</span>
                    </div>
                    <div className="text-center">
                      <p className="display text-[36px] leading-none text-white">QDUNGDEV</p>
                      <p className="font-mono-code mt-1.5 text-[10px] text-white/80">
                        Java · Python · TypeScript · Figma
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono-code text-white/75">
                      <span>github.com/Dunglele</span>
                      <span>15 repos</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Identity + Status Pill + Dual CTA Row */}
              <motion.p
                className="ac-name display"
                style={{ opacity: cardContentOpacity, y: cardContentY }}
              >
                {PROFILE.shortName}
              </motion.p>

              <motion.div
                className="ac-pill"
                style={{ opacity: cardContentOpacity, y: cardContentY }}
              >
                <span aria-hidden="true" />
                Sẵn sàng cho Dự án &amp; Cơ hội
              </motion.div>

              <motion.div
                className="ac-buttons"
                style={{ opacity: cardContentOpacity, y: cardContentY }}
              >
                <a
                  href={`mailto:${PROFILE.email}?subject=Kết nối cùng qdungdev`}
                  data-pointer-tint="dark"
                  className="contact-button contact-button-primary"
                >
                  <Mail className="size-4" />
                  <span>Gửi Email</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenResume("ba")}
                  className="contact-button contact-button-glass"
                >
                  <FileText className="size-4" />
                  <span>Xem CV (PDF)</span>
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Anchor so jumping to #contact lands cleanly on the fully formed Profile Card */}
        <div id="contact" className="ac-anchor" aria-hidden="true" />
      </div>
    </section>
  );
}
