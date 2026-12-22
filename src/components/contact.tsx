import { person } from "@/content/site";
import { ArrowDown, ArrowUpRight } from "./icons";
import styles from "./contact.module.css";
import { Words } from "./split";

type ContactProps = { title?: string; lede?: string; subject?: string };

export default function Contact({
  title = "Have a product to build?",
  lede = "Tell me what it should do and when it needs to ship.",
  subject,
}: ContactProps) {
  const mail = `mailto:${person.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
  return (
    <footer id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className={styles.title} aria-label={title} data-split>
          <Words text={title} />
        </h2>
        <p className={styles.lede}>{lede}</p>

        <a className={styles.email} href={mail} data-email data-magnetic>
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
