import { person } from "@/content/site";
import { ArrowDown, ArrowUpRight } from "./icons";
import styles from "./contact.module.css";
import { Words } from "./split";

export default function Contact() {
  return (
    <footer id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className={styles.title} aria-label="Have a product to build?" data-split>
          <Words text="Have a product to build?" />
        </h2>
        <p className={styles.lede}>
          Tell me what it should do and when it needs to ship.
        </p>

        <a className={styles.email} href={`mailto:${person.email}`} data-email data-magnetic>
          <span className={styles.emailText}>{person.email}</span>
          <ArrowUpRight className={styles.emailIcon} />
        </a>

        <ul className={styles.links}>
          {person.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
                <ArrowUpRight className={styles.icon} />
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <a href={person.cv} download>
              CV (PDF)
              <ArrowDown className={styles.icon} />
            </a>
          </li>
        </ul>

        <div className={styles.base}>
          <span>&copy; {new Date().getFullYear()} {person.name}</span>
          <span>{person.city}</span>
        </div>
      </div>
    </footer>
  );
}
