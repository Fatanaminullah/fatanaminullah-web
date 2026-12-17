import { projects } from "@/content/site";
import { ArrowUpRight } from "./icons";
import styles from "./work.module.css";
import { Words } from "./split";

export default function Work() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title" data-work>
      <div className={styles.stage} data-work-stage>
        <div className={`wrap ${styles.grid}`}>
          <aside className={styles.aside}>
            <div className={styles.sticky}>
              <h2 id="work-title" className={styles.title} aria-label="Selected work" data-split>
                <Words text="Selected work" />
              </h2>
              <p className={styles.lede}>
                Products I built or led, live or in client production. Public links where the product is public.
              </p>
              <div className={styles.indexWrap}>
              <span className={styles.bar} data-index-bar aria-hidden="true" />
              <ol className={styles.index} aria-label="Projects">
                {projects.map((p) => (
                  <li key={p.slug}>
                    <a href={`#${p.slug}`} data-index-link={p.slug}>
                      <span className={styles.indexName}>{p.name}</span>
                      <span className={styles.indexContext}>{p.context}</span>
                    </a>
                  </li>
                ))}
              </ol>
              </div>
            </div>
          </aside>

          <div className={styles.list}>
            {projects.map((p) => (
              <article key={p.slug} id={p.slug} className={styles.project} data-project={p.slug}>
                <div className={styles.rule} data-rule aria-hidden="true" />
                <header className={styles.head}>
                  <h3 className={styles.name} data-project-name>{p.name}</h3>
                  <p className={styles.meta}>
                    <span>{p.context}</span>
                    <span aria-hidden="true">/</span>
                    <span>{p.kind}</span>
                  </p>
                </header>

                <div className={styles.body}>
                  <p className={styles.summary}>{p.summary}</p>
                  <p className={styles.built}>{p.built}</p>
                </div>

                <dl className={styles.facts}>
                  <div>
                    <dt>Stack</dt>
                    <dd>{p.stack.join(", ")}</dd>
                  </div>
                  {p.status && (
                    <div>
                      <dt>Status</dt>
                      <dd>{p.status}</dd>
                    </div>
                  )}
                </dl>

                {p.link ? (
                  <a className={styles.link} href={p.link.href} target="_blank" rel="noopener noreferrer">
                    {p.link.label}
                    <ArrowUpRight className={styles.icon} />
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <p className={styles.private}>Inside the client&rsquo;s app, no public page</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
