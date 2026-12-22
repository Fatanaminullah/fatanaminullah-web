"use client";

import { useState, type ReactNode } from "react";
import { rupiah } from "./frames";
import { Check, Icon, Spinner, useLater } from "./kit";
import styles from "./custom.module.css";

/* Four small, different examples of what can be built. Each is done in a few
   taps. The businesses, people and numbers are made up. */

type Kind = "approve" | "book" | "stock" | "sales";

const EXAMPLES: { id: Kind; label: string; short: string; who: string; was: string }[] = [
  { id: "approve", label: "Approve a purchase", short: "Approve", who: "Rangka Furniture, a workshop", was: "Before: a photo of the receipt in WhatsApp, and nobody sure who said yes." },
  { id: "book", label: "Book an appointment", short: "Book", who: "Studio Gerak, a pilates studio", was: "Before: bookings by chat, double-booked slots, no reminders." },
  { id: "stock", label: "Count stock", short: "Stock", who: "Kala Goods, a shop store room", was: "Before: a printed list, a pen, and an evening typing it into Excel." },
  { id: "sales", label: "See today's sales", short: "Sales", who: "Rindang Coffee, three outlets", was: "Before: each outlet sends a screenshot of the till at closing." },
];

export default function CustomDemo() {
  const [kind, setKind] = useState<Kind>("approve");
  const ex = EXAMPLES.find((e) => e.id === kind) ?? EXAMPLES[0];
  return (
    <div className={styles.demo}>
      <div className={styles.picker} role="tablist" aria-label="Examples">
        {EXAMPLES.map((e) => (
          <button key={e.id} type="button" role="tab" aria-selected={kind === e.id} onClick={() => setKind(e.id)}>
            <span className={styles.long}>{e.label}</span>
            <span className={styles.short}>{e.short}</span>
          </button>
        ))}
      </div>
      <div className={styles.panel} role="tabpanel" aria-label={ex.label}>
        <div className={styles.panelHead}>
          <p className={styles.who}>{ex.who}</p>
          <p className={styles.was}>{ex.was}</p>
        </div>
        <div className={styles.app} key={kind}>
          {kind === "approve" && <Approve />}
          {kind === "book" && <Book />}
          {kind === "stock" && <Stock />}
          {kind === "sales" && <Sales />}
        </div>
        <p className={styles.note}>Four examples out of many. Yours can be anything your team does by hand today.</p>
      </div>
    </div>
  );
}

function Done({ title, children, onAgain }: { title: string; children: ReactNode; onAgain: () => void }) {
  return (
    <div className={styles.done}>
      <span className={styles.doneIcon}>
        <Check size={22} />
      </span>
      <p className={styles.doneTitle}>{title}</p>
      <div className={styles.doneBody}>{children}</div>
      <button type="button" className={styles.ghost} onClick={onAgain}>
        Try again
      </button>
    </div>
  );
}

/* ----- 1. purchase approval */
function Approve() {
  const [step, setStep] = useState<"manager" | "finance" | "paid">("manager");
  const [busy, setBusy] = useState(false);
  const later = useLater();
  const act = (next: "finance" | "paid") => {
    setBusy(true);
    later(() => {
      setBusy(false);
      setStep(next);
    }, 600);
  };
  const history = [
    { who: "Rizky, workshop", what: "Asked for teak oil, 20 litres, with the supplier quote", time: "09.12" },
    ...(step !== "manager" ? [{ who: "Ratna, production manager", what: "Approved", time: "09.14" }] : []),
    ...(step === "paid" ? [{ who: "Hendra, finance", what: "Paid the supplier", time: "09.15" }] : []),
  ];
  return (
    <div className={styles.flow}>
      <div className={styles.card}>
        <div className={styles.row}>
          <b>Teak oil finish, 20 litres</b>
          <b>{rupiah(2800000)}</b>
        </div>
        <p className={styles.soft}>CV Sumber Kayu · quote attached</p>
        <ol className={styles.track} aria-label="Status">
          {["Asked", "Approved", "Paid"].map((s, i) => {
            const at = step === "manager" ? 0 : step === "finance" ? 1 : 2;
            return (
              <li key={s} data-on={i <= at || undefined}>
                <i>{i <= at ? <Check size={12} /> : null}</i>
                {s}
              </li>
            );
          })}
        </ol>
      </div>
      {step === "paid" ? (
        <Done title="Paid, and everyone knows" onAgain={() => setStep("manager")}>
          Rizky got a WhatsApp message that the oil is ordered.
        </Done>
      ) : (
        <div className={styles.actBox}>
          <p className={styles.as}>
            You are <b>{step === "manager" ? "Ratna, the manager" : "Hendra, in finance"}</b>
          </p>
          <button type="button" className={styles.primary} disabled={busy} onClick={() => act(step === "manager" ? "finance" : "paid")}>
            {busy ? <Spinner size={16} /> : null}
            {step === "manager" ? "Approve" : "Mark as paid"}
          </button>
        </div>
      )}
      <ul className={styles.history} aria-label="History">
        {history.map((h) => (
          <li key={h.time}>
            <span className={styles.time}>{h.time}</span>
            <span>
              <b>{h.who}</b> {h.what}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ----- 2. booking */
const DAYS = ["Mon 12", "Tue 13", "Wed 14", "Thu 15"];
const SLOTS = ["07.00", "08.00", "09.00", "17.00", "18.00", "19.00"];
const TAKEN = new Set(["Mon 12 07.00", "Mon 12 18.00", "Tue 13 08.00", "Tue 13 19.00", "Wed 14 07.00", "Wed 14 17.00", "Thu 15 18.00"]);

function Book() {
  const [day, setDay] = useState(DAYS[0]);
  const [slot, setSlot] = useState<string | null>(null);
  const [state, setState] = useState<"pick" | "busy" | "done">("pick");
  const later = useLater();
  if (state === "done")
    return (
      <Done title={`Booked: ${day}, ${slot}`} onAgain={() => { setSlot(null); setState("pick"); }}>
        Reformer class with Maya. A reminder goes out on WhatsApp the evening before, and the slot is gone for everyone else.
      </Done>
    );
  return (
    <div className={styles.flow}>
      <p className={styles.step}>Reformer class, 50 minutes</p>
      <div className={styles.days}>
        {DAYS.map((d) => (
          <button key={d} type="button" aria-pressed={day === d} onClick={() => { setDay(d); setSlot(null); }}>
            {d}
          </button>
        ))}
      </div>
      <div className={styles.slots}>
        {SLOTS.map((s) => {
          const taken = TAKEN.has(`${day} ${s}`);
          return (
            <button key={s} type="button" disabled={taken} aria-pressed={slot === s} onClick={() => setSlot(s)}>
              {s}
              <small>{taken ? "Full" : "Open"}</small>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className={styles.primary}
        disabled={!slot || state === "busy"}
        onClick={() => {
          setState("busy");
          later(() => setState("done"), 700);
        }}
      >
        {state === "busy" ? <Spinner size={16} /> : null}
        {slot ? `Book ${day}, ${slot}` : "Pick a time"}
      </button>
    </div>
  );
}

/* ----- 3. stock count */
const ITEMS = [
  { id: "pack", name: "Daypack 18L, chalk", expect: 12 },
  { id: "tote", name: "Market tote, natural", expect: 30 },
  { id: "tee", name: "Heavyweight tee, M", expect: 24 },
  { id: "cap", name: "Six-panel cap, navy", expect: 18 },
];

function Stock() {
  const [counts, setCounts] = useState<Record<string, number>>({ pack: 12, tote: 27, tee: 24, cap: 18 });
  const [done, setDone] = useState(false);
  const off = ITEMS.filter((i) => counts[i.id] !== i.expect);
  if (done)
    return (
      <Done title={off.length ? `${off.length} item${off.length > 1 ? "s" : ""} off` : "Everything matches"} onAgain={() => setDone(false)}>
        {off.length ? (
          <ul className={styles.offList}>
            {off.map((i) => (
              <li key={i.id}>
                {i.name}: counted {counts[i.id]}, system says {i.expect}
              </li>
            ))}
          </ul>
        ) : (
          "The stock in the system is now confirmed."
        )}
        <p className={styles.soft}>The owner gets this report the moment you finish, not the next morning.</p>
      </Done>
    );
  return (
    <div className={styles.flow}>
      <p className={styles.step}>Count what is on the shelf. The totes look short.</p>
      <ul className={styles.counts}>
        {ITEMS.map((i) => (
          <li key={i.id} data-off={counts[i.id] !== i.expect || undefined}>
            <span className={styles.countName}>
              {i.name}
              <small>System: {i.expect}</small>
            </span>
            <span className={styles.stepper}>
              <button type="button" aria-label={`One less ${i.name}`} onClick={() => setCounts((c) => ({ ...c, [i.id]: Math.max(0, c[i.id] - 1) }))}>
                <Icon name="minus" size={16} />
              </button>
              <output>{counts[i.id]}</output>
              <button type="button" aria-label={`One more ${i.name}`} onClick={() => setCounts((c) => ({ ...c, [i.id]: c[i.id] + 1 }))}>
                <Icon name="plus" size={16} />
              </button>
            </span>
          </li>
        ))}
      </ul>
      <button type="button" className={styles.primary} onClick={() => setDone(true)}>
        Finish count
      </button>
    </div>
  );
}

/* ----- 4. sales today */
const OUTLETS = {
  All: [8, 22, 31, 18, 14, 26, 35, 29, 16],
  Kemang: [3, 9, 12, 7, 5, 9, 13, 11, 6],
  Senopati: [4, 8, 11, 6, 5, 10, 14, 12, 7],
  Bintaro: [1, 5, 8, 5, 4, 7, 8, 6, 3],
} as const;
const HOURS = ["07", "08", "09", "10", "11", "12", "13", "14", "15"];
const CUP = 38000;

function Sales() {
  const [outlet, setOutlet] = useState<keyof typeof OUTLETS>("All");
  const data: readonly number[] = OUTLETS[outlet];
  const cups = data.reduce((a, b) => a + b, 0);
  const max = Math.max(...OUTLETS.All);
  const peak = HOURS[data.indexOf(Math.max(...data))];
  return (
    <div className={styles.flow}>
      <div className={styles.days}>
        {(Object.keys(OUTLETS) as (keyof typeof OUTLETS)[]).map((o) => (
          <button key={o} type="button" aria-pressed={outlet === o} onClick={() => setOutlet(o)}>
            {o}
          </button>
        ))}
      </div>
      <div className={styles.tiles}>
        <div>
          <small>Sales so far</small>
          <b>{rupiah(cups * CUP)}</b>
        </div>
        <div>
          <small>Cups</small>
          <b>{cups}</b>
        </div>
        <div>
          <small>Busiest hour</small>
          <b>{peak}.00</b>
        </div>
      </div>
      <figure className={styles.chart} aria-label={`Cups sold per hour, ${outlet}`}>
        <div className={styles.bars} key={outlet}>
          {data.map((v, i) => (
            <span key={HOURS[i]} style={{ height: `${(v / max) * 100}%` }} title={`${HOURS[i]}.00: ${v} cups`} data-peak={HOURS[i] === peak || undefined} />
          ))}
        </div>
        <div className={styles.hours} aria-hidden="true">
          {HOURS.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
        <figcaption>Cups sold per hour today, updated as each order is paid</figcaption>
      </figure>
    </div>
  );
}
