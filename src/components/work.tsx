"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/site";
import { ArrowUpRight } from "./icons";
import { Words } from "./split";
import styles from "./work.module.css";

export default function Work() {
  const [open, setOpen] = useState<string | null>(projects[0].slug);
  const [hover, setHover] = useState<string | null>(null);
  const [previews, setPreviews] = useState(false);
  const preview = useRef<HTMLDivElement>(null);

  // The preview follows the cursor on fine pointers only. Mounted on first
  // hover so the screenshots never compete with the first paint.
  useEffect(() => {
    if (!previews || !preview.current) return;
    const el = preview.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let cx = x;
    let cy = y;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const tick = () => {
      cx += (x - cx) * (reduce ? 1 : 0.16);
      cy += (y - cy) * (reduce ? 1 : 0.16);
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, [previews]);

  const fine = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <div className="wrap">
        <div className={styles.top}>
          <h2 id="work-title" className={styles.title} aria-label="Selected work" data-split>
            <Words text="Selected work" />
          </h2>
          <p className={styles.lede}>
            Products I built or led, live or in client production. Open a row for what I did and the stack.
          </p>
        </div>

        <div className={styles.cols} aria-hidden="true">
          <span>Project</span>
          <span>What it is</span>
          <span>For</span>
          <span>Status</span>
        </div>

        <ol
          className={styles.list}
          onPointerEnter={() => fine() && setPreviews(true)}
          onPointerLeave={() => setHover(null)}
        >
          {projects.map((p) => {
            const isOpen = open === p.slug;
            return (
              <li key={p.slug} id={p.slug} className={styles.row} data-open={isOpen} data-row>
                <span className={styles.rule} data-rule aria-hidden="true" />
                <h3 className={styles.heading}>
                  <button
                    type="button"
                    className={styles.toggle}
                    aria-expanded={isOpen}
                    aria-controls={`${p.slug}-detail`}
                    onClick={() => setOpen(isOpen ? null : p.slug)}
                    onPointerEnter={() => setHover(p.preview ? p.slug : null)}
                  >
                    <span className={styles.name}>{p.name}</span>
                    <span className={styles.kind}>{p.kind}</span>
                    <span className={styles.context}>{p.context}</span>
                    <span className={styles.status}>{p.status ?? (p.link ? "Live" : "")}</span>
                    <span className={styles.meta} aria-hidden="true">
                      {[p.context, p.status ?? (p.link ? "Live" : "")].filter(Boolean).join(", ")}
                    </span>
                    <span className={styles.plus} aria-hidden="true" />
                  </button>
                </h3>

                <div
                  id={`${p.slug}-detail`}
                  className={styles.detail}
                  role="region"
                  aria-label={`${p.name} details`}
                  inert={!isOpen}
                >
                  <div className={styles.detailInner}>
                    <div className={styles.copy}>
                      <p className={styles.summary}>{p.summary}</p>
                      <p className={styles.built}>{p.built}</p>
                    </div>
                    <dl className={styles.facts}>
                      <div>
                        <dt>Stack</dt>
                        <dd>{p.stack.join(", ")}</dd>
                      </div>
                      <div>
                        <dt>Link</dt>
                        <dd>
                          {p.link ? (
                            <a className={styles.link} href={p.link.href} target="_blank" rel="noopener noreferrer">
                              {p.link.label}
                              <ArrowUpRight className={styles.icon} />
                              <span className="visually-hidden"> (opens in a new tab)</span>
                            </a>
                          ) : (
                            "Inside the client\u2019s app, no public page"
                          )}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {previews && (
        <div ref={preview} className={styles.preview} data-visible={hover !== null} aria-hidden="true">
          <div className={styles.previewCard}>
            {projects
              .filter((p) => p.preview)
              .map((p) => (
                <Image
                  key={p.slug}
                  src={p.preview!}
                  alt=""
                  width={1000}
                  height={625}
                  sizes="380px"
                  className={styles.previewImg}
                  data-active={hover === p.slug}
                />
              ))}
          </div>
        </div>
      )}
    </section>
  );
}
