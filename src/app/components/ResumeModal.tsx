import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Printer, X } from "lucide-react";
import { FEATURED_WORK, PROFILE, RESUME_ROLES, type ResumeRoleId } from "../data/portfolio";

type ResumeModalProps = {
  initialRole: ResumeRoleId;
  onClose: () => void;
};

export function ResumeModal({ initialRole, onClose }: ResumeModalProps) {
  const [roleId, setRoleId] = useState<ResumeRoleId>(initialRole);
  const role = RESUME_ROLES.find((r) => r.id === roleId) ?? RESUME_ROLES[0];

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040e24]/65 p-4 backdrop-blur-md print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-label="Hồ sơ CV theo vai trò"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="printable-resume max-h-[90svh] w-full max-w-[820px] overflow-y-auto rounded-[28px] bg-white p-6 text-[#111517] shadow-2xl md:p-9"
      >
        {/* Top Controls (hidden when printing) */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e8ea] pb-4">
          <div className="flex flex-wrap gap-1.5">
            {RESUME_ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRoleId(r.id)}
                data-pointer-tint="dark"
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition ${
                  roleId === r.id
                    ? "bg-[#111517] text-white"
                    : "bg-[#f1f5f9] text-[#475569] hover:bg-[#e2e8f0]"
                }`}
              >
                {r.tabLabel}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              data-pointer-tint="dark"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0b5daf] px-4 py-1.5 text-[13px] font-medium text-white transition hover:opacity-90"
            >
              <Printer className="size-3.5" />
              <span>In / Lưu PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              data-pointer-tint="dark"
              aria-label="Đóng CV"
              className="grid size-8 place-items-center rounded-full bg-black/5 text-[#334155] hover:bg-black/10"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* Printable A4 CV Content */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e8f0] pb-5">
          <div>
            <h2 className="text-[26px] font-bold tracking-tight text-[#0f172a]">
              {PROFILE.fullName}
            </h2>
            <p className="mt-0.5 text-[14px] font-semibold text-[#0b5daf]">
              {role.roleTitle} · {role.subtitle}
            </p>
          </div>
          <div className="text-right text-[12.5px] leading-relaxed text-[#475569] max-sm:text-left">
            <p>{PROFILE.email}</p>
            <p>{PROFILE.domain} · github.com/Dunglele</p>
            <p>{PROFILE.location}</p>
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-[11px] font-bold tracking-[0.08em] text-[#64748b] uppercase">
            Tóm tắt định hướng
          </h3>
          <p className="mt-1.5 text-[14px] leading-[1.6] text-[#1e293b]">{role.summary}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[1.55fr_1fr]">
          <div className="space-y-5">
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.08em] text-[#64748b] uppercase">
                Năng lực trọng tâm
              </h3>
              <ul className="mt-2 space-y-2 text-[13.5px] leading-[1.55] text-[#1e293b]">
                {role.focusAreas.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#0b5daf]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.08em] text-[#64748b] uppercase">
                Dự án tiêu biểu
              </h3>
              <div className="mt-2 space-y-3">
                {FEATURED_WORK.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[14px] font-semibold text-[#0f172a]">{p.title}</p>
                      <span className="font-mono-code text-[11px] text-[#64748b]">{p.category}</span>
                    </div>
                    <p className="mt-1 text-[13px] leading-[1.5] text-[#334155]">{p.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <h3 className="text-[11px] font-bold tracking-[0.08em] text-[#64748b] uppercase">
                Kỹ năng nổi bật
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {role.highlightedStack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-[#bfdbfe] bg-[#eff6ff] px-2.5 py-1 text-[12px] font-medium text-[#1e3a8a]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[11px] font-bold tracking-[0.08em] text-[#64748b] uppercase">
                Công nghệ hỗ trợ
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {role.supportingStack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-[#e2e8f0] bg-white px-2.5 py-1 text-[12px] text-[#334155]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3.5">
              <h3 className="text-[11px] font-bold tracking-[0.08em] text-[#64748b] uppercase">
                Học vấn &amp; GitHub
              </h3>
              <p className="mt-1.5 text-[13px] font-semibold text-[#0f172a]">{PROFILE.university}</p>
              <p className="mt-1 text-[12.5px] text-[#475569]">
                {PROFILE.publicReposCount} kho mã nguồn công khai trên GitHub ({PROFILE.github})
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
