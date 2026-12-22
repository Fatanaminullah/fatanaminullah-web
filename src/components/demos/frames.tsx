import type { ReactNode } from "react";
import styles from "./frames.module.css";

/** A phone with a status bar, a camera island and a home indicator.
 *  `tone` sets the status bar colour for the screen behind it. */
export function Phone({
  children,
  label,
  tone = "dark",
  overlay,
}: {
  children: ReactNode;
  label: string;
  tone?: "dark" | "light";
  overlay?: ReactNode;
}) {
  return (
    <div className={styles.phone} role="group" aria-label={label}>
      <span className={styles.button} data-side="left" aria-hidden="true" />
      <span className={styles.button} data-side="right" aria-hidden="true" />
      <div className={styles.screen}>
        <StatusBar tone={tone} />
        <span className={styles.island} aria-hidden="true" />
        <div className={styles.content}>{children}</div>
        {overlay}
        <span className={styles.home} data-tone={tone} aria-hidden="true" />
      </div>
    </div>
  );
}

function StatusBar({ tone }: { tone: "dark" | "light" }) {
  return (
    <div className={styles.status} data-tone={tone} aria-hidden="true">
      <span className={styles.time}>09:41</span>
      <span className={styles.icons}>
        <svg width="17" height="11" viewBox="0 0 17 11">
          <rect x="0" y="7" width="3" height="4" rx="1" fill="currentColor" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" fill="currentColor" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="currentColor" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" fill="currentColor" />
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11">
          <path d="M7.5 10.5 5.3 8.2a3.1 3.1 0 0 1 4.4 0L7.5 10.5Z" fill="currentColor" />
          <path d="M3.2 6.1a6.1 6.1 0 0 1 8.6 0l-1.1 1.1a4.6 4.6 0 0 0-6.4 0L3.2 6.1Z" fill="currentColor" />
          <path d="M1 3.9a9.2 9.2 0 0 1 13 0l-1.1 1.1a7.7 7.7 0 0 0-10.8 0L1 3.9Z" fill="currentColor" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3.2" fill="none" stroke="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="15" height="8" rx="2" fill="currentColor" />
          <rect x="22.8" y="4" width="1.6" height="4" rx="0.8" fill="currentColor" opacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

/** A desktop browser window with a tab, navigation buttons and an address bar. */
export function Browser({
  children,
  url,
  label,
  tab,
}: {
  children: ReactNode;
  url: string;
  label: string;
  tab?: string;
}) {
  return (
    <div className={styles.browser} role="group" aria-label={label}>
      <div className={styles.chrome} aria-hidden="true">
        <div className={styles.tabs}>
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.tab}>
            <span className={styles.favicon} />
            {tab ?? url}
          </span>
        </div>
        <div className={styles.toolbar}>
          <span className={styles.nav}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 3.5 5.5 8l4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" opacity="0.4">
              <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M12.5 8A4.5 4.5 0 1 1 11 4.6M12.5 2.8v2.6H9.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className={styles.address}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <rect x="2.5" y="5.5" width="7" height="5" rx="1.2" fill="currentColor" />
              <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" stroke="currentColor" strokeWidth="1.3" />
            </svg>
            {url}
          </span>
        </div>
      </div>
      <div className={styles.viewport}>{children}</div>
    </div>
  );
}

/** A landscape tablet, used as the store's point-of-sale screen. */
export function Tablet({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className={styles.tablet} role="group" aria-label={label}>
      <div className={styles.tabletScreen}>{children}</div>
    </div>
  );
}

/** A made-up code drawn like a QR code, seeded so it stays the same for
 *  the same text. Not scannable. */
export function FakeQr({ seed, className }: { seed: string; className?: string }) {
  const n = 25;
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rand = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 1000) / 1000;
  };
  const finder = (x: number, y: number) => {
    for (const [ox, oy] of [
      [0, 0],
      [n - 7, 0],
      [0, n - 7],
    ]) {
      const dx = x - ox;
      const dy = y - oy;
      if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) {
        const ring = dx === 0 || dy === 0 || dx === 6 || dy === 6;
        const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
        return ring || core ? 1 : 0;
      }
      if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) return 0;
    }
    return -1;
  };
  const cells: ReactNode[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const f = finder(x, y);
      const on = f === -1 ? rand() > 0.52 : f === 1;
      if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
    }
  }
  return (
    <svg className={className} viewBox={`-2 -2 ${n + 4} ${n + 4}`} aria-hidden="true" shapeRendering="crispEdges">
      <rect x="-2" y="-2" width={n + 4} height={n + 4} fill="#fff" />
      <g fill="#111">{cells}</g>
    </svg>
  );
}

/** A made-up barcode, seeded like FakeQr. */
export function FakeBarcode({ seed, className }: { seed: string; className?: string }) {
  let h = 7;
  const bars: ReactNode[] = [];
  let x = 0;
  for (let i = 0; i < 52; i++) {
    h = (h * 31 + seed.charCodeAt(i % seed.length)) % 997;
    const w = 1 + (h % 3);
    if (i % 2 === 0) bars.push(<rect key={i} x={x} y="0" width={w} height="40" />);
    x += w;
  }
  return (
    <svg className={className} viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" aria-hidden="true">
      <g fill="currentColor">{bars}</g>
    </svg>
  );
}

export const rupiah = (n: number) => `Rp${Math.round(n).toLocaleString("id-ID")}`;
export const pts = (n: number) => Math.round(n).toLocaleString("id-ID");
