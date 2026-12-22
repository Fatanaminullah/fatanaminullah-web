import type { ReactNode } from "react";

/** Product pictures for the demo stores, drawn as SVG so the demos need no
 *  stock photos. Each takes the product's colour. */
export type ArtShape =
  | "tote"
  | "pack"
  | "sling"
  | "tee"
  | "shirt"
  | "cap"
  | "pouch"
  | "bottle"
  | "box"
  | "sleeves"
  | "deck"
  | "mat"
  | "binder";

export function ProductArt({ shape, tone, className, bg = "#efebe4", fit = "slice" }: { shape: ArtShape; tone: string; className?: string; bg?: string; fit?: "slice" | "meet" }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true" preserveAspectRatio={`xMidYMid ${fit}`} style={{ background: bg }}>
      <rect width="200" height="200" fill={bg} />
      <ellipse cx="100" cy="168" rx="58" ry="7" fill="#000" opacity="0.08" />
      {draw(shape, tone)}
    </svg>
  );
}

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.max(0, Math.min(255, Math.round(c * k)));
  const r = f(n >> 16);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `rgb(${r} ${g} ${b})`;
}

function draw(shape: ArtShape, c: string): ReactNode {
  const dark = shade(c, 0.78);
  const light = shade(c, 1.12);
  switch (shape) {
    case "tote":
      return (
        <>
          <path d="M78 70c0-22 44-22 44 0" fill="none" stroke={dark} strokeWidth="6" strokeLinecap="round" />
          <path d="M56 70h88l10 96H46l10-96Z" fill={c} />
          <path d="M56 70h88l1.5 14h-91L56 70Z" fill={dark} opacity="0.35" />
          <rect x="88" y="104" width="24" height="16" rx="2" fill={light} opacity="0.6" />
        </>
      );
    case "pack":
      return (
        <>
          <path d="M84 40c0-10 32-10 32 0" fill="none" stroke={dark} strokeWidth="5" strokeLinecap="round" />
          <rect x="58" y="44" width="84" height="122" rx="30" fill={c} />
          <path d="M58 76c0-20 14-32 42-32s42 12 42 32v4H58v-4Z" fill={dark} />
          <rect x="72" y="108" width="56" height="44" rx="12" fill={light} opacity="0.5" />
          <rect x="74" y="116" width="52" height="3" rx="1.5" fill={dark} opacity="0.6" />
          <rect x="96" y="80" width="8" height="14" rx="2" fill={light} />
        </>
      );
    case "sling":
      return (
        <>
          <path d="M44 104C60 40 140 40 156 104" fill="none" stroke={dark} strokeWidth="6" strokeLinecap="round" />
          <rect x="44" y="96" width="112" height="58" rx="29" fill={c} />
          <path d="M60 112h80" stroke={dark} strokeWidth="3" strokeLinecap="round" />
          <rect x="132" y="108" width="12" height="8" rx="2" fill={light} />
        </>
      );
    case "tee":
    case "shirt":
      return (
        <>
          <path d="M76 44h48l34 20-12 26-16-8v84H70V82l-16 8-12-26 34-20Z" fill={c} />
          <path d="M84 44c4 12 28 12 32 0" fill={dark} opacity="0.45" />
          {shape === "shirt" && (
            <>
              <path d="M100 52v114" stroke={dark} strokeWidth="2" />
              {[70, 92, 114, 136].map((y) => (
                <circle key={y} cx="104" cy={y} r="2.4" fill={light} />
              ))}
              <rect x="74" y="88" width="18" height="16" rx="2" fill={dark} opacity="0.3" />
            </>
          )}
        </>
      );
    case "cap":
      return (
        <>
          <path d="M52 120c0-40 22-60 48-60s48 20 48 60H52Z" fill={c} />
          <path d="M100 60v60M76 68c-6 14-8 32-8 52M124 68c6 14 8 32 8 52" stroke={dark} strokeWidth="2" opacity="0.6" fill="none" />
          <path d="M40 120h120c10 0 14 14 0 16-36 6-84 6-120 0-14-2-10-16 0-16Z" fill={dark} />
          <circle cx="100" cy="60" r="4" fill={dark} />
        </>
      );
    case "pouch":
      return (
        <>
          <rect x="44" y="76" width="112" height="78" rx="18" fill={c} />
          <path d="M52 90h96" stroke={dark} strokeWidth="3" strokeDasharray="4 3" />
          <rect x="140" y="84" width="10" height="20" rx="3" fill={light} />
        </>
      );
    case "bottle":
      return (
        <>
          <rect x="86" y="36" width="28" height="20" rx="6" fill={dark} />
          <path d="M80 62c0-6 4-8 8-8h24c4 0 8 2 8 8v98c0 6-4 8-8 8H88c-4 0-8-2-8-8V62Z" fill={c} />
          <rect x="88" y="92" width="6" height="56" rx="3" fill={light} opacity="0.55" />
        </>
      );
    case "box":
      return (
        <>
          <path d="M48 70 100 50l52 20v76l-52 20-52-20V70Z" fill={c} />
          <path d="M100 90v76l52-20V70L100 90Z" fill={dark} />
          <path d="M48 70 100 90l52-20-52-20-52 20Z" fill={light} />
          <path d="M62 102l26 10v24l-26-10v-24Z" fill="#fff" opacity="0.8" />
        </>
      );
    case "sleeves":
      return (
        <>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={62 + i * 10} y={46 + i * 8} width="64" height="96" rx="6" fill={i === 2 ? c : shade(c, 0.85 + i * 0.07)} transform={`rotate(${-8 + i * 8} 100 110)`} />
          ))}
        </>
      );
    case "deck":
      return (
        <>
          <rect x="66" y="56" width="68" height="96" rx="6" fill={dark} transform="rotate(-6 100 104)" />
          <rect x="66" y="52" width="68" height="96" rx="6" fill={c} />
          <circle cx="100" cy="100" r="18" fill={light} opacity="0.7" />
          <rect x="74" y="60" width="52" height="8" rx="2" fill="#fff" opacity="0.6" />
        </>
      );
    case "mat":
      return (
        <>
          <rect x="40" y="70" width="120" height="70" rx="8" fill={c} />
          <rect x="52" y="82" width="22" height="30" rx="3" fill={light} opacity="0.5" />
          <rect x="80" y="82" width="22" height="30" rx="3" fill={light} opacity="0.5" />
          <rect x="108" y="82" width="22" height="30" rx="3" fill={light} opacity="0.5" />
        </>
      );
    case "binder":
      return (
        <>
          <rect x="60" y="46" width="80" height="112" rx="8" fill={c} />
          <rect x="60" y="46" width="16" height="112" rx="6" fill={dark} />
          <rect x="88" y="66" width="40" height="24" rx="4" fill={light} opacity="0.6" />
        </>
      );
  }
}
