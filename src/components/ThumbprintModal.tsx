import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Fingerprint, X, Sparkles } from "lucide-react";

type ThumbprintEntry = {
  id: string;
  name: string;
  note: string;
  color: string;
  rotation: number;
  createdAt: string;
};

const STORAGE_KEY = "sumit_thumbprints_v1";

const PRINT_COLORS = [
  { label: "Emerald", value: "#34d399" },
  { label: "Sky", value: "#38bdf8" },
  { label: "Amber", value: "#fbbf24" },
  { label: "Violet", value: "#a78bfa" },
  { label: "Rose", value: "#fb7185" },
] as const;

function loadEntries(): ThumbprintEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Interactive guestbook modal where visitors can stamp a thumbprint and short note.
 * Starts completely empty with zero pre-seeded template entries.
 */
export function ThumbprintModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [entries, setEntries] = useState<ThumbprintEntry[]>(() =>
    typeof window !== "undefined" ? loadEntries() : []
  );
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [selectedColor, setSelectedColor] = useState<string>(
    PRINT_COLORS[0].value
  );
  const [justStamped, setJustStamped] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const handleStamp = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const newEntry: ThumbprintEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      note: note.trim(),
      color: selectedColor,
      rotation: Math.round(Math.random() * 24 - 12),
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setName("");
    setNote("");
    setJustStamped(true);
    setTimeout(() => setJustStamped(false), 2000);
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close thumbprint wall"
            onClick={onClose}
            className="fixed inset-0 cursor-default bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="thumbprint-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-[10000] flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--line)] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] text-emerald-400">
                  <Fingerprint className="size-4" />
                </span>
                <div>
                  <h2
                    id="thumbprint-modal-title"
                    className="text-[15px] font-semibold text-[var(--fg)]"
                  >
                    Leave Your Thumbprint
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                    {entries.length}{" "}
                    {entries.length === 1 ? "thumbprint" : "thumbprints"} stamped
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex size-8 cursor-pointer items-center justify-center rounded-md border border-[var(--line)] text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--fg)]"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Body */}
            <div data-lenis-prevent className="min-h-0 overflow-y-auto p-5 sm:p-6 space-y-6">
              {/* Stamp Form */}
              <form
                onSubmit={handleStamp}
                className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-4 sm:p-5 space-y-4"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="thumbprint-name"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="thumbprint-name"
                      type="text"
                      required
                      maxLength={40}
                      placeholder="e.g. Sumit"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-lg border border-[var(--line)] bg-[var(--chip)] px-3 py-2 text-[13px] text-[var(--fg)] outline-none transition-colors placeholder:text-[var(--soft)] focus:border-[var(--soft)]"
                    />
                  </div>

                  <div>
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
                      Ink Color
                    </span>
                    <div className="flex items-center gap-2 py-1.5">
                      {PRINT_COLORS.map((c) => {
                        const active = selectedColor === c.value;
                        return (
                          <button
                            key={c.label}
                            type="button"
                            aria-label={`Select ${c.label} ink`}
                            onClick={() => setSelectedColor(c.value)}
                            className={`size-6 cursor-pointer rounded-full border-2 transition-transform ${
                              active
                                ? "scale-110 border-[var(--fg)]"
                                : "border-transparent opacity-70 hover:opacity-100"
                            }`}
                            style={{ backgroundColor: c.value }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="thumbprint-note"
                    className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]"
                  >
                    Quick Note (Optional)
                  </label>
                  <input
                    id="thumbprint-note"
                    type="text"
                    maxLength={120}
                    placeholder="Say hi or leave a short message..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full rounded-lg border border-[var(--line)] bg-[var(--chip)] px-3 py-2 text-[13px] text-[var(--fg)] outline-none transition-colors placeholder:text-[var(--soft)] focus:border-[var(--soft)]"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="font-mono text-[11px] text-emerald-400">
                    {justStamped ? "✓ Thumbprint stamped!" : ""}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--fg)] px-4 py-2 text-[12.5px] font-semibold text-[var(--bg)] transition-opacity hover:opacity-85"
                  >
                    <Fingerprint className="size-4" />
                    Stamp Thumbprint
                  </button>
                </div>
              </form>

              {/* Thumbprint Wall */}
              <div>
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--soft)]">
                  Thumbprint Wall
                </p>

                {entries.length === 0 ? (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--line)] bg-[var(--chip)]/40 px-6 py-10 text-center">
                    <Sparkles className="mb-2 size-5 text-[var(--soft)]" />
                    <p className="text-[13.5px] font-medium text-[var(--muted)]">
                      No thumbprints yet.
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[var(--soft)]">
                      Be the first to leave your mark above!
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {entries.map((entry) => (
                      <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-start gap-3 rounded-xl border border-[var(--line)] bg-[var(--card)] p-3.5"
                      >
                        <div
                          className="grid size-11 shrink-0 place-items-center rounded-lg border border-[var(--line)] bg-[var(--chip)]"
                          style={{
                            transform: `rotate(${entry.rotation}deg)`,
                          }}
                        >
                          <Fingerprint
                            className="size-7"
                            strokeWidth={1.1}
                            style={{ color: entry.color }}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="truncate text-[13px] font-semibold text-[var(--fg)]">
                              {entry.name}
                            </p>
                            <span className="shrink-0 font-mono text-[10px] text-[var(--soft)]">
                              {entry.createdAt}
                            </span>
                          </div>
                          {entry.note && (
                            <p className="mt-1 break-words text-[12px] leading-relaxed text-[var(--muted)]">
                              {entry.note}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
