import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronUp } from "lucide-react";

const NAV_ITEMS = [
  { href: "#top", label: "Đầu trang" },
  { href: "#work", label: "Dự án" },
  { href: "#side-quests", label: "Side Quests" },
  { href: "#highlights", label: "Tư duy" },
  { href: "#about", label: "Về mình" },
] as const;

type FloatingNavProps = {
  hidden?: boolean;
};

export function FloatingNav({ hidden = false }: FloatingNavProps) {
  const [activeHref, setActiveHref] = useState<string>("#top");
  const [jumpDist, setJumpDist] = useState(1);
  const [jumpCount, setJumpCount] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollHidden, setScrollHidden] = useState(false);

  const prevIndexRef = useRef(0);
  const lastScrollYRef = useRef(0);

  // Track active section via scroll position
  useEffect(() => {
    const updateActive = () => {
      const mid = window.scrollY + window.innerHeight * 0.45;
      let current: string = NAV_ITEMS[0].href;
      for (const item of NAV_ITEMS) {
        const el = document.querySelector(item.href);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= mid) current = item.href;
      }
      setActiveHref((prev) => {
        if (prev !== current) {
          const nextIdx = NAV_ITEMS.findIndex((n) => n.href === current);
          if (nextIdx >= 0) {
            setJumpDist(Math.max(1, Math.abs(nextIdx - prevIndexRef.current)));
            setJumpCount((c) => c + 1);
            prevIndexRef.current = nextIdx;
          }
        }
        return current;
      });

      // Auto-hide mobile nav on downward scroll
      const dy = window.scrollY - lastScrollYRef.current;
      if (Math.abs(dy) > 10) {
        setScrollHidden(dy > 0 && window.scrollY > 160);
        lastScrollYRef.current = window.scrollY;
      }
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: "smooth" });
  };

  if (hidden) return null;

  const activeItem = NAV_ITEMS.find((i) => i.href === activeHref) ?? NAV_ITEMS[0];

  return (
    <nav
      aria-label="Điều hướng chính"
      data-hidden={scrollHidden && !mobileOpen ? "" : undefined}
      className="no-print pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-6 max-[560px]:bottom-[calc(16px+env(safe-area-inset-bottom))]"
    >
      <div className="nav-slide relative flex flex-col items-center justify-center">
        {/* Mobile (< 560px) Expandable Dynamic-Island Pill */}
        <div className="pointer-events-auto relative min-[560px]:hidden">
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.94 }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="glass mb-2 flex w-[236px] flex-col gap-1 overflow-hidden rounded-[26px] p-1.5 shadow-[0_16px_40px_-12px_rgba(8,28,64,0.5)]"
              >
                {NAV_ITEMS.map((item) => {
                  const isActive = item.href === activeHref;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavigate(e, item.href)}
                      className={`rounded-[20px] px-4 py-2.5 text-[13.5px] font-medium transition ${
                        isActive ? "bg-white/20 text-white" : "text-white/85 hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          <div
            className="glass flex items-center gap-1.5 rounded-[32px] p-[6px] shadow-[0_12px_32px_-12px_rgba(20,60,120,0.45)]"
            style={{
              backdropFilter: "blur(16px) saturate(135%) url(#glass-pill)",
              WebkitBackdropFilter: "blur(16px) saturate(135%) url(#glass-pill)",
            }}
          >
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              className="flex items-center gap-2 rounded-[48px] bg-white/15 px-4 py-2.5 text-[13px] font-medium text-white"
            >
              <span>{activeItem.label}</span>
              <ChevronUp
                className={`size-3.5 transition-transform duration-200 ${mobileOpen ? "rotate-180" : ""}`}
              />
            </button>
            <a
              href="#contact"
              onClick={(e) => handleNavigate(e, "#contact")}
              data-pointer-tint="dark"
              className="rounded-[48px] bg-white px-4 py-2.5 text-[13px] font-semibold text-black"
            >
              Kết nối
            </a>
          </div>
        </div>

        {/* Desktop (>= 560px) Refractive Liquid Glass Pill with Squash-and-Stretch Active Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 130, damping: 18, delay: 0.35 }}
          className="glass pointer-events-auto hidden w-max max-w-[calc(100vw-3rem)] items-center gap-[2px] overflow-hidden rounded-[32px] p-[6px] min-[560px]:flex"
          style={{
            boxShadow: "0 12px 32px -12px rgba(20, 60, 120, 0.42)",
            backdropFilter: "blur(16px) saturate(130%) url(#glass-pill)",
            WebkitBackdropFilter: "blur(16px) saturate(130%) url(#glass-pill)",
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavigate(e, item.href)}
                className="relative z-[2] flex shrink-0 items-center justify-center whitespace-nowrap rounded-[48px] px-[16px] py-3 text-[13px] leading-[1.2] text-white"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-[48px]"
                    transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.8 }}
                  >
                    <motion.span
                      key={`${item.href}-${jumpCount}`}
                      className="block size-full rounded-[48px] bg-white/22"
                      initial={{ scaleX: 1, scaleY: 1 }}
                      animate={{
                        scaleX: [1, 1 + 0.08 * Math.min(jumpDist, 3), 1],
                        scaleY: [1, 1 - 0.04 * Math.min(jumpDist, 3), 1],
                      }}
                      transition={{ duration: 0.46, times: [0, 0.36, 1], ease: [0.32, 0.72, 0, 1] }}
                    />
                  </motion.span>
                )}
                <span className="relative whitespace-nowrap">{item.label}</span>
              </a>
            );
          })}

          <motion.a
            href="#contact"
            onClick={(e) => handleNavigate(e, "#contact")}
            data-pointer-tint="dark"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="relative z-[2] ml-0.5 flex shrink-0 items-center justify-center whitespace-nowrap rounded-[48px] bg-white px-[16px] py-3 text-[13px] font-semibold leading-[1.2] text-black"
          >
            Kết nối
          </motion.a>
        </motion.div>
      </div>
    </nav>
  );
}
