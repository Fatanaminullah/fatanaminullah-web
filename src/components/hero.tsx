import Image from "next/image";
import { person } from "@/content/site";
import { ArrowDown, ArrowUpRight } from "./icons";
import { Chars } from "./split";
import portrait from "../../public/profile.png";
import styles from "./hero.module.css";

export default function Hero() {
  const [first, last] = person.name.split(" ");

  return (
    <section id="top" className={styles.hero} data-hero>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 className={styles.name} aria-label={person.name} data-hero-name>
            <span className={styles.line} aria-hidden="true">
              <Chars text={first} />
            </span>
            <span className={styles.line} aria-hidden="true">
              <Chars text={last} offset={first.length} />
            </span>
          </h1>

          <div className={styles.intro} data-hero-intro>
            <p className={styles.role}>
              {person.role}, {person.city.split(",")[0]}
            </p>
            <p className={styles.summary}>{person.summary}</p>
            <p className={styles.now}>{person.now}</p>

            <div className={styles.actions}>
              <a className={styles.primary} href={`mailto:${person.email}`} data-magnetic>
                Email me <ArrowUpRight className={styles.icon} />
              </a>
              <a className={styles.secondary} href={person.cv} download data-magnetic>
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
          <div className={styles.arch} data-hero-arch aria-hidden="true" />
          <Image
            src={portrait}
            alt="Portrait of Fatan Aminullah"
            preload
            placeholder="empty"
            sizes="(max-width: 900px) 200px, 30vw"
            className={styles.img}
            data-hero-img
          />
        </div>
      </div>
    </section>
  );
}
