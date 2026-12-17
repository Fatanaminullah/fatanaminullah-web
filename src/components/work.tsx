import Image from "next/image";
import type { CSSProperties } from "react";
import { projects } from "@/content/site";
import { ArrowUpRight } from "./icons";
import { Words } from "./split";
import styles from "./work.module.css";

/** One full-screen chapter per project, each in its product's own colour.
 *  Without script every chapter carries its colour; with motion on, the
 *  section's colour eases from one product to the next (see motion.tsx). */
export default function Work() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title" data-work>
      <div className={`wrap ${styles.top}`}>
        <h2 id="work-title" className={styles.title} aria-label="Selected work" data-split>
          <Words text="Selected work" />
        </h2>
        <p className={styles.lede}>
          Products I built or led, live or in client production. Each one in its own colours.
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
              <div className={styles.text}>
                <p className={styles.meta}>
                  {p.context}, {/^[A-Z][a-z]/.test(p.kind) ? p.kind.charAt(0).toLowerCase() + p.kind.slice(1) : p.kind}
                </p>
                <h3 id={`${p.slug}-name`} className={styles.name} data-chapter-name>
                  {p.name}
                </h3>
                <p className={styles.summary}>{p.summary}</p>
                <p className={styles.built}>{p.built}</p>

                <dl className={styles.facts}>
                  <div>
                    <dt>Stack</dt>
                    <dd>{p.stack.join(", ")}</dd>
                  </div>
                  {(p.status || p.link) && (
                    <div>
                      <dt>Status</dt>
                      <dd>{p.status ?? "Live"}</dd>
                    </div>
                  )}
                </dl>

                {p.link && (
                  <a className={styles.link} href={p.link.href} target="_blank" rel="noopener noreferrer" data-magnetic>
                    Visit {p.link.label}
                    <ArrowUpRight className={styles.icon} />
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                )}
              </div>

              <div className={styles.visual} data-chapter-visual>
                {p.preview && p.link ? (
                  <figure className={styles.browser}>
                    <div className={styles.bar} aria-hidden="true">
                      <span className={styles.url}>{p.link.label}</span>
                    </div>
                    <Image
                      src={p.preview}
                      alt={`The live ${p.name} site`}
                      width={1000}
                      height={625}
                      sizes="(max-width: 900px) 92vw, 52vw"
                      className={styles.shot}
                    />
                  </figure>
                ) : (
                  <div className={styles.private}>
                    <p className={styles.privateTitle}>Inside the client&rsquo;s app</p>
                    <p>Members reach it from inside Greenland&rsquo;s own app, so there is no public page to show.</p>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
