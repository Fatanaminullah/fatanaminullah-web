"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./stage.module.css";

/** Holds one demo. On a phone the demo is sized to the visible height, its
 *  step guide opens as a sheet over it, and it can go full screen. The demo
 *  marks its guide with data-demo-side and its device with data-demo-main. */
export default function Stage({ children, label, guide = true }: { children: ReactNode; label: string; guide?: boolean }) {
  const [full, setFull] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!full) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    window.addEventListener("keydown", onKey);
    ref.current?.querySelector<HTMLButtonElement>("[data-stage-close]")?.focus();
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [full]);

  return (
    <div
      ref={ref}
      className={styles.stage}
      data-full={full ? "true" : undefined}
      data-guide={guideOpen ? "open" : undefined}
      data-lenis-prevent={full ? "" : undefined}
      role={full ? "dialog" : undefined}
      aria-modal={full ? true : undefined}
      aria-label={full ? label : undefined}
    >
      <div className={styles.bar}>
        {guide && (
          <button type="button" className={styles.btn} aria-expanded={guideOpen} onClick={() => setGuideOpen((g) => !g)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 4h10M3 8h10M3 12h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {guideOpen ? "Hide guide" : "Guide"}
          </button>
        )}
        {full ? (
          <button type="button" className={styles.btn} data-stage-close onClick={() => setFull(false)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            Close full screen
          </button>
        ) : (
          <button type="button" className={styles.btn} onClick={() => setFull(true)}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Open full screen
          </button>
        )}
      </div>
      <div className={styles.body}>
        {children}
        {guide && guideOpen && <button type="button" className={styles.scrim} aria-label="Hide guide" onClick={() => setGuideOpen(false)} />}
      </div>
    </div>
  );
}
