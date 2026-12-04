import { useEffect, useRef } from "react";

/**
 * iPadOS Adaptive Magnetic Pointer (#ipad-pointer)
 * - Free floating frosted dot (.is-free)
 * - Magnetically morphs to wrap buttons/links (.is-block / .is-block.is-dark)
 * - Text I-beam over inputs (.is-text)
 * - Figma Bounding-Box Selection + live W×H dimension pill when hovering logo (.is-png)
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function MagneticCursor() {
  const ptrRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    document.documentElement.classList.add("has-ipad-pointer");
    const el = ptrRef.current;
    if (!el) return;

    let rafId = 0;
    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let curW = 18;
    let curH = 18;
    let curR = 999;
    let visible = false;

    let mode: "free" | "block" | "dark" | "png" | "text" = "free";
    let targetRect: DOMRect | null = null;
    let targetRadius = 16;
    let pngLabel = "";
    let activeLogoEl: HTMLElement | null = null;

    const applyModeClass = () => {
      el.classList.remove("is-free", "is-block", "is-dark", "is-png", "is-text");
      if (mode === "free") el.classList.add("is-free");
      else if (mode === "block") el.classList.add("is-block");
      else if (mode === "dark") el.classList.add("is-block", "is-dark");
      else if (mode === "png") {
        el.classList.add("is-png");
        el.setAttribute("data-size", pngLabel);
      } else if (mode === "text") el.classList.add("is-text");
    };

    const resolveTarget = (raw: EventTarget | null) => {
      if (activeLogoEl) {
        activeLogoEl.removeAttribute("data-png");
        activeLogoEl = null;
      }
      if (!(raw instanceof Element)) {
        mode = "free";
        targetRect = null;
        return;
      }

      const logo = raw.closest<HTMLElement>('[data-pointer="logo"]');
      if (logo) {
        activeLogoEl = logo;
        logo.setAttribute("data-png", "true");
        const r = logo.getBoundingClientRect();
        targetRect = r;
        targetRadius = 0;
        pngLabel = `${Math.round(r.width)} × ${Math.round(r.height)}`;
        mode = "png";
        return;
      }

      const input = raw.closest<HTMLElement>("input, textarea");
      if (input) {
        mode = "text";
        targetRect = null;
        return;
      }

      const interactive = raw.closest<HTMLElement>("a, button");
      if (interactive && !interactive.hasAttribute("data-pointer")) {
        const r = interactive.getBoundingClientRect();
        // Only magnetically snap to compact controls (buttons, pills, links), not giant full-bleed cards
        if (r.width <= 380 && r.height <= 96) {
          targetRect = r;
          const computed = window.getComputedStyle(interactive);
          const parsedR = parseFloat(computed.borderRadius) || 16;
          targetRadius = Math.min(parsedR + 4, 48);
          mode = interactive.getAttribute("data-pointer-tint") === "dark" ? "dark" : "block";
          return;
        }
      }

      mode = "free";
      targetRect = null;
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        curX = mouseX;
        curY = mouseY;
        el.style.opacity = "1";
      }
      resolveTarget(e.target);
      applyModeClass();
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = "0";
      if (activeLogoEl) {
        activeLogoEl.removeAttribute("data-png");
        activeLogoEl = null;
      }
    };

    const tick = () => {
      let destX = mouseX;
      let destY = mouseY;
      let destW = 18;
      let destH = 18;
      let destR = 999;

      if (mode === "text") {
        destW = 3;
        destH = 22;
        destR = 2;
      } else if (targetRect && (mode === "block" || mode === "dark" || mode === "png")) {
        const pad = mode === "png" ? 4 : 4;
        const cx = targetRect.left + targetRect.width / 2;
        const cy = targetRect.top + targetRect.height / 2;
        // Subtle magnetic parallax toward mouse within element bounds
        const pull = mode === "png" ? 0 : 0.12;
        destX = cx + (mouseX - cx) * pull;
        destY = cy + (mouseY - cy) * pull;
        destW = targetRect.width + pad * 2;
        destH = targetRect.height + pad * 2;
        destR = targetRadius;
      }

      const ease = 0.24;
      curX += (destX - curX) * ease;
      curY += (destY - curY) * ease;
      curW += (destW - curW) * ease;
      curH += (destH - curH) * ease;
      curR += (destR - curR) * ease;

      el.style.width = `${curW.toFixed(1)}px`;
      el.style.height = `${curH.toFixed(1)}px`;
      el.style.borderRadius = mode === "png" ? "0px" : `${curR.toFixed(1)}px`;
      el.style.transform = `translate3d(${(curX - curW / 2).toFixed(1)}px, ${(curY - curH / 2).toFixed(1)}px, 0)`;

      rafId = requestAnimationFrame(tick);
    };

    applyModeClass();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-ipad-pointer");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <div id="ipad-pointer" ref={ptrRef} aria-hidden="true" className="no-print" />;
}
