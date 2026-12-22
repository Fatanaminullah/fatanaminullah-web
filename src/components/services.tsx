import Link from "next/link";
import { buildPath, getBuild } from "@/content/build";
import { ArrowRight } from "./icons";
import { Words } from "./split";
import styles from "./services.module.css";

/** "What I build": one card per service page. Sits on the sand band, which
 *  motion.tsx eases into after the last work chapter (data-sand). */
export default function Services() {
  const { ui, capabilities } = getBuild();
  return (
    <section id="build" className={styles.section} aria-labelledby="build-title" data-sand>
      <div className="wrap">
        <div className={styles.top}>
          <h2 id="build-title" className={styles.title} aria-label={ui.section_title} data-split>
            <Words text={ui.section_title} />
          </h2>
          <p className={styles.lede}>{ui.section_lede}</p>
        </div>

        <ul className={styles.grid}>
          {capabilities.map((c) => (
            <li key={c.slug}>
              <Link href={buildPath(c.slug)} className={styles.card}>
                <span className={styles.name}>{c.card.title}</span>
                <span className={styles.line}>{c.card.line}</span>
                <span className={styles.foot}>
                  <span>{c.timeline.from}</span>
                  <span className={styles.more}>
                    {ui.card_cta}
                    <ArrowRight className={styles.icon} />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
