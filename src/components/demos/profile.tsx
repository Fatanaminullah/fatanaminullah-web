"use client";

import { useState } from "react";
import { Browser } from "./frames";
import { Check, Icon, Spinner, Toast, useLater, useToast } from "./kit";
import styles from "./profile.module.css";

// Tirta Freight is made up, and so are its staff and enquiries.

const LOOKS = [
  { id: "clean", name: "Clean" },
  { id: "night", name: "Night" },
  { id: "warm", name: "Warm" },
] as const;

const MEDIA = [
  { id: "harbour", name: "tanjung-priok.jpg", size: "1.8 MB" },
  { id: "warehouse", name: "gudang-cakung.jpg", size: "2.1 MB" },
  { id: "team", name: "tim-ops.jpg", size: "1.4 MB" },
] as const;

const ROUTES = ["Guangzhou to Jakarta", "Shenzhen to Surabaya", "Yiwu to Jakarta"];

type Scene = (typeof MEDIA)[number]["id"] | "upload";
type Look = (typeof LOOKS)[number]["id"];
type Enquiry = { id: number; name: string; phone: string; route: string; cbm: string; time: string; read?: boolean };

export default function ProfileDemo() {
  const later = useLater();
  const { toast, show } = useToast(3200);

  const [tab, setTab] = useState<"page" | "inbox">("page");
  const [headline, setHeadline] = useState("Cargo from China to your door in Indonesia");
  const [intro, setIntro] = useState("Sea and air freight with customs handled, tracked from our warehouse in Guangzhou to delivery in Jakarta.");
  const [scene, setScene] = useState<Scene>("harbour");
  const [look, setLook] = useState<Look>("clean");
  const [save, setSave] = useState<"saved" | "saving" | "dirty">("saved");
  const [published, setPublished] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [upload, setUpload] = useState<number | null>(null);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  const [form, setForm] = useState({ name: "", phone: "", route: ROUTES[0], cbm: "" });
  const [formErr, setFormErr] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [inbox, setInbox] = useState<Enquiry[]>([]);

  const edit = (fn: () => void) => {
    fn();
    setPublished(false);
    setSave("saving");
    later(() => setSave((s) => (s === "saving" ? "dirty" : s)), 700);
  };

  const startUpload = () => {
    setUpload(0);
    const steps = [18, 41, 63, 84, 100];
    steps.forEach((v, i) => later(() => setUpload(v), 260 * (i + 1)));
    later(() => {
      setUpload(null);
      edit(() => setScene("upload"));
      show("kantor-kelapa-gading.jpg uploaded and resized for phones.", "good");
    }, 260 * steps.length + 300);
  };

  const publish = () => {
    setPublishing(true);
    later(() => {
      setPublishing(false);
      setPublished(true);
      setSave("saved");
      show("Published. The home page is live on tirtafreight.example.", "good");
    }, 1400);
  };

  const submit = () => {
    const err: Record<string, string> = {};
    if (form.name.trim().length < 2) err.name = "Please enter your name";
    const digits = form.phone.replace(/\D/g, "");
    if (!/^(08|628)\d{7,11}$/.test(digits)) err.phone = "Enter a WhatsApp number, for example 0812 3456 7890";
    setFormErr(err);
    if (Object.keys(err).length) return;
    setSending(true);
    later(() => {
      setSending(false);
      setSent(true);
      setInbox((l) => [{ id: Date.now(), ...form, cbm: form.cbm || "Not sure", time: "09.47" }, ...l]);
    }, 1200);
  };

  const unread = inbox.filter((e) => !e.read).length;

  return (
    <div className={styles.demo}>
      <div className={styles.cms} aria-label="Content admin">
        <aside className={styles.rail}>
          <p className={styles.cmsLogo}>Tirta CMS</p>
          <button type="button" aria-current={tab === "page"} onClick={() => setTab("page")}>
            <Icon name="page" size={18} /> Pages
          </button>
          <button
            type="button"
            aria-current={tab === "inbox"}
            onClick={() => {
              setTab("inbox");
              setInbox((l) => l.map((e) => ({ ...e, read: true })));
            }}
          >
            <Icon name="inbox" size={18} /> Enquiries
            {unread > 0 && <b className={styles.unread}>{unread}</b>}
          </button>
          <button type="button" disabled>
            <Icon name="image" size={18} /> Media
          </button>
          <button type="button" disabled>
            <Icon name="settings" size={18} /> Settings
          </button>
          <div className={styles.user}>
            <span>DA</span>
            <p>
              Dewi Anggraini
              <small>Marketing</small>
            </p>
          </div>
        </aside>

        <div className={styles.panel}>
          {tab === "page" ? (
            <div key="page" className={styles.view}>
              <div className={styles.panelHead}>
                <div>
                  <p className={styles.crumb}>Pages /</p>
                  <p className={styles.panelTitle}>Home</p>
                </div>
                <span className={styles.saveState} data-state={save} aria-live="polite">
                  {save === "saving" ? (
                    <>
                      <Spinner size={12} /> Saving draft
                    </>
                  ) : published ? (
                    <>
                      <i data-live /> Live
                    </>
                  ) : (
                    <>
                      <i /> Draft saved, not published
                    </>
                  )}
                </span>
              </div>

              <label className={styles.field}>
                <span>Headline</span>
                <input value={headline} maxLength={70} onChange={(e) => edit(() => setHeadline(e.target.value))} />
                <small>{headline.length} / 70</small>
              </label>
              <label className={styles.field}>
                <span>Intro</span>
                <textarea value={intro} rows={3} maxLength={180} onChange={(e) => edit(() => setIntro(e.target.value))} />
                <small>{intro.length} / 180</small>
              </label>

              <fieldset className={styles.field}>
                <legend>Hero photo</legend>
                <div className={styles.media}>
                  {MEDIA.map((m) => (
                    <label key={m.id} className={styles.thumb}>
                      <input type="radio" name="scene" checked={scene === m.id} onChange={() => edit(() => setScene(m.id))} className="visually-hidden" />
                      <span className={styles.scene} data-scene={m.id} aria-hidden="true" />
                      <span className={styles.fname}>{m.name}</span>
                    </label>
                  ))}
                  {scene === "upload" && (
                    <label className={styles.thumb}>
                      <input type="radio" name="scene" checked readOnly className="visually-hidden" />
                      <span className={styles.scene} data-scene="upload" aria-hidden="true" />
                      <span className={styles.fname}>kantor-kelapa-gading.jpg</span>
                    </label>
                  )}
                  {scene !== "upload" && (
                    <button type="button" className={styles.uploadBox} onClick={startUpload} disabled={upload !== null}>
                      {upload === null ? (
                        <>
                          <Icon name="upload" size={18} />
                          Upload
                        </>
                      ) : (
                        <>
                          <span className={styles.progress}>
                            <i style={{ transform: `scaleX(${upload / 100})` }} />
                          </span>
                          {upload}%
                        </>
                      )}
                    </button>
                  )}
                </div>
              </fieldset>

              <fieldset className={styles.field}>
                <legend>Look</legend>
                <div className={styles.looks}>
                  {LOOKS.map((l) => (
                    <label key={l.id} className={styles.look}>
                      <input type="radio" name="look" checked={look === l.id} onChange={() => edit(() => setLook(l.id))} className="visually-hidden" />
                      <span className={styles.swatch} data-look={l.id} aria-hidden="true" />
                      {l.name}
                    </label>
                  ))}
                </div>
              </fieldset>

              <button type="button" className={styles.publish} onClick={publish} disabled={published || publishing || save === "saving"}>
                {publishing ? (
                  <>
                    <Spinner size={16} /> Publishing
                  </>
                ) : published ? (
                  <>
                    <Check size={16} /> Published
                  </>
                ) : (
                  "Publish changes"
                )}
              </button>
            </div>
          ) : (
            <div key="inbox" className={styles.view}>
              <div className={styles.panelHead}>
                <div>
                  <p className={styles.crumb}>Enquiries /</p>
                  <p className={styles.panelTitle}>Quote requests</p>
                </div>
              </div>
              {inbox.length === 0 ? (
                <div className={styles.empty}>
                  <span>
                    <Icon name="inbox" size={26} />
                  </span>
                  <p className={styles.emptyTitle}>No enquiries yet</p>
                  <p>Fill in the quote form on the site preview. It arrives here and by email to sales.</p>
                </div>
              ) : (
                <ul className={styles.inbox}>
                  {inbox.map((e) => (
                    <li key={e.id}>
                      <div className={styles.inTop}>
                        <b>{e.name}</b>
                        <span>Today, {e.time}</span>
                      </div>
                      <p>
                        {e.route} · {e.cbm} CBM
                      </p>
                      <p className={styles.inPhone}>{e.phone}</p>
                      <div className={styles.inActions}>
                        <span className={styles.waBtn}>Reply on WhatsApp</span>
                        <span className={styles.newTag}>New</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
        <Toast show={!!toast} tone={toast?.tone}>
          {toast?.text}
        </Toast>
      </div>

      <div className={styles.previewCol}>
        <div className={styles.previewBar}>
          <span className={styles.previewLabel}>
            Preview {published ? "(live)" : "(draft)"}
          </span>
          <div className={styles.devices} role="radiogroup" aria-label="Preview size">
            <button type="button" role="radio" aria-checked={device === "desktop"} onClick={() => setDevice("desktop")} aria-label="Desktop">
              <Icon name="desktop" size={16} />
            </button>
            <button type="button" role="radio" aria-checked={device === "mobile"} onClick={() => setDevice("mobile")} aria-label="Phone">
              <Icon name="mobile" size={16} />
            </button>
          </div>
        </div>
        <Browser url="tirtafreight.example" tab="Tirta Freight, China to Indonesia cargo" label="Live preview of the company website">
          <div className={styles.stage} data-device={device}>
            <div className={styles.site} data-look={look}>
              <header className={styles.nav}>
                <span className={styles.logo}>
                  <i aria-hidden="true" /> Tirta Freight
                </span>
                <span className={styles.links} aria-hidden="true">
                  <span>Services</span>
                  <span>Track</span>
                  <span>About</span>
                </span>
                <span className={styles.quote}>Get a quote</span>
              </header>
              <div className={styles.hero}>
                <div>
                  <h3 className={styles.h}>{headline || "Your headline"}</h3>
                  <p className={styles.p}>{intro}</p>
                  <div className={styles.ctas}>
                    <span className={styles.cta}>Request a quote</span>
                    <span className={styles.cta2}>Track shipment</span>
                  </div>
                </div>
                <span key={scene} className={styles.photo} data-scene={scene} role="img" aria-label="Hero photo" />
              </div>
              <ul className={styles.stats}>
                <li>
                  <b>2x a week</b>
                  <span>Sea departures</span>
                </li>
                <li>
                  <b>5 to 7 days</b>
                  <span>Air, door to door</span>
                </li>
                <li>
                  <b>3 warehouses</b>
                  <span>Guangzhou, Yiwu, Jakarta</span>
                </li>
              </ul>
              <div className={styles.formBlock}>
                <p className={styles.formTitle}>Request a quote</p>
                {sent ? (
                  <div className={styles.thanks} aria-live="polite">
                    <span>
                      <Check size={18} />
                    </span>
                    <p>
                      Thanks, {form.name.split(" ")[0]}. Our team replies on WhatsApp within working hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setForm({ name: "", phone: "", route: ROUTES[0], cbm: "" });
                      }}
                    >
                      Send another
                    </button>
                  </div>
                ) : (
                  <div className={styles.form}>
                    <label data-error={formErr.name ? true : undefined}>
                      <span>Name</span>
                      <input value={form.name} placeholder="Budi Santoso" onChange={(e) => setForm({ ...form, name: e.target.value })} />
                      {formErr.name && <small>{formErr.name}</small>}
                    </label>
                    <label data-error={formErr.phone ? true : undefined}>
                      <span>WhatsApp</span>
                      <input value={form.phone} inputMode="tel" placeholder="0812 3456 7890" onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                      {formErr.phone && <small>{formErr.phone}</small>}
                    </label>
                    <label>
                      <span>Route</span>
                      <select value={form.route} onChange={(e) => setForm({ ...form, route: e.target.value })}>
                        {ROUTES.map((r) => (
                          <option key={r}>{r}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span>Volume (CBM)</span>
                      <input value={form.cbm} inputMode="decimal" placeholder="2.5" onChange={(e) => setForm({ ...form, cbm: e.target.value })} />
                    </label>
                    <div className={styles.formFoot}>
                      <button type="button" className={styles.fill} onClick={() => setForm({ name: "Budi Santoso", phone: "0812 3456 7890", route: ROUTES[0], cbm: "2.5" })}>
                        Fill demo details
                      </button>
                      <button type="button" className={styles.send} onClick={submit} disabled={sending}>
                        {sending ? (
                          <>
                            <Spinner size={14} /> Sending
                          </>
                        ) : (
                          "Send request"
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Browser>
      </div>
    </div>
  );
}
