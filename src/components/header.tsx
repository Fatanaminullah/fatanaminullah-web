import { person } from "@/content/site";
import { ArrowDown, LogoMark } from "./icons";
import styles from "./header.module.css";

/** `base` is "/" on inner pages, so the section links lead back home. */
export default function Header({ base = "" }: { base?: string }) {
  return (
    <header className={styles.header} data-header>
      <div className={`wrap ${styles.bar}`}>
        <a href={base || "#top"} className={styles.mark} aria-label={base ? `${person.name}, home` : `${person.name}, back to top`}>
          <LogoMark className={styles.logo} />
          <span>{person.name}</span>
        </a>
        <nav aria-label="Main" className={styles.nav}>
          <a href={`${base}#work`}>Work</a>
          <a href={`${base}#build`} className={styles.optional}>
            Services
          </a>
          <a href={`${base}#experience`} className={styles.optional}>
            Experience
          </a>
          <a href="#contact">Contact</a>
          <a href={person.cv} className={styles.cv} download>
            CV <ArrowDown className={styles.icon} />
          </a>
        </nav>
      </div>
    </header>
  );
}
