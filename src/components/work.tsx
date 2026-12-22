import Image from "next/image";
import type { CSSProperties } from "react";
import { publishedProjects as projects, type Project } from "@/content/site";
import { ArrowUpRight } from "./icons";
import { Chars, Words } from "./split";
import styles from "./work.module.css";

/** One chapter per project, each in its product's own colour.
 *  Phones, reduced motion and no script: chapters stack.
 *  Desktop with motion (motion.tsx): the chapters become one pinned stage,
 *  text switches on the left and the screens run past as a tilted reel. */
export default function Work() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <div className={`wrap ${styles.top}`}>
        <h2 id="work-title" className={styles.title} aria-label="Selected work" data-split>
          <Words text="Selected work" />
        </h2>
        <p className={styles.lede}>
          Products I built or led, from database and API to the screen, live or in client production.
        </p>
      </div>

      <div className={styles.chapters} data-chapters>
        {projects.map((p) => (
          <article
            key={p.slug}
            id={p.slug}
            className={styles.chapter}
            style={{ "--bg": p.color.bg, "--ink": p.color.ink, "--soft": p.color.soft } as CSSProperties}
            data-chapter
            aria-labelledby={`${p.slug}-name`}
          >
            <div className={`wrap ${styles.inner}`}>
              <div className={styles.text} data-chapter-text>
                <p className={styles.meta}>
                  {p.context}, {/^[A-Z][a-z]/.test(p.kind) ? p.kind.charAt(0).toLowerCase() + p.kind.slice(1) : p.kind}
                </p>
                <h3 id={`${p.slug}-name`} className={styles.name} aria-label={p.name}>
                  {p.name.split(" ").map((word, w) => (
                    <span key={w} className={styles.nameLine} aria-hidden="true">
                      <Chars text={word} />
                    </span>
                  ))}
                </h3>
                <p className={styles.summary}>{p.summary}</p>
                <p className={styles.built}>{p.built}</p>

                <dl className={styles.facts}>
                  {p.stack && (
                    <div>
                      <dt>Stack</dt>
                      <dd>{p.stack.join(", ")}</dd>
                    </div>
                  )}
                  {(p.status || p.link) && (
                    <div>
                      <dt>Status</dt>
                      <dd>{p.status ?? "Live"}</dd>
                    </div>
                  )}
                </dl>

                {p.link ? (
                  <a className={styles.link} href={p.link.href} target="_blank" rel="noopener noreferrer">
                    Visit {p.link.label}
                    <ArrowUpRight className={styles.icon} />
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <p className={styles.note}>Runs inside Greenland&rsquo;s own app, so there is no public link.</p>
                )}
              </div>

              <div className={styles.visual} data-chapter-visual>
                <div className={styles.card} data-card>
                  <Media p={p} />
                  <span className={styles.tint} data-tint aria-hidden="true" />
                </div>
              </div>
            </div>
          </article>
        ))}

        <nav className={`wrap ${styles.rail}`} aria-label="Projects" data-rail>
          <div className={styles.track}>
            <span className={styles.fill} data-rail-fill aria-hidden="true" />
            {projects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                className={styles.tick}
                style={{ left: `${(i / (projects.length - 1)) * 100}%` }}
                data-goto={i}
                aria-label={p.name}
              >
                <span />
              </button>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}

function Media({ p }: { p: Project }) {
  if (p.media.kind === "browser") {
    return (
      <figure className={styles.browser}>
        <div className={styles.bar} aria-hidden="true">
          <span className={styles.url}>{p.link?.label}</span>
        </div>
        <Image
          src={p.media.src}
          alt={`The live ${p.name} site`}
          width={1000}
          height={625}
          sizes="(max-width: 900px) 92vw, 50vw"
          className={styles.shot}
        />
      </figure>
    );
  }
  if (p.media.kind === "placeholder") {
    const label = p.media.label;
    return (
      <figure className={styles.phones}>
        {[0, 1, 2].map((i) => (
          <div key={i} className={`${styles.phone} ${styles.placeholder}`}>
            {i === 1 && <span>{label}</span>}
          </div>
        ))}
      </figure>
    );
  }
  return (
    <figure className={styles.phones}>
      {p.media.srcs.map((src, i) => (
        <div key={src} className={styles.phone}>
          <Image
            src={src}
            alt={i === 0 ? `${p.name} on a phone` : ""}
            width={540}
            height={1169}
            sizes="(max-width: 900px) 30vw, 14vw"
            className={styles.shot}
          />
        </div>
      ))}
    </figure>
  );
}
