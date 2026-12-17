import Image from "next/image";
import { person } from "@/content/site";
import { ArrowDown, ArrowUpRight } from "./icons";
import portrait from "../../public/profile.png";
import styles from "./hero.module.css";

export default function Hero() {
  const [first, last] = person.name.split(" ");

  return (
    <section id="top" className={styles.hero} data-hero>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 className={styles.name} data-hero-name>
            <span className={styles.line}>
              <span>{first}</span>
            </span>
            <span className={styles.line}>
              <span>{last}</span>
            </span>
          </h1>

          <div className={styles.intro} data-hero-intro>
            <p className={styles.role}>
              {person.role}, {person.city.split(",")[0]}
            </p>
            <p className={styles.summary}>{person.summary}</p>
            <p className={styles.now}>{person.now}</p>

            <div className={styles.actions}>
              <a className={styles.primary} href={`mailto:${person.email}`}>
                Email me <ArrowUpRight className={styles.icon} />
              </a>
              <a className={styles.secondary} href={person.cv} download>
                Download CV <ArrowDown className={styles.icon} />
              </a>
            </div>

            <p className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              {person.availability}
            </p>
          </div>
        </div>

        <div className={styles.portrait} data-hero-portrait>
          <Image
            src={portrait}
            alt="Portrait of Fatan Aminullah"
            loading="eager"
            placeholder="empty"
            sizes="(max-width: 900px) 72vw, 34vw"
            className={styles.img}
          />
        </div>
      </div>
    </section>
  );
}
