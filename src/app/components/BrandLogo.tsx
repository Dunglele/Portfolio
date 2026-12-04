import { motion } from "motion/react";

type BrandLogoProps = {
  ink?: "white" | "black";
  onClick?: () => void;
  className?: string;
};

/**
 * Top-center qdungdev signature mark with `.logo-hit` transparency checkerboard
 * and `data-pointer="logo"` to trigger the Figma bounding-box selection cursor.
 */
export function BrandLogo({ ink = "white", onClick, className = "" }: BrandLogoProps) {
  const isBlack = ink === "black";

  return (
    <a
      href="#top"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label="qdungdev, về đầu trang"
      data-pointer="logo"
      data-ink={ink}
      className={`logo-hit inline-flex items-center gap-1.5 rounded-[4px] px-3 py-1.5 select-none ${className}`}
    >
      <motion.svg
        viewBox="0 0 214 44"
        width="124"
        height="26"
        fill="none"
        aria-hidden="true"
        className="overflow-visible"
      >
        {/* Minimal calligraphic underscore swoosh */}
        <motion.path
          d="M10 38 C58 34, 146 33, 204 37"
          stroke={isBlack ? "#0a0a0a" : "#ffffff"}
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.72 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.32, 0.72, 0, 1] }}
        />
        <text
          x="107"
          y="27"
          textAnchor="middle"
          fill={isBlack ? "#0a0a0a" : "#ffffff"}
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "26px",
            letterSpacing: "0.04em",
          }}
        >
          QDUNGDEV
        </text>
        <circle
          cx="198"
          cy="24"
          r="3.2"
          fill="#83ff9e"
        />
      </motion.svg>
    </a>
  );
}
