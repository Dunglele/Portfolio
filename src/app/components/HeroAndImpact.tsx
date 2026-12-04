import { useState, type MouseEvent } from "react";
import { motion } from "motion/react";
import { FEATURED_WORK, PROFILE } from "../data/portfolio";

const EASE_APPLE: [number, number, number, number] = [0.32, 0.72, 0, 1];

// 28 tiles (7 columns × 4 rows) for the 3D tilted Hero showcase wall
const HERO_TILES = [
  { kind: "code", label: "Spring Boot", sub: "5Theway API", bg: "#0c182c" },
  { kind: "img", src: FEATURED_WORK[0].image, label: "YOLOv11 · HCMC" },
  { kind: "metric", label: "15 REPOS", sub: "github.com/Dunglele", bg: "#0f2242" },
  { kind: "img", src: FEATURED_WORK[1].image, label: "5Theway UI/UX" },
  { kind: "code", label: "FastAPI × Django", sub: "REST & Admin", bg: "#0b1b36" },
  { kind: "img", src: FEATURED_WORK[2].image, label: "CaloViet AI" },
  { kind: "metric", label: "0 → 1", sub: "SRS → Production", bg: "#10284c" },

  { kind: "img", src: FEATURED_WORK[1].image, label: "Streetwear UX" },
  { kind: "code", label: "TypeScript", sub: "AxistPhoneStore", bg: "#0a172e" },
  { kind: "img", src: PROFILE.avatar, label: "qdungdev · GnuD" },
  { kind: "metric", label: "DEEP LEARNING", sub: "Computer Vision", bg: "#0d2346" },
  { kind: "img", src: FEATURED_WORK[0].image, label: "Traffic Analytics" },
  { kind: "code", label: "MERN Stack", sub: "Face Detect AI", bg: "#0d1f3d" },
  { kind: "img", src: FEATURED_WORK[2].image, label: "Food Vision" },

  { kind: "metric", label: "FIGMA", sub: "Design Systems", bg: "#0c2040" },
  { kind: "img", src: FEATURED_WORK[2].image, label: "Health Tracking" },
  { kind: "code", label: "C# / .NET", sub: "SmartS Commerce", bg: "#091830" },
  { kind: "img", src: FEATURED_WORK[0].image, label: "Crawl + Annotate" },
  { kind: "metric", label: "QDUNGDEV", sub: "qdungdev.id.vn", bg: "#112b54" },
  { kind: "img", src: FEATURED_WORK[1].image, label: "Java Storefront" },
  { kind: "code", label: "Business Analysis", sub: "SRS & Flows", bg: "#0b1d3a" },
];

const IMPACT_LETTERS = ["I", "M", "P", "A", "C", "T"];

export function HeroAndImpact() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleImpactMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 14, ry: nx * 18 });
  };

  const handleImpactLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <>
      {/* ============================================================
          STAGE 1 — HERO (#top) WITH 7-COLUMN 3D PERSPECTIVE WALL
         ============================================================ */}
      <section
        id="top"
        className="snap-section relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden"
      >
        {/* 3D Tilted 7-Column Showcase Wall */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 0%, #000 14%, #000 70%, transparent 98%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 14%, #000 70%, transparent 98%)",
          }}
        >
          <div className="absolute inset-0 overflow-hidden" style={{ perspective: "1200px" }}>
            <motion.div
              initial={{ opacity: 0, scale: 1.12 }}
              animate={{ opacity: 0.42, scale: 1.06 }}
              transition={{ duration: 1.1, ease: EASE_APPLE }}
              className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2"
              style={{
                width: "150%",
                gridTemplateColumns: "repeat(7, 1fr)",
                gridAutoRows: "clamp(110px, 16.2vw, 240px)",
                gap: "clamp(12px, 1.67vw, 24px)",
                transform: "translate(-50%, -50%) rotateX(6deg) scale(1.06)",
              }}
            >
              {HERO_TILES.map((tile, idx) => (
                <div
                  key={idx}
                  className="relative overflow-hidden rounded-[14px] border border-white/15 shadow-lg"
                  style={{ background: tile.bg ?? "#0b1626" }}
                >
                  {tile.kind === "img" && tile.src ? (
                    <>
                      <img
                        src={tile.src}
                        alt=""
                        loading="eager"
                        decoding="async"
                        className="size-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#04060e]/80 via-transparent to-transparent" />
                      <span className="font-mono-code absolute bottom-2.5 left-3 text-[10px] tracking-wider text-white/75 uppercase">
                        {tile.label}
                      </span>
                    </>
                  ) : (
                    <div className="flex size-full flex-col justify-between p-4">
                      <span className="h-1.5 w-8 rounded-full bg-[#53a4ff]/60" />
                      <div>
                        <p className="display text-[clamp(16px,2vw,28px)] text-white/90">{tile.label}</p>
                        <p className="font-mono-code mt-1 text-[10px] text-white/55">{tile.sub}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Dual Scrim + Radial Blur behind Hero Text for Crisp Legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[54%]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(8,28,64,0) 0%, rgba(8,28,64,0.28) 55%, rgba(8,28,64,0.42) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 z-[5] h-[36vh] w-[min(1100px,96vw)] -translate-x-1/2"
          style={{
            bottom: "calc(11vh + 70px - 18vh)",
            background:
              "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(8,28,64,0.74) 0%, rgba(8,28,64,0.46) 45%, rgba(8,28,64,0) 100%)",
            backdropFilter: "blur(5px)",
            WebkitBackdropFilter: "blur(5px)",
            maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 0%, #000 35%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 0%, #000 35%, transparent 100%)",
          }}
        />

        {/* Hero Typography Anchored Near Bottom */}
        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-[13vh] max-md:pb-[calc(116px+env(safe-area-inset-bottom))]">
          <div className="mx-auto flex max-w-[820px] flex-col items-center gap-4 text-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: EASE_APPLE }}
              className="max-w-[580px] text-[16px] leading-[1.2] text-white [text-shadow:0_1px_14px_rgba(8,28,64,0.75)]"
            >
              Lê Đỗ Quang Dũng · Backend, Business Analysis &amp; UI/UX
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: EASE_APPLE }}
              className="display whitespace-nowrap text-[clamp(36px,5.6vw,84px)] max-md:text-[min(12.2vw,62px)] text-white [text-shadow:0_2px_28px_rgba(8,28,64,0.65)]"
            >
              Product Builder
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: EASE_APPLE }}
              className="font-mono-code text-[12px] tracking-[0.14em] text-white/75 uppercase [text-shadow:0_1px_12px_rgba(8,28,64,0.8)]"
            >
              {PROFILE.domain} · TP. Hồ Chí Minh
            </motion.p>
          </div>
        </div>
      </section>

      {/* ============================================================
          STAGE 2 — IMPACT STATEMENT (#impact) WITH SCULPTED 3D LETTERS
         ============================================================ */}
      <section
        id="impact"
        className="snap-section relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6"
      >
        <div className="relative z-10 flex w-full max-w-[680px] flex-col items-center gap-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ duration: 0.75, ease: EASE_APPLE }}
            className="display sky-legible text-[clamp(32px,4.4vw,64px)] text-white"
          >
            Thích xây những sản phẩm thực sự tạo ra
            <span className="sr-only"> impact</span>
          </motion.h2>

          {/* Interactive 3D Sculpted Floating "IMPACT" Letters */}
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.78 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            onMouseMove={handleImpactMove}
            onMouseLeave={handleImpactLeave}
            className="relative w-full max-w-[860px] py-4 select-none"
            style={{ perspective: "1000px" }}
          >
            <div
              className="impact-float flex items-center justify-center gap-[clamp(6px,1.4vw,18px)] transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: "preserve-3d",
                filter: "drop-shadow(0 22px 26px rgba(28, 78, 140, 0.34))",
              }}
            >
              {IMPACT_LETTERS.map((letter, idx) => (
                <motion.span
                  key={letter}
                  whileHover={{ y: -14, rotateZ: idx % 2 === 0 ? -4 : 4, scale: 1.07 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className="display relative inline-flex items-center justify-center text-[clamp(68px,13.5vw,164px)] leading-none text-white"
                  style={{
                    background:
                      "linear-gradient(180deg, #ffffff 0%, #f1f7ff 52%, #b9dcff 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textShadow:
                      "0 1px 0 rgba(255,255,255,0.9), 0 4px 0 rgba(190,224,255,0.65), 0 8px 0 rgba(120,180,245,0.45), 0 12px 18px rgba(14,45,92,0.28)",
                    transform: `translateZ(${(idx % 3) * 14}px) rotate(${(idx - 2.5) * 1.4}deg)`,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 0.9, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, delay: 0.15, ease: EASE_APPLE }}
            className="max-w-[460px] text-[clamp(15px,1.25vw,18px)] leading-[1.5] text-white/90"
          >
            Giao điểm giữa kiến trúc Backend, phân tích nghiệp vụ SRS, UI/UX chỉn chu và AI ứng dụng.
          </motion.p>
        </div>
      </section>
    </>
  );
}
