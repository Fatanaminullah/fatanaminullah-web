import { Fragment, type CSSProperties } from "react";

/** Letters as spans for per-character motion. The parent must carry the
 *  accessible text (aria-label); these spans are hidden from assistive tech. */
export function Chars({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {Array.from(text).map((c, i) => (
        <span key={i} className="char" style={{ "--i": i + offset } as CSSProperties}>
          {c}
        </span>
      ))}
    </>
  );
}

/** Words wrapped in a clipping mask, for heading reveals. */
export function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <span aria-hidden="true">
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="word">
            <span>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
