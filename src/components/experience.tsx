import { before, now, skills } from "@/content/site";
import styles from "./experience.module.css";

export default function Experience() {
  const highlight = now.find((p) => p.highlight);
  const rest = now.filter((p) => !p.highlight);

  return (
    <section id="experience" className={styles.section} aria-labelledby="exp-title">
      <div className="wrap">
        <div className={styles.top}>
          <h2 id="exp-title" className={styles.title}>
            Who I build for
          </h2>
          <p className={styles.lede}>
            Remote by default, working from Jakarta in English and Indonesian.
          </p>
        </div>

        {highlight && (
          <div className={styles.feature}>
            <div className={styles.featureHead}>
              <h3 className={styles.featureName}>{highlight.name}</h3>
              <p className={styles.what}>{highlight.what}</p>
            </div>
            <p className={styles.featureDetail}>{highlight.detail}</p>
          </div>
        )}

        <div className={styles.pair}>
          {rest.map((p) => (
            <div key={p.name} className={styles.place}>
              <h3 className={styles.placeName}>{p.name}</h3>
              <p className={styles.what}>{p.what}</p>
              <p className={styles.detail}>{p.detail}</p>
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
                {p.role}, {p.what.toLowerCase()}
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
    </section>
  );
}
