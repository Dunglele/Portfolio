import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FileText, Github, Mail, X } from "lucide-react";
import { PROFILE, WORK_NOTIFICATIONS, type NotificationNote, type ResumeRoleId } from "../data/portfolio";

const EASE_APPLE: [number, number, number, number] = [0.32, 0.72, 0, 1];

type NotificationStackSectionProps = {
  onOpenResume: (role: ResumeRoleId) => void;
};

export function NotificationStackSection({ onOpenResume }: NotificationStackSectionProps) {
  const [selected, setSelected] = useState<NotificationNote | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const triggerAction = (note: NotificationNote) => {
    setSelected(null);
    if (note.actionType === "resume-ba") onOpenResume("ba");
    else if (note.actionType === "resume-backend") onOpenResume("backend");
    else if (note.actionType === "resume-uiux") onOpenResume("uiux");
    else if (note.actionType === "github") window.open(PROFILE.github, "_blank", "noopener,noreferrer");
    else if (note.actionType === "email") window.location.href = `mailto:${PROFILE.email}`;
  };

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="ion snap-section relative px-4 pt-[72px] pb-[clamp(96px,14vh,140px)] md:flex md:min-h-svh md:flex-col md:justify-center md:px-8 md:pb-[var(--nav-reserve)]"
    >
      <div className="ion-group mx-auto">
        {/* Left Display Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.7, ease: EASE_APPLE }}
          className="shrink-0"
        >
          <h2
            id="highlights-heading"
            className="ion-heading sky-legible display text-white"
            style={{ fontSize: "clamp(36px, 4.444vw, 64px)", lineHeight: 0.92 }}
          >
            Cách mình
            <br />
            làm sản phẩm.
          </h2>
          <p className="mt-4 max-w-[300px] text-[15px] leading-[1.5] text-white/85">
            Chạm vào từng thông báo để xem sâu hơn về tư duy phân tích, công nghệ và định hướng của{" "}
            <span className="font-semibold text-white">{PROFILE.brand}</span>.
          </p>
        </motion.div>

        {/* Right: iOS Lock Screen Liquid Glass Notification Stack */}
        <div className="ion-list relative">
          {WORK_NOTIFICATIONS.map((note, idx) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 22, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: EASE_APPLE }}
              className="relative"
              style={{ zIndex: WORK_NOTIFICATIONS.length - idx }}
            >
              <button
                type="button"
                onClick={() => setSelected(note)}
                aria-expanded={selected?.id === note.id}
                aria-haspopup="dialog"
                className="ion-card"
              >
                <span
                  aria-hidden="true"
                  className="ion-glass"
                  style={{
                    backdropFilter: "blur(10px) brightness(1.06) url(#glass-notification)",
                    WebkitBackdropFilter: "blur(10px) brightness(1.06) url(#glass-notification)",
                  }}
                />
                <span className="relative z-10 flex min-w-0 flex-1 items-center gap-[calc(10px*var(--u))]">
                  <span
                    className="ion-icon ion-monogram shadow-md"
                    style={{ background: note.gradient }}
                    aria-hidden="true"
                  >
                    {note.monogram}
                  </span>
                  <span className="ion-text">
                    <span className="ion-who items-baseline justify-between gap-2">
                      <span className="flex min-w-0 items-baseline">
                        <span className="ion-title">{note.sender}</span>
                        <span className="ion-designation">&nbsp;·&nbsp;{note.designation}</span>
                      </span>
                    </span>
                    <span className="ion-msg text-white/95">{note.preview}</span>
                  </span>
                </span>
              </button>

              {/* Signature iOS Stacked Glass Slivers beneath the top card */}
              {idx === 0 && (
                <>
                  <div
                    aria-hidden="true"
                    className="ion-sliver top-full right-[calc(12px*var(--u))] left-[calc(12px*var(--u))] opacity-80"
                  >
                    <span className="ion-glass" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="ion-sliver top-[calc(100%+7px*var(--u))] right-[calc(24px*var(--u))] left-[calc(24px*var(--u))] opacity-55"
                  >
                    <span className="ion-glass" />
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expanded iOS Notification Dialog + Floating Glass Action Menu */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-3.5 bg-[#040e24]/55 px-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ion-dialog-title"
          >
            {/* White iOS Expanded Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-[min(420px,100%)] overflow-hidden rounded-[26px] bg-white/95 text-[#0f172a] shadow-[0_32px_80px_-16px_rgba(4,14,36,0.55)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-3">
                <div className="flex items-center gap-3">
                  <span
                    className="grid size-10 shrink-0 place-items-center rounded-full text-[14px] font-semibold text-white shadow-sm"
                    style={{ background: selected.gradient }}
                  >
                    {selected.monogram}
                  </span>
                  <div>
                    <h3 id="ion-dialog-title" className="text-[15px] font-semibold text-[#0f172a]">
                      {selected.sender}
                    </h3>
                    <p className="text-[12.5px] text-[#64748b]">
                      {selected.designation} · {selected.time}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  data-pointer-tint="dark"
                  aria-label="Đóng thông báo"
                  className="grid size-8 place-items-center rounded-full bg-black/5 text-[#334155] transition hover:bg-black/10"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="px-5 pb-5">
                <p className="text-[16px] leading-[1.48] tracking-[-0.015em] text-[#0f172a]">
                  {selected.fullMessage}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#0b5daf]/10 px-2.5 py-1 text-[12px] font-medium text-[#0b5daf]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Floating Liquid Glass Action Menu */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: "spring", stiffness: 320, damping: 28, delay: 0.04 }}
              onClick={(e) => e.stopPropagation()}
              className="glass flex w-[min(320px,100%)] flex-col overflow-hidden rounded-[24px] p-1.5 shadow-[0_20px_50px_-12px_rgba(4,14,36,0.45)]"
            >
              <button
                type="button"
                onClick={() => triggerAction(selected)}
                className="flex items-center justify-between rounded-[18px] px-4 py-3 text-[15px] font-medium text-white transition hover:bg-white/15"
              >
                <span className="flex items-center gap-2.5">
                  {selected.actionType === "github" ? (
                    <Github className="size-4" />
                  ) : selected.actionType === "email" ? (
                    <Mail className="size-4" />
                  ) : (
                    <FileText className="size-4" />
                  )}
                  {selected.actionLabel}
                </span>
                <ArrowUpRight className="size-4 opacity-80" />
              </button>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex items-center justify-between rounded-[18px] px-4 py-2.5 text-[14px] text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                <span>Đóng lại</span>
                <span className="font-mono-code text-[11px] opacity-60">ESC</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
