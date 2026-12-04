import { motion } from "motion/react";
import { PROFILE, type ResumeRoleId } from "../data/portfolio";

const EASE_APPLE: [number, number, number, number] = [0.32, 0.72, 0, 1];

type AtmosphericFooterProps = {
  onOpenResume: (role?: ResumeRoleId) => void;
};

export function AtmosphericFooter({ onOpenResume }: AtmosphericFooterProps) {
  return (
    <footer
      id="site-footer"
      className="snap-section relative z-40 h-[736px] overflow-hidden max-md:h-[520px]"
    >
      {/* Layer 0: Giant Wordmark Rising Behind the Green Hill Crest */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: "24%" }}
        whileInView={{ opacity: 1, y: "0%" }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: EASE_APPLE }}
        className="pointer-events-none absolute top-[17.8%] left-[4.03%] z-0 w-[91.96%] select-none"
      >
        <svg viewBox="0 0 1346 380" className="h-auto w-full overflow-visible">
          <defs>
            <linearGradient id="wordmarkGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
              <stop offset="72%" stopColor="#dff0ff" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#b8dbff" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <text
            x="673"
            y="296"
            textAnchor="middle"
            fill="url(#wordmarkGrad)"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "300px",
              letterSpacing: "0.02em",
            }}
          >
            QDUNGDEV
          </text>
        </svg>
      </motion.div>

      {/* Layer 1: Sunlit Rolling Green Hill Horizon (bottom 70%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[70%] overflow-hidden"
      >
        <svg
          viewBox="0 0 1600 540"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-[-12%] h-full w-[124%] max-w-none"
        >
          <defs>
            <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6bbd5b" />
              <stop offset="100%" stopColor="#2e7236" />
            </linearGradient>
            <linearGradient id="hillMid" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#7ed05f" />
              <stop offset="48%" stopColor="#469943" />
              <stop offset="100%" stopColor="#1f5327" />
            </linearGradient>
            <linearGradient id="hillFront" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="#64b94c" />
              <stop offset="45%" stopColor="#357d36" />
              <stop offset="100%" stopColor="#14351a" />
            </linearGradient>
          </defs>

          {/* Back rolling ridge */}
          <path
            d="M0 245 Q420 110 860 190 T1600 175 L1600 540 L0 540 Z"
            fill="url(#hillBack)"
          />
          {/* Sunlit center meadow */}
          <path
            d="M0 205 Q520 88 1060 212 T1600 220 L1600 540 L0 540 Z"
            fill="url(#hillMid)"
          />
          {/* Foreground deep grass slope */}
          <path
            d="M0 305 Q640 215 1180 285 T1600 265 L1600 540 L0 540 Z"
            fill="url(#hillFront)"
          />
        </svg>
      </div>

      {/* Layer 2: Flapping SVG Butterfly (wingbeat 0.16s & wingbeat-lag 0.16s) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[31%] z-20 h-0"
      >
        <motion.div
          animate={{ x: [-18, 22, -18], y: [0, -14, 4, -8, 0], rotate: [-6, 8, -4] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-0"
        >
          <div className="w-[34px] -translate-x-1/2 max-md:w-[26px]">
            <svg viewBox="0 0 40 34" className="w-full overflow-visible drop-shadow-md">
              <g
                style={{
                  animation: "wingbeat 0.16s ease-in-out 0s infinite",
                  transformOrigin: "20px 17px",
                }}
              >
                <ellipse cx="21.5" cy="8" rx="6.3" ry="9.4" transform="rotate(-20 21.5 8)" fill="#FBB042" />
                <ellipse cx="13.6" cy="13.2" rx="6" ry="4.9" transform="rotate(-28 13.6 13.2)" fill="#F2922E" />
              </g>
              <g
                style={{
                  animation: "wingbeat-lag 0.16s ease-in-out 0.02s infinite",
                  transformOrigin: "20px 17px",
                }}
              >
                <ellipse cx="21.5" cy="26" rx="6.3" ry="9.4" transform="rotate(20 21.5 26)" fill="#F2922E" />
                <ellipse cx="13.6" cy="20.8" rx="6" ry="4.9" transform="rotate(28 13.6 20.8)" fill="#E4761B" />
              </g>
              <path d="M13 17 Q20 15.6 28 17 Q20 18.4 13 17 Z" fill="#5C442E" />
              <circle cx="29.2" cy="17" r="1.8" fill="#5C442E" />
              <path
                d="M30.4 16 C33 14 34.5 13 36 12 M30.4 18 C33 20 34.5 21 36 22"
                stroke="#5C442E"
                strokeWidth="0.8"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* 7-Stop Bottom Dark Scrim for High Link Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[207px] max-md:h-[calc(240px+env(safe-area-inset-bottom))]"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.650) 0%, rgba(0,0,0,0.559) 15%, rgba(0,0,0,0.416) 35%, rgba(0,0,0,0.260) 52%, rgba(0,0,0,0.143) 65%, rgba(0,0,0,0.052) 82%, rgba(0,0,0,0.000) 100%)",
        }}
      />

      {/* Minimal Contact Links Row */}
      <nav
        aria-label="Liên hệ"
        className="absolute inset-x-0 bottom-[108px] z-20 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 px-6 text-[14px] leading-[1.35] text-white max-md:bottom-[calc(140px+env(safe-area-inset-bottom))]"
      >
        <a
          href={`mailto:${PROFILE.email}`}
          className="[text-shadow:0_1px_10px_rgba(16,40,12,0.75)] opacity-90 transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:opacity-100"
        >
          Email
        </a>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="[text-shadow:0_1px_10px_rgba(16,40,12,0.75)] opacity-90 transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:opacity-100"
        >
          GitHub
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="[text-shadow:0_1px_10px_rgba(16,40,12,0.75)] opacity-90 transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:opacity-100"
        >
          LinkedIn
        </a>
        <a
          href={PROFILE.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="[text-shadow:0_1px_10px_rgba(16,40,12,0.75)] opacity-90 transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:opacity-100"
        >
          Instagram
        </a>
        <button
          type="button"
          onClick={() => onOpenResume("ba")}
          className="[text-shadow:0_1px_10px_rgba(16,40,12,0.75)] opacity-90 transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:opacity-100"
        >
          Resume
        </button>
      </nav>

      {/* Subtle Domain Credit */}
      <p className="font-mono-code pointer-events-none absolute inset-x-0 bottom-[78px] z-20 text-center text-[11px] tracking-wider text-white/65 max-md:bottom-[calc(112px+env(safe-area-inset-bottom))]">
        © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.domain}
      </p>
    </footer>
  );
}
