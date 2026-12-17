import { before, now, skills } from "@/content/site";
import styles from "./experience.module.css";
import { Words } from "./split";

export default function Experience() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="exp-title">
      <div className="wrap">
        <div className={styles.top}>
          <h2 id="exp-title" className={styles.title} aria-label="Where I work" data-split>
            <Words text="Where I work" />
          </h2>
          <p className={styles.lede}>
            Remote by default, working from Jakarta in English and Indonesian.
          </p>
        </div>

        <div className={styles.now}>
          {now.map((p) => (
            <div
              key={p.name}
              className={styles.feature}
              data-highlight={p.highlight ? "true" : undefined}
            >
              <div>
                <h3 className={styles.featureName}>{p.name}</h3>
                <p className={styles.role}>{p.role}</p>
                <p className={styles.what}>{p.what}</p>
                {p.highlight && <p className={styles.tag}>International client</p>}
              </div>
              <p className={styles.featureDetail}>{p.detail}</p>
            </div>
          ))}
        </div>

        <h3 className={styles.subtitle}>Before</h3>
        <ul className={styles.before}>
          {before.map((p) => (
            <li key={p.name} className={styles.row}>
              <div className={styles.rowHead}>
                <span className={styles.rowName}>{p.name}</span>
                <span className={styles.rowPeriod}>{p.period}</span>
              </div>
              <p className={styles.rowRole}>
                {p.role}
                <br />
                {p.what}
              </p>
              <p className={styles.rowDetail}>{p.detail}</p>
            </li>
          ))}
        </ul>

        <h3 className={styles.subtitle}>Tools I reach for</h3>
        <div className={styles.skills}>
          {skills.map((g) => (
            <div key={g.group}>
              <h4 className={styles.group}>{g.group}</h4>
              <p className={styles.items}>{g.items.join(", ")}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.curve} data-curve aria-hidden="true" />
    </section>
  );
}
