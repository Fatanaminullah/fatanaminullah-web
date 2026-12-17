import { person } from "@/content/site";
import { ArrowDown } from "./icons";
import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header} data-header>
      <div className={`wrap ${styles.bar}`}>
        <a href="#top" className={styles.mark}>
          {person.name}
        </a>
        <nav aria-label="Main" className={styles.nav}>
          <a href="#work">Work</a>
          <a href="#experience" className={styles.optional}>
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
