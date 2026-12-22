"use client";

import { useState, type ReactNode } from "react";
import { Browser, rupiah } from "./frames";
import { Check, Icon, Skeleton, Spinner, Toast, useLater, useToast } from "./kit";
import styles from "./workflow.module.css";

// Rangka Furniture is made up, and so are its people, vendors and requests.
// The flow is a generic purchase request, not any client's process.

type Role = "rizky" | "ratna" | "hendra";
type Status = "manager" | "back" | "finance" | "paid";
type Tab = "mine" | "todo" | "all";

const PEOPLE: Record<Role | "agus", { name: string; first: string; initials: string; title: string }> = {
  rizky: { name: "Rizky Ramadhan", first: "Rizky", initials: "RR", title: "Workshop staff" },
  ratna: { name: "Ratna Puspita", first: "Ratna", initials: "RP", title: "Production manager" },
  hendra: { name: "Hendra Gunawan", first: "Hendra", initials: "HG", title: "Finance" },
  agus: { name: "Agus Setiawan", first: "Agus", initials: "AS", title: "Workshop staff" },
};

const ROLES: Role[] = ["rizky", "ratna", "hendra"];
const CATEGORIES = ["Materials", "Tools", "Services", "Other"];
const DATES = ["Kam, 24 Des", "Sen, 28 Des", "Rab, 30 Des", "Sen, 4 Jan"];
const BUDGET = 15_000_000;

type Event = { who: string; what: string; note?: string; at: string; tone?: "good" | "back" };
type Request = {
  id: string;
  title: string;
  category: string;
  vendor: string;
  amount: number;
  needBy: string;
  by: Role | "agus";
  status: Status;
  file?: string;
  history: Event[];
};
type Note = { id: number; at: string; to: string; text: string };

const SEED: Request[] = [
  {
    id: "PR-2612-017",
    title: "Truck rental to the Jakarta showroom",
    category: "Services",
    vendor: "CV Angkut Makmur",
    amount: 3_400_000,
    needBy: "Kam, 24 Des",
    by: "agus",
    status: "finance",
    file: "penawaran-angkut-makmur.pdf",
    history: [
      { who: "Agus Setiawan", what: "Submitted", at: "Sen, 21 Des, 15.02" },
      { who: "Ratna Puspita", what: "Approved", at: "Sen, 21 Des, 16.30", tone: "good" },
    ],
  },
  {
    id: "PR-2612-014",
    title: "Sandpaper and wood glue",
    category: "Materials",
    vendor: "Toko Bangunan Sinar Jaya",
    amount: 1_250_000,
    needBy: "Jum, 18 Des",
    by: "rizky",
    status: "paid",
    file: "nota-sinar-jaya.jpg",
    history: [
      { who: "Rizky Ramadhan", what: "Submitted", at: "Kam, 17 Des, 08.40" },
      { who: "Ratna Puspita", what: "Approved", at: "Kam, 17 Des, 10.05", tone: "good" },
      { who: "Hendra Gunawan", what: "Approved", at: "Kam, 17 Des, 13.20", tone: "good" },
      { who: "Hendra Gunawan", what: "Paid", note: "Transfer BCA, ref 1812-0931", at: "Jum, 18 Des, 09.10", tone: "good" },
    ],
  },
  {
    id: "PR-2612-009",
    title: "Saw blades, 10 inch, 4 pieces",
    category: "Tools",
    vendor: "Toko Teknik Abadi",
    amount: 860_000,
    needBy: "Sen, 14 Des",
    by: "rizky",
    status: "paid",
    history: [
      { who: "Rizky Ramadhan", what: "Submitted", at: "Rab, 9 Des, 11.15" },
      { who: "Ratna Puspita", what: "Sent back", note: "Please add the brand, the old ones wore out fast.", at: "Rab, 9 Des, 13.02", tone: "back" },
      { who: "Rizky Ramadhan", what: "Resubmitted", note: "Title changed to include the brand", at: "Rab, 9 Des, 13.40" },
      { who: "Ratna Puspita", what: "Approved", at: "Rab, 9 Des, 14.10", tone: "good" },
      { who: "Hendra Gunawan", what: "Approved", at: "Kam, 10 Des, 09.30", tone: "good" },
      { who: "Hendra Gunawan", what: "Paid", note: "Transfer BCA, ref 1012-0418", at: "Kam, 10 Des, 11.05", tone: "good" },
    ],
  },
];

const DEMO_FORM = {
  title: "Teak oil finish, 20 litres",
  category: "Materials",
  vendor: "CV Sumber Kayu Jepara",
  amount: "2800000",
  needBy: "Sen, 28 Des",
};

const EMPTY_FORM = { title: "", category: "Materials", vendor: "", amount: "", needBy: DATES[1] };

const STATUS_LABEL: Record<Status, (r: Request) => string> = {
  manager: () => "Waiting for Ratna",
  back: (r) => `Sent back to ${PEOPLE[r.by].first}`,
  finance: () => "Waiting for Hendra",
  paid: () => "Paid",
};

/** Who has to act next on a request, if anyone. */
function owner(r: Request): Role | "agus" | null {
  if (r.status === "manager") return "ratna";
  if (r.status === "finance") return "hendra";
  if (r.status === "back") return r.by;
  return null;
}

export default function WorkflowDemo() {
  const later = useLater();
  const { toast, show } = useToast(3200);

  const [role, setRole] = useState<Role>("rizky");
  const [tab, setTab] = useState<Tab>("mine");
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState<Request[]>(SEED);
  const [notes, setNotes] = useState<Note[]>([
    { id: 1, at: "Yesterday, 16.31", to: "Hendra", text: "Agus's truck rental, Rp3.400.000, is approved by Ratna and waiting for you." },
  ]);
  const [clock, setClock] = useState(0);

  // form
  const [formFor, setFormFor] = useState<string | "new" | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [file, setFile] = useState<string | null>(null);
  const [upload, setUpload] = useState<number | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);

  // manager's send-back note
  const [backOpen, setBackOpen] = useState(false);
  const [backNote, setBackNote] = useState("");
  const [backErr, setBackErr] = useState("");

  // all requests
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "waiting" | "back" | "paid">("all");

  const [done, setDone] = useState({ submit: false, review: false, pay: false });
  const [newId, setNewId] = useState<string | null>(null);

  const me = PEOPLE[role];
  const now = () => {
    const m = 9 * 60 + 12 + clock;
    return `${String(Math.floor(m / 60)).padStart(2, "0")}.${String(m % 60).padStart(2, "0")}`;
  };
  const tick = () => setClock((c) => c + 3 + (c % 2));
  const stamp = () => `Sel, 22 Des, ${now()}`;
  const notify = (to: string, text: string) => setNotes((l) => [{ id: Date.now(), at: `Today, ${now()}`, to, text }, ...l].slice(0, 4));

  const update = (id: string, fn: (r: Request) => Request) => setRequests((l) => l.map((r) => (r.id === id ? fn(r) : r)));

  const mine = requests.filter((r) => r.by === role);
  const todo = requests.filter((r) => owner(r) === role && r.status !== "back");
  const backToMe = requests.filter((r) => r.status === "back" && r.by === role);
  const waitingCount = todo.length + backToMe.length;
  const open = requests.find((r) => r.id === openId) ?? null;

  const usedBudget = 5_640_000 + requests.filter((r) => r.status === "finance" || r.status === "paid").reduce((s, r) => s + r.amount, 0);

  const switchRole = (r: Role, then?: { tab?: Tab; open?: string }) => {
    setRole(r);
    setTab(then?.tab ?? (r === "rizky" ? "mine" : "todo"));
    setOpenId(then?.open ?? null);
    setFormFor(null);
    setBackOpen(false);
    setBackErr("");
    setLoading(true);
    later(() => setLoading(false), 450);
  };

  const go = (t: Tab) => {
    setTab(t);
    setOpenId(null);
    setFormFor(null);
  };

  const startForm = (r?: Request) => {
    setErrors({});
    setUpload(null);
    if (r) {
      setFormFor(r.id);
      setForm({ title: r.title, category: r.category, vendor: r.vendor, amount: String(r.amount), needBy: r.needBy });
      setFile(r.file ?? null);
    } else {
      setFormFor("new");
      setForm(EMPTY_FORM);
      setFile(null);
    }
    setOpenId(null);
  };

  const attach = () => {
    setUpload(0);
    [22, 48, 71, 100].forEach((v, i) => later(() => setUpload(v), 220 * (i + 1)));
    later(() => {
      setUpload(null);
      setFile("penawaran-sumber-kayu.pdf");
      setErrors((e) => ({ ...e, file: "" }));
    }, 220 * 4 + 250);
  };

  const amount = Number(form.amount.replace(/\D/g, "")) || 0;

  const submit = () => {
    const err: Record<string, string> = {};
    if (form.title.trim().length < 3) err.title = "Say what you need";
    if (form.vendor.trim().length < 3) err.vendor = "Add the shop or vendor";
    if (amount < 10_000) err.amount = "Enter the amount";
    else if (amount > 1_000_000 && !file) err.file = "Requests over Rp1.000.000 need a quote attached";
    setErrors(err);
    if (Object.values(err).some(Boolean)) return;

    setBusy("submit");
    later(() => {
      setBusy(null);
      tick();
      if (formFor && formFor !== "new") {
        const prev = requests.find((r) => r.id === formFor);
        const changes: string[] = [];
        if (prev && prev.amount !== amount) changes.push(`amount changed from ${rupiah(prev.amount)} to ${rupiah(amount)}`);
        if (prev && prev.vendor !== form.vendor) changes.push(`vendor changed to ${form.vendor}`);
        if (prev && prev.title !== form.title) changes.push("title changed");
        const note = changes.length ? changes.join(", ").replace(/^./, (c) => c.toUpperCase()) : "No changes, reply added";
        update(formFor, (r) => ({
          ...r,
          ...form,
          amount,
          file: file ?? undefined,
          status: "manager",
          history: [...r.history, { who: me.name, what: "Resubmitted", note, at: stamp() }],
        }));
        notify("Ratna", `${me.first} updated ${formFor} and sent it back to you.`);
        show(`${formFor} sent to Ratna Puspita again.`, "good");
        setOpenId(formFor);
      } else {
        const id = "PR-2612-021";
        const req: Request = {
          id,
          ...form,
          amount,
          by: role,
          status: "manager",
          file: file ?? undefined,
          history: [{ who: me.name, what: "Submitted", at: stamp() }],
        };
        setRequests((l) => [req, ...l]);
        setNewId(id);
        setDone((d) => ({ ...d, submit: true }));
        notify("Ratna", `${me.first} asks ${rupiah(amount)} for ${form.title}. Open it to approve.`);
        show(`${id} sent to Ratna Puspita for approval.`, "good");
        setOpenId(id);
      }
      setFormFor(null);
      setTab("mine");
    }, 1100);
  };

  const approve = (r: Request) => {
    setBusy("approve");
    later(() => {
      setBusy(null);
      tick();
      const next: Status = r.status === "manager" ? "finance" : "paid";
      if (r.status === "manager") {
        update(r.id, (x) => ({ ...x, status: next, history: [...x.history, { who: me.name, what: "Approved", at: stamp(), tone: "good" }] }));
        notify("Hendra", `${r.id}, ${rupiah(r.amount)} for ${r.title}, is approved by Ratna and waiting for you.`);
        show(`Approved. ${r.id} moves to Hendra in Finance.`, "good");
        if (r.id === newId) setDone((d) => ({ ...d, review: true }));
      }
    }, 900);
  };

  const pay = (r: Request) => {
    setBusy("pay");
    later(() => {
      setBusy(null);
      tick();
      const ref = `Transfer BCA, ref 2212-0${417 + requests.indexOf(r)}`;
      update(r.id, (x) => ({
        ...x,
        status: "paid",
        history: [
          ...x.history,
          { who: me.name, what: "Approved", at: stamp(), tone: "good" },
          { who: me.name, what: "Paid", note: ref, at: stamp(), tone: "good" },
        ],
      }));
      notify(PEOPLE[r.by].first, `${r.id} is paid to ${r.vendor}. ${ref}.`);
      show(`${r.id} marked as paid.`, "good");
      if (r.id === newId) setDone((d) => ({ ...d, pay: true }));
    }, 1200);
  };

  const sendBack = (r: Request) => {
    if (backNote.trim().length < 4) {
      setBackErr(`Add a note so ${PEOPLE[r.by].first} knows what to change`);
      return;
    }
    setBusy("back");
    later(() => {
      setBusy(null);
      tick();
      update(r.id, (x) => ({ ...x, status: "back", history: [...x.history, { who: me.name, what: "Sent back", note: backNote.trim(), at: stamp(), tone: "back" }] }));
      notify(PEOPLE[r.by].first, `Ratna sent ${r.id} back: "${backNote.trim()}"`);
      show(`Sent back to ${PEOPLE[r.by].first} with your note.`);
      setBackOpen(false);
      setBackNote("");
      if (r.id === newId) setDone((d) => ({ ...d, review: true }));
    }, 800);
  };

  const shown = requests.filter((r) => {
    const q = query.trim().toLowerCase();
    if (q && !`${r.id} ${r.title} ${r.vendor} ${PEOPLE[r.by].name}`.toLowerCase().includes(q)) return false;
    if (filter === "waiting") return r.status === "manager" || r.status === "finance";
    if (filter === "back") return r.status === "back";
    if (filter === "paid") return r.status === "paid";
    return true;
  });

  const list = tab === "mine" ? mine : tab === "todo" ? [...backToMe, ...todo] : shown;

  return (
    <div className={styles.demo}>
      <Browser url="requests.rangka.example" tab="Requests · Rangka Furniture" label="Approval system demo, Rangka Furniture">
        <div className={styles.app}>
          <header className={styles.top}>
            <p className={styles.logo}>
              <span aria-hidden="true" className={styles.mark} />
              Rangka Requests
            </p>
            <div className={styles.roles} role="radiogroup" aria-label="Viewing as">
              <span className={styles.rolesLabel}>Viewing as</span>
              {ROLES.map((r) => (
                <button key={r} type="button" role="radio" aria-checked={role === r} onClick={() => role !== r && switchRole(r)} className={styles.role}>
                  <span className={styles.avatar} data-who={r}>
                    {PEOPLE[r].initials}
                  </span>
                  <span className={styles.roleText}>
                    {PEOPLE[r].first}
                    <small>{PEOPLE[r].title}</small>
                  </span>
                </button>
              ))}
            </div>
          </header>

          <div className={styles.body}>
            <nav className={styles.rail} aria-label="Sections">
              <button type="button" aria-label="My requests" aria-current={tab === "mine" && !formFor} onClick={() => go("mine")}>
                <Icon name="page" size={18} /> <Label long="My requests" short="Mine" />
              </button>
              <button type="button" aria-label={`Waiting for me${waitingCount ? `, ${waitingCount}` : ""}`} aria-current={tab === "todo" && !formFor} onClick={() => go("todo")}>
                <Icon name="inbox" size={18} /> <Label long="Waiting for me" short="To do" />
                {waitingCount > 0 && <b className={styles.count}>{waitingCount}</b>}
              </button>
              <button type="button" aria-label="All requests" aria-current={tab === "all" && !formFor} onClick={() => go("all")}>
                <Icon name="clock" size={18} /> <Label long="All requests" short="All" />
              </button>
              <button type="button" aria-label="New request" className={styles.newBtn} onClick={() => startForm()}>
                <Icon name="plus" size={16} /> <Label long="New request" short="New" />
              </button>
            </nav>

            <main className={styles.main}>
              {loading ? (
                <div className={styles.view} aria-busy="true">
                  <Skeleton className={styles.skTitle} />
                  {[0, 1, 2].map((i) => (
                    <Skeleton key={i} className={styles.skRow} />
                  ))}
                </div>
              ) : formFor ? (
                <div key={`form-${formFor}`} className={styles.view}>
                  <button type="button" className={styles.backLink} onClick={() => setFormFor(null)}>
                    <Icon name="back" size={16} /> Cancel
                  </button>
                  <div className={styles.head}>
                    <div>
                      <p className={styles.crumb}>{formFor === "new" ? "New request /" : `${formFor} /`}</p>
                      <h3 className={styles.title}>{formFor === "new" ? "Purchase request" : "Edit and resubmit"}</h3>
                    </div>
                    {formFor === "new" && (
                      <button type="button" className={styles.ghost} onClick={() => { setForm(DEMO_FORM); setErrors({}); }}>
                        Fill demo details
                      </button>
                    )}
                  </div>

                  <div className={styles.form}>
                    <Field label="What do you need?" error={errors.title} wide>
                      <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="For example: teak oil finish, 20 litres" />
                    </Field>
                    <Field label="Category">
                      <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                        {CATEGORIES.map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Needed by">
                      <select value={form.needBy} onChange={(e) => setForm({ ...form, needBy: e.target.value })}>
                        {DATES.map((d) => (
                          <option key={d}>{d}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Shop or vendor" error={errors.vendor}>
                      <input value={form.vendor} onChange={(e) => setForm({ ...form, vendor: e.target.value })} placeholder="CV, toko or name" />
                    </Field>
                    <Field label="Amount" error={errors.amount}>
                      <span className={styles.money}>
                        <span>Rp</span>
                        <input
                          inputMode="numeric"
                          value={amount ? amount.toLocaleString("id-ID") : ""}
                          onChange={(e) => setForm({ ...form, amount: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                          placeholder="0"
                          aria-label="Amount in rupiah"
                        />
                      </span>
                    </Field>
                    <div className={styles.wide}>
                      <p className={styles.label}>Quote or receipt</p>
                      {file ? (
                        <span className={styles.file}>
                          <Icon name="page" size={16} /> {file}
                          <button type="button" aria-label="Remove file" onClick={() => setFile(null)}>
                            <Icon name="close" size={14} />
                          </button>
                        </span>
                      ) : (
                        <button type="button" className={styles.attach} onClick={attach} disabled={upload !== null} data-error={errors.file ? "true" : undefined}>
                          {upload === null ? (
                            <>
                              <Icon name="upload" size={16} /> Attach a file
                            </>
                          ) : (
                            <>
                              <span className={styles.progress}>
                                <i style={{ transform: `scaleX(${upload / 100})` }} />
                              </span>
                              Uploading {upload}%
                            </>
                          )}
                        </button>
                      )}
                      {errors.file && <p className={styles.error}>{errors.file}</p>}
                      <p className={styles.hint}>Over Rp1.000.000, a quote is required. Ratna approves first, then Hendra in Finance.</p>
                    </div>
                  </div>

                  <div className={styles.actions}>
                    <button type="button" className={styles.primary} onClick={submit} disabled={busy === "submit"}>
                      {busy === "submit" ? (
                        <>
                          <Spinner size={14} /> Sending
                        </>
                      ) : (
                        <>
                          <Icon name="send" size={16} /> {formFor === "new" ? "Submit for approval" : "Resubmit"}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : open ? (
                <div key={`open-${open.id}-${role}`} className={styles.view}>
                  <button type="button" className={styles.backLink} onClick={() => setOpenId(null)}>
                    <Icon name="back" size={16} /> Back
                  </button>
                  <div className={styles.head}>
                    <div>
                      <p className={styles.crumb}>
                        {open.id} · {PEOPLE[open.by].name}
                      </p>
                      <h3 className={styles.title}>{open.title}</h3>
                    </div>
                    <StatusChip r={open} />
                  </div>

                  <dl className={styles.facts}>
                    <div>
                      <dt>Amount</dt>
                      <dd className={styles.amount}>{rupiah(open.amount)}</dd>
                    </div>
                    <div>
                      <dt>Vendor</dt>
                      <dd>{open.vendor}</dd>
                    </div>
                    <div>
                      <dt>Category</dt>
                      <dd>{open.category}</dd>
                    </div>
                    <div>
                      <dt>Needed by</dt>
                      <dd>{open.needBy}</dd>
                    </div>
                  </dl>
                  {open.file && (
                    <span className={styles.file}>
                      <Icon name="page" size={16} /> {open.file}
                    </span>
                  )}

                  {role === "ratna" && open.status === "manager" && (
                    <p className={styles.budget}>
                      December production budget: {rupiah(usedBudget)} of {rupiah(BUDGET)} used. This request brings it to {rupiah(usedBudget + open.amount)}.
                      <span className={styles.bar} aria-hidden="true">
                        <i style={{ transform: `scaleX(${Math.min(1, usedBudget / BUDGET)})` }} />
                        <i data-add style={{ transform: `scaleX(${Math.min(1, (usedBudget + open.amount) / BUDGET)})` }} />
                      </span>
                    </p>
                  )}

                  <Actions
                    r={open}
                    role={role}
                    busy={busy}
                    backOpen={backOpen}
                    backNote={backNote}
                    backErr={backErr}
                    onApprove={() => approve(open)}
                    onPay={() => pay(open)}
                    onOpenBack={() => {
                      setBackOpen(true);
                      setBackErr("");
                    }}
                    onCancelBack={() => setBackOpen(false)}
                    onNote={(v) => {
                      setBackNote(v);
                      setBackErr("");
                    }}
                    onSendBack={() => sendBack(open)}
                    onEdit={() => startForm(open)}
                    onSwitch={(r) => switchRole(r, { tab: "todo", open: open.id })}
                  />

                  <h4 className={styles.histTitle}>History</h4>
                  <ol className={styles.history}>
                    {open.history.map((e, i) => (
                      <li key={i} data-tone={e.tone} data-new={i === open.history.length - 1 && e.at.startsWith("Sel") ? "true" : undefined}>
                        <span className={styles.dot} aria-hidden="true" />
                        <p>
                          <b>{e.what}</b> by {e.who}
                          <small>{e.at}</small>
                        </p>
                        {e.note && <p className={styles.note}>{e.note}</p>}
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div key={`list-${tab}-${role}`} className={styles.view}>
                  <div className={styles.head}>
                    <div>
                      <p className={styles.crumb}>{me.name} /</p>
                      <h3 className={styles.title}>{tab === "mine" ? "My requests" : tab === "todo" ? "Waiting for me" : "All requests"}</h3>
                    </div>
                  </div>

                  {tab === "all" && (
                    <div className={styles.tools}>
                      <label className={styles.search}>
                        <Icon name="search" size={16} />
                        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search requests" aria-label="Search requests" />
                      </label>
                      <div className={styles.chips} role="radiogroup" aria-label="Status">
                        {(
                          [
                            ["all", "All"],
                            ["waiting", "Waiting"],
                            ["back", "Sent back"],
                            ["paid", "Paid"],
                          ] as const
                        ).map(([k, l]) => (
                          <button key={k} type="button" role="radio" aria-checked={filter === k} onClick={() => setFilter(k)}>
                            {l}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {list.length === 0 ? (
                    <div className={styles.empty}>
                      <Icon name="inbox" size={28} />
                      <p className={styles.emptyTitle}>
                        {tab === "todo" ? "Nothing is waiting for you" : tab === "mine" ? "You have not asked for anything yet" : `No requests match${query ? ` "${query}"` : ""}`}
                      </p>
                      <p>
                        {tab === "todo"
                          ? "When someone needs your approval, it shows up here and you get a WhatsApp message."
                          : tab === "mine"
                            ? "New requests you submit show up here with their status."
                            : "Try another word or status."}
                      </p>
                      {tab === "mine" && (
                        <button type="button" className={styles.ghost} onClick={() => startForm()}>
                          New request
                        </button>
                      )}
                    </div>
                  ) : (
                    <ul className={styles.rows}>
                      {list.map((r) => (
                        <li key={r.id}>
                          <button type="button" className={styles.row} onClick={() => setOpenId(r.id)} data-new={r.id === newId && r.status !== "paid" ? "true" : undefined}>
                            <span className={styles.rowMain}>
                              <b>{r.title}</b>
                              <small>
                                {r.id} · {PEOPLE[r.by].name} · {r.history[r.history.length - 1].at.split(",").slice(0, 2).join(",")}
                              </small>
                            </span>
                            <span className={styles.rowSide}>
                              <b>{rupiah(r.amount)}</b>
                              <StatusChip r={r} />
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </main>
          </div>
          <Toast show={!!toast} tone={toast?.tone}>
            {toast?.text}
          </Toast>
        </div>
      </Browser>

      <aside className={styles.side} aria-label="What happens around the request">
        <p className={styles.sideTitle}>Try the main path</p>
        <ol className={styles.steps}>
          <Step done={done.submit} n={1} text="As Rizky, submit a purchase request. Try it without a quote first." />
          <Step done={done.review} n={2} text="As Ratna, send it back with a note, or approve it" />
          <Step done={done.pay} n={3} text="As Hendra, pay it, then read the history" />
        </ol>

        <div className={styles.feed}>
          <div className={styles.feedHead}>
            <p className={styles.feedTitle}>Who gets told</p>
            <span className={styles.live}>
              <i /> WhatsApp
            </span>
          </div>
          <ul className={styles.notes}>
            {notes.map((n) => (
              <li key={n.id}>
                <span className={styles.noteTo}>
                  To {n.to}
                  <small>{n.at}</small>
                </span>
                <span>{n.text}</span>
              </li>
            ))}
          </ul>
          <p className={styles.feedNote}>Nobody has to chase anyone. The next person is told the moment it is their turn.</p>
        </div>
      </aside>
    </div>
  );
}

function Field({ label, error, wide, children }: { label: string; error?: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={`${styles.field} ${wide ? styles.wide : ""}`} data-error={error ? "true" : undefined}>
      <span className={styles.label}>{label}</span>
      {children}
      {error && <span className={styles.error}>{error}</span>}
    </label>
  );
}

function Label({ long, short }: { long: string; short: string }) {
  return (
    <>
      <span className={styles.long}>{long}</span>
      <span className={styles.short}>{short}</span>
    </>
  );
}

function StatusChip({ r }: { r: Request }) {
  return (
    <span className={styles.chip} data-status={r.status}>
      {r.status === "paid" && <Check size={12} />}
      {STATUS_LABEL[r.status](r)}
    </span>
  );
}

function Actions({
  r,
  role,
  busy,
  backOpen,
  backNote,
  backErr,
  onApprove,
  onPay,
  onOpenBack,
  onCancelBack,
  onNote,
  onSendBack,
  onEdit,
  onSwitch,
}: {
  r: Request;
  role: Role;
  busy: string | null;
  backOpen: boolean;
  backNote: string;
  backErr: string;
  onApprove: () => void;
  onPay: () => void;
  onOpenBack: () => void;
  onCancelBack: () => void;
  onNote: (v: string) => void;
  onSendBack: () => void;
  onEdit: () => void;
  onSwitch: (r: Role) => void;
}) {
  const next = owner(r);

  if (role === "ratna" && r.status === "manager") {
    if (backOpen) {
      return (
        <div className={styles.panel}>
          <label className={styles.field} data-error={backErr ? "true" : undefined}>
            <span className={styles.label}>What should {PEOPLE[r.by].first} change?</span>
            <textarea rows={2} value={backNote} onChange={(e) => onNote(e.target.value)} placeholder="For example: please compare with one more vendor" autoFocus />
            {backErr && <span className={styles.error}>{backErr}</span>}
          </label>
          <div className={styles.actions}>
            <button type="button" className={styles.ghost} onClick={onCancelBack}>
              Cancel
            </button>
            <button type="button" className={styles.primary} onClick={onSendBack} disabled={busy === "back"}>
              {busy === "back" ? <Spinner size={14} /> : <Icon name="back" size={16} />} Send back to {PEOPLE[r.by].first}
            </button>
          </div>
        </div>
      );
    }
    return (
      <div className={styles.actions}>
        <button type="button" className={styles.ghost} onClick={onOpenBack}>
          Send back
        </button>
        <button type="button" className={styles.primary} onClick={onApprove} disabled={busy === "approve"}>
          {busy === "approve" ? (
            <>
              <Spinner size={14} /> Approving
            </>
          ) : (
            <>
              <Check size={16} /> Approve
            </>
          )}
        </button>
      </div>
    );
  }

  if (role === "hendra" && r.status === "finance") {
    return (
      <div className={styles.actions}>
        <button type="button" className={styles.primary} onClick={onPay} disabled={busy === "pay"}>
          {busy === "pay" ? (
            <>
              <Spinner size={14} /> Recording payment
            </>
          ) : (
            <>
              <Check size={16} /> Approve and mark as paid
            </>
          )}
        </button>
      </div>
    );
  }

  if (r.status === "back" && r.by === role) {
    const last = [...r.history].reverse().find((e) => e.what === "Sent back");
    return (
      <div className={styles.panel} data-tone="back">
        <p>
          <b>Ratna sent this back:</b> {last?.note}
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={onEdit}>
            Edit and resubmit
          </button>
        </div>
      </div>
    );
  }

  if (next && next !== "agus" && next !== role) {
    return (
      <div className={styles.panel}>
        <p>
          Waiting for {PEOPLE[next].name}, {PEOPLE[next].title.toLowerCase()}.
        </p>
        <div className={styles.actions}>
          <button type="button" className={styles.ghost} onClick={() => onSwitch(next)}>
            View as {PEOPLE[next].first}
          </button>
        </div>
      </div>
    );
  }

  if (r.status === "paid") {
    return (
      <div className={styles.panel} data-tone="good">
        <p>Paid and closed. The whole trail stays here for audits.</p>
      </div>
    );
  }
  return null;
}

function Step({ done, n, text }: { done: boolean; n: number; text: string }) {
  return (
    <li className={styles.step} data-done={done || undefined}>
      <span className={styles.stepMark} aria-hidden="true">
        {done ? <Check size={14} /> : n}
      </span>
      <span>
        {text}
        {done && <span className="visually-hidden"> (done)</span>}
      </span>
    </li>
  );
}
