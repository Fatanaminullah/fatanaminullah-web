import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/header";
import Contact from "@/components/contact";
import Motion from "@/components/motion";
import Demo from "@/components/demos";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { Words } from "@/components/split";
import { buildPath, getBuild } from "@/content/build";
import { findProject, person } from "@/content/site";
import styles from "./page.module.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://fatanaminullah.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBuild().capabilities.map((c) => ({ slug: c.slug }));
}

function find(slug: string) {
  return getBuild().capabilities.find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/build/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = find(slug);
  if (!c) return {};
  const url = buildPath(c.slug);
  return {
    title: c.seo.title,
    description: c.seo.description,
    alternates: { canonical: url },
    openGraph: {
      title: c.seo.title,
      description: c.seo.description,
      url,
      siteName: "Fatan Aminullah",
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: c.seo.title, description: c.seo.description },
  };
}

export default async function BuildPage({ params }: PageProps<"/build/[slug]">) {
  const { slug } = await params;
  const c = find(slug);
  if (!c) notFound();
  const { ui, capabilities } = getBuild();
  const mail = `mailto:${person.email}?subject=${encodeURIComponent(c.subject)}`;
  const proof = c.proof.flatMap((p) => {
    const project = findProject(p.project) ?? (p.name ? { slug: p.project, name: p.name, kind: undefined, status: undefined, link: undefined } : undefined);
    return project ? [{ ...p, project }] : [];
  });
  const others = capabilities.filter((o) => o.slug !== c.slug);

  // Search engines read the page as a service offered by Fatan, plus its FAQ.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.name,
      description: c.seo.description,
      url: `${siteUrl}${buildPath(c.slug)}`,
      areaServed: "ID",
      provider: { "@type": "Person", name: person.name, url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header base="/" />
      <main className={styles.page}>
        <section className={`wrap ${styles.hero}`} aria-labelledby="promise">
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <Link href="/#build">{ui.back}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.name}</span>
          </nav>
          <h1 id="promise" className={styles.promise}>
            {c.problem}
          </h1>
          <div className={styles.heroFoot}>
            <div>
              <p className={styles.answer}>{c.promise}</p>
              <p className={styles.intro}>{c.intro}</p>
            </div>
            <div className={styles.heroSide}>
              <p className={styles.from}>{c.timeline.from}</p>
              <a className={styles.primary} href={mail} data-magnetic>
                {ui.cta_button} <ArrowUpRight className={styles.icon} />
              </a>
            </div>
          </div>
        </section>

        <section className={styles.demo} aria-labelledby="demo-title">
          <div className={`wrap ${styles.demoHead}`}>
            <h2 id="demo-title" className={styles.h2}>
              {ui.demo_title}
            </h2>
            <div>
              <p className={styles.demoCaption}>{c.demo_caption}</p>
              <p className={styles.demoNote}>{ui.demo_note}</p>
            </div>
          </div>
          <div className="wrap">
            <Demo kind={c.demo} />
          </div>
        </section>

        <section className={`wrap ${styles.block}`} aria-labelledby="get-title">
          <h2 id="get-title" className={styles.h2} aria-label={ui.get_title} data-split>
            <Words text={ui.get_title} />
          </h2>
          <div className={styles.get}>
            {c.get.map((g) => (
              <div key={g.title} className={styles.getCol}>
                <h3 className={styles.h3}>{g.title}</h3>
                <ul className={styles.list}>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {c.fit && (
        <section className={`wrap ${styles.block}`} aria-labelledby="fit-title">
          <h2 id="fit-title" className={styles.h2} aria-label={ui.fit_title} data-split>
            <Words text={ui.fit_title} />
          </h2>
          <div className={styles.fit}>
            <p className={styles.fitText}>{c.fit.text}</p>
            <figure className={styles.diagram} aria-label={`${c.name}: how the parts connect`}>
              <FitColumn title={ui.fit_people} items={c.fit.people} />
              <span className={styles.link} aria-hidden="true" />
              <FitColumn title={ui.fit_core} items={c.fit.core} core />
              <span className={styles.link} aria-hidden="true" />
              <FitColumn title={ui.fit_connected} items={c.fit.connected} />
            </figure>
          </div>
        </section>
        )}

        {proof.length > 0 && (
          <section className={styles.proofBand} aria-labelledby="proof-title">
            <div className="wrap">
              <div className={styles.proofHead}>
                <h2 id="proof-title" className={styles.h2} aria-label={ui.proof_title} data-split>
                  <Words text={ui.proof_title} />
                </h2>
                <p className={styles.soft}>{proof.some((p) => p.facts.length > 0) ? ui.proof_lede : ui.proof_lede_plain}</p>
              </div>
              <ul className={styles.proof}>
                {proof.map(({ project, story, facts, note }) => (
                  <li key={project.slug} className={styles.proofItem}>
                    <div className={styles.proofName}>
                      <h3 className={styles.h3}>{project.name}</h3>
                      {project.kind && <p className={styles.soft}>{project.kind}</p>}
                      {project.status && <p className={styles.soft}>{project.status}</p>}
                      {project.link && (
                        <a className={styles.visit} href={project.link.href} target="_blank" rel="noopener noreferrer">
                          {ui.visit} {project.link.label}
                          <ArrowUpRight className={styles.icon} />
                          <span className="visually-hidden"> (opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                    <div>
                      <p className={styles.story}>{story}</p>
                      {facts.length > 0 && (
                        <dl className={styles.facts}>
                          {facts.map((f) => (
                            <div key={f.label}>
                              <dt>{f.label}</dt>
                              <dd>{f.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                      {note && <p className={styles.note}>{note}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className={`wrap ${styles.block}`} aria-labelledby="time-title">
          <div className={styles.timeHead}>
            <h2 id="time-title" className={styles.h2} aria-label={ui.timeline_title} data-split>
              <Words text={ui.timeline_title} />
            </h2>
            <p className={styles.fromBig}>{c.timeline.from}</p>
          </div>
          <ol className={styles.steps}>
            {c.timeline.steps.map((s) => (
              <li key={s.when} className={styles.step}>
                <p className={styles.when}>{s.when}</p>
                <h3 className={styles.h3}>{s.what}</h3>
                <p className={styles.soft}>{s.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={`wrap ${styles.block}`} aria-labelledby="faq-title">
          <h2 id="faq-title" className={styles.h2} aria-label={ui.faq_title} data-split>
            <Words text={ui.faq_title} />
          </h2>
          <div className={styles.faq}>
            {c.faq.map((f) => (
              <details key={f.q} className={styles.qa}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`wrap ${styles.block} ${styles.othersBlock}`} aria-labelledby="others-title">
          <h2 id="others-title" className={styles.h3}>
            {ui.others_title}
          </h2>
          <ul className={styles.others}>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={buildPath(o.slug)} className={styles.other}>
                  <span className={styles.otherName}>{o.card.title}</span>
                  <span className={styles.soft}>{o.card.line}</span>
                  <ArrowRight className={styles.otherIcon} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Contact title={ui.cta_title} lede={ui.cta_lede} subject={c.subject} />
      <Motion />
    </>
  );
}

function FitColumn({ title, items, core }: { title: string; items: string[]; core?: boolean }) {
  return (
    <div className={styles.fitCol} data-core={core ? "true" : undefined}>
      <p className={styles.fitTitle}>{title}</p>
      <ul>
        {items.map((it) => (
          <li key={it} className={styles.node}>
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
