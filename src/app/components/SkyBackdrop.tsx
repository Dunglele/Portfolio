import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { motion, useScroll, useTransform } from "motion/react";

type StarDef = {
  id: number;
  left: number;
  top: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  still: boolean;
};

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function CloudShape({
  width,
  height,
  className = "",
  style,
}: {
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 600 240"
      width={width}
      height={height}
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={style}
    >
      <defs>
        <radialGradient id="cloudGrad" cx="50%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="65%" stopColor="#eef6ff" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#d8ebff" stopOpacity="0" />
        </radialGradient>
        <filter id="cloudBlur" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <g filter="url(#cloudBlur)" fill="url(#cloudGrad)">
        <ellipse cx="160" cy="148" rx="120" ry="52" />
        <ellipse cx="265" cy="108" rx="112" ry="72" />
        <ellipse cx="378" cy="122" rx="108" ry="62" />
        <ellipse cx="458" cy="154" rx="95" ry="44" />
        <ellipse cx="300" cy="164" rx="210" ry="48" />
      </g>
    </svg>
  );
}

export function SkyBackdrop() {
  const { scrollY } = useScroll();
  const [dimFactor, setDimFactor] = useState(1);

  // Deterministic starfield across the upper night-to-dawn sky
  const stars = useMemo<StarDef[]>(() => {
    const rand = seededRandom(202604);
    return Array.from({ length: 110 }, (_, i) => ({
      id: i,
      left: rand() * 100,
      top: rand() * 44, // concentrated in the night / dusk portion of the 300svh gradient
      size: 0.7 + rand() * 1.9,
      opacity: 0.22 + rand() * 0.65,
      duration: 2.4 + rand() * 3.1,
      delay: rand() * 3.0,
      still: rand() > 0.38,
    }));
  }, []);

  // Context-aware cloud dimming when #work or #highlights are prominent
  useEffect(() => {
    const denseIds = ["work", "highlights"];
    const onScroll = () => {
      const vh = window.innerHeight || 800;
      let maxOverlap = 0;
      for (const id of denseIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const visible = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
        maxOverlap = Math.max(maxOverlap, visible / vh);
      }
      // Smoothly dim clouds down to 0.42 opacity in dense sections
      const target = 1 - Math.min(1, maxOverlap) * 0.58;
      setDimFactor(target);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Clouds fade in smoothly once leaving the dark hero sky (> 70% of 1st viewport)
  const cloudsBaseOpacity = useTransform(scrollY, (y) => {
    const vh = typeof window !== "undefined" ? Math.max(1, window.innerHeight) : 900;
    return Math.max(0, Math.min(1, (y - 0.65 * vh) / (0.6 * vh)));
  });

  const layer1Y = useTransform(scrollY, (y) => -(y * 0.12) % 1400);
  const layer2Y = useTransform(scrollY, (y) => -(y * 0.22) % 1600);
  const layer3Y = useTransform(scrollY, (y) => -(y * 0.34) % 1800);

  return (
    <>
      {/* 10-Stop Sky Progression (300svh) + Starfield (z-index: -2) */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute inset-x-0 top-0 h-[300svh] overflow-hidden"
        style={{
          zIndex: -2,
          background:
            "linear-gradient(to bottom, #04060e 0%, #070f24 14%, #0a1c40 28%, #0e2d5c 42%, #153f7e 56%, #1d55a0 66%, #2f7ed2 74%, #4499f0 80%, #53a4ff 84%, #53a4ff 100%)",
        }}
      >
        {stars.map((s) => (
          <span
            key={s.id}
            data-star={s.still ? "still" : ""}
            className="absolute rounded-full bg-white"
            style={
              {
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                opacity: s.opacity,
                "--a": s.opacity.toFixed(3),
                animation: `twinkle ${s.duration.toFixed(2)}s ease-in-out ${s.delay.toFixed(2)}s infinite`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* 3-Layer Parallax Clouds with Context-Aware Dimming (z-index: -1) */}
      <motion.div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 overflow-hidden"
        style={{ zIndex: -1, opacity: cloudsBaseOpacity }}
      >
        <div
          className="absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
          style={{ opacity: dimFactor }}
        >
          {/* Layer 1: Distant (opacity 0.38) */}
          <motion.div className="absolute inset-x-0 top-0 will-change-transform" style={{ y: layer1Y, opacity: 0.38 }}>
            <CloudShape width={680} height={270} className="absolute -left-[8vw] top-[12vh]" />
            <CloudShape width={720} height={290} className="absolute -right-[10vw] top-[62vh]" />
            <CloudShape width={640} height={250} className="absolute left-[18vw] top-[120vh]" />
          </motion.div>

          {/* Layer 2: Mid (opacity 0.60) */}
          <motion.div className="absolute inset-x-0 top-0 will-change-transform" style={{ y: layer2Y, opacity: 0.6 }}>
            <CloudShape width={760} height={300} className="absolute -right-[14vw] top-[24vh]" />
            <CloudShape width={700} height={280} className="absolute -left-[12vw] top-[86vh]" />
            <CloudShape width={780} height={310} className="absolute right-[6vw] top-[148vh]" />
          </motion.div>

          {/* Layer 3: Foreground soft mist (opacity 0.82) */}
          <motion.div className="absolute inset-x-0 top-0 will-change-transform" style={{ y: layer3Y, opacity: 0.82 }}>
            <CloudShape width={820} height={320} className="absolute -left-[18vw] top-[46vh]" />
            <CloudShape width={860} height={340} className="absolute -right-[18vw] top-[110vh]" />
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
