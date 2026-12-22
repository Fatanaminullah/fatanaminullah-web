"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ProductPhoto } from "./photo";
import { Browser, FakeBarcode, Phone, Tablet, pts, rupiah } from "./frames";
import { Check, Icon, Spinner, useCountUp, useLater } from "./kit";
import styles from "./shop-loyalty.module.css";

// Mantra Hobby is made up. Demo rules: 1 point per Rp1.000 paid, 1 point is
// worth Rp10 at checkout, points cover up to 30% of an online order.

const EARN_PER = 1000;
const POINT_VALUE = 10;
const MAX_SHARE = 0.3;

const CART: { id: string; name: string; note: string; price: number; photo: string }[] = [
  { id: "strategy", name: "Strategy board game", note: "2 to 4 players, 60 min", price: 850000, photo: "mantra-boardgame" },
  { id: "dice", name: "Dice set", note: "7 pieces, resin", price: 120000, photo: "mantra-dice" },
];

const STORE_ITEMS: { id: string; name: string; price: number; photo: string }[] = [
  { id: "cardgame", name: "Card game", price: 180000, photo: "mantra-deck" },
  { id: "party", name: "Party card game", price: 260000, photo: "mantra-fan" },
  { id: "family", name: "Family board game", price: 340000, photo: "mantra-boardgame" },
  { id: "d6", name: "Wooden dice, 12", price: 45000, photo: "mantra-falling" },
];

type Channel = "Web" | "Store" | "Bonus";
type Entry = { id: number; channel: Channel; label: string; amount: number; time: string };
type Sale = { id: string; items: { name: string; price: number }[]; total: number; points: number; state: "synced" | "queued" | "refunded" };
type Note = { id: number; title: string; body: string };

let seq = 0;
const nextId = () => ++seq;
const clockAt = (n: number) => {
  const m = 10 * 60 + 5 + n * 4;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}.${String(m % 60).padStart(2, "0")}`;
};

export default function ShopLoyaltyDemo() {
  const later = useLater();
  const [balance, setBalance] = useState(6400);
  const [tick, setTick] = useState(0);
  const [ledger, setLedger] = useState<Entry[]>([
    { id: -2, channel: "Store", label: "Sale at Kemang store", amount: 420, time: "Yesterday" },
    { id: -1, channel: "Web", label: "Order W-3301", amount: 310, time: "17 Des" },
  ]);
  const [note, setNote] = useState<Note | null>(null);
  const [done, setDone] = useState({ web: false, store: false, offline: false });

  // Online checkout
  const [want, setWant] = useState(0);
  const [webState, setWebState] = useState<"cart" | "paying" | "paid">("cart");
  const [order, setOrder] = useState(3312);
  const [lastWeb, setLastWeb] = useState<{ order: number; total: number; earn: number; spend: number } | null>(null);

  // POS
  const [online, setOnline] = useState(true);
  const [posStep, setPosStep] = useState<"idle" | "scanning" | "member" | "charging" | "receipt">("idle");
  const [basket, setBasket] = useState<string[]>([]);
  const [method, setMethod] = useState("QRIS");
  const [sales, setSales] = useState<Sale[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [lastSale, setLastSale] = useState<Sale | null>(null);

  const shown = useCountUp(balance);
  const noteTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(noteTimer.current), []);

  // On a phone the three screens are tabs; a dot tells the visitor the
  // member's phone just got something.
  const [pane, setPane] = useState<"web" | "phone" | "pos">("web");
  const [phoneNew, setPhoneNew] = useState(false);

  const notify = (title: string, body: string) => {
    window.clearTimeout(noteTimer.current);
    setPhoneNew(true);
    setNote({ id: nextId(), title, body });
    noteTimer.current = window.setTimeout(() => setNote(null), 3600);
  };

  const log = (entries: Omit<Entry, "id" | "time">[]) => {
    const n = tick;
    setTick((t) => t + 1);
    setLedger((l) => [...entries.map((e) => ({ ...e, id: nextId(), time: clockAt(n) })).reverse(), ...l].slice(0, 8));
  };

  // --- online
  const subtotal = CART.reduce((n, c) => n + c.price, 0);
  const maxUse = Math.min(balance, Math.floor((subtotal * MAX_SHARE) / POINT_VALUE / 100) * 100);
  const spend = Math.min(want, maxUse);
  const discount = spend * POINT_VALUE;
  const total = subtotal - discount;
  const earn = Math.floor(total / EARN_PER);

  const payOnline = () => {
    setWebState("paying");
    later(() => {
      const o = order;
      setBalance((b) => b - spend + earn);
      const entries: Omit<Entry, "id" | "time">[] = [];
      if (spend > 0) entries.push({ channel: "Web", label: `Spent on order W-${o}`, amount: -spend });
      entries.push({ channel: "Web", label: `Order W-${o}`, amount: earn });
      log(entries);
      setLastWeb({ order: o, total, earn, spend });
      setWebState("paid");
      setOrder(o + 1);
      setWant(0);
      setDone((d) => ({ ...d, web: true }));
      notify("Mantra Hobby", `+${pts(earn)} points for order W-${o}${spend ? `, ${pts(spend)} points used` : ""}.`);
    }, 1400);
  };

  // --- POS
  const basketItems = basket.map((id) => STORE_ITEMS.find((s) => s.id === id)!);
  const basketTotal = basketItems.reduce((n, i) => n + i.price, 0);

  const scanMember = () => {
    setPosStep("scanning");
    later(() => setPosStep("member"), 900);
  };

  const settle = (sale: Sale) => {
    setBalance((b) => b + sale.points);
    log([{ channel: "Store", label: `Sale ${sale.id}, Kemang store`, amount: sale.points }]);
    notify("Mantra Hobby", `+${pts(sale.points)} points from your purchase at the Kemang store.`);
    setDone((d) => ({ ...d, store: true }));
  };

  const charge = () => {
    if (!basketItems.length) return;
    setPosStep("charging");
    const sale: Sale = {
      id: `S-${418 + sales.length}`,
      items: basketItems.map((i) => ({ name: i.name, price: i.price })),
      total: basketTotal,
      points: Math.floor(basketTotal / EARN_PER),
      state: online ? "synced" : "queued",
    };
    later(() => {
      setSales((s) => [sale, ...s]);
      setLastSale(sale);
      setPosStep("receipt");
      setBasket([]);
      if (online) later(() => settle(sale), 700);
    }, 1100);
  };

  const setNetwork = (on: boolean) => {
    setOnline(on);
    const queued = sales.filter((s) => s.state === "queued");
    if (on && queued.length) {
      setSyncing(true);
      later(() => {
        setSyncing(false);
        setSales((s) => s.map((x) => (x.state === "queued" ? { ...x, state: "synced" } : x)));
        const pointsSum = queued.reduce((n, q) => n + q.points, 0);
        setBalance((b) => b + pointsSum);
        log(queued.map((q) => ({ channel: "Store" as const, label: `Sale ${q.id}, synced late`, amount: q.points })));
        notify("Mantra Hobby", `+${pts(pointsSum)} points from your purchase at the Kemang store.`);
        setDone((d) => ({ ...d, offline: true, store: true }));
      }, 1600);
    }
  };

  const refund = (sale: Sale) => {
    if (sale.state !== "synced") return;
    setSales((s) => s.map((x) => (x.id === sale.id ? { ...x, state: "refunded" } : x)));
    setBalance((b) => b - sale.points);
    log([{ channel: "Store", label: `Refund ${sale.id}`, amount: -sale.points }]);
    notify("Mantra Hobby", `${pts(sale.points)} points reversed for refund ${sale.id}.`);
  };

  const queued = sales.filter((s) => s.state === "queued").length;

  return (
    <div className={styles.demo} data-pane={pane}>
      <div className={styles.panes} role="tablist" aria-label="Screens">
        {(
          [
            ["web", "Website"],
            ["phone", "Member app"],
            ["pos", "Store POS"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={pane === k}
            onClick={() => {
              setPane(k);
              if (k === "phone") setPhoneNew(false);
            }}
          >
            {l}
            {k === "phone" && phoneNew && pane !== "phone" && <i className={styles.paneDot} aria-label="New notification" />}
          </button>
        ))}
      </div>
      <div className={styles.web}>
        <Browser url="mantrahobby.example/checkout" tab="Checkout, Mantra Hobby" label="Online checkout demo">
          <div className={styles.site}>
            <header className={styles.siteHead}>
              <span className={styles.logo}>Mantra Hobby</span>
              <span className={styles.signed}>
                <Icon name="user" size={16} /> Sari W. · {pts(shown)} pts
              </span>
            </header>
            {webState !== "paid" ? (
              <div className={styles.co} key="co">
                <div className={styles.coLeft}>
                  <p className={styles.h}>Checkout</p>
                  <ul className={styles.items}>
                    {CART.map((c) => (
                      <li key={c.id}>
                        <ProductPhoto name={c.photo} className={styles.thumb} sizes="60px" />
                        <span className={styles.itemText}>
                          {c.name}
                          <small>{c.note}</small>
                        </span>
                        <span className={styles.num}>{rupiah(c.price)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className={styles.slider}>
                    <div className={styles.sliderHead}>
                      <span>Use your points</span>
                      <span className={styles.num}>
                        {pts(spend)} pts = &minus;{rupiah(discount)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={maxUse}
                      step={100}
                      value={spend}
                      onChange={(e) => setWant(Number(e.target.value))}
                      disabled={maxUse === 0 || webState === "paying"}
                      aria-label="Points to use"
                      style={{ "--fill": `${maxUse ? (spend / maxUse) * 100 : 0}%` } as CSSProperties}
                    />
                    <div className={styles.sliderFoot}>
                      <span>0</span>
                      <span>Up to 30% of the order</span>
                      <span>{pts(maxUse)}</span>
                    </div>
                  </div>
                </div>
                <div className={styles.coRight}>
                  <dl className={styles.sum}>
                    <div>
                      <dt>Subtotal</dt>
                      <dd>{rupiah(subtotal)}</dd>
                    </div>
                    <div>
                      <dt>Points discount</dt>
                      <dd>&minus;{rupiah(discount)}</dd>
                    </div>
                    <div>
                      <dt>Shipping, JNE</dt>
                      <dd>Free</dd>
                    </div>
                    <div className={styles.total}>
                      <dt>Total</dt>
                      <dd>{rupiah(total)}</dd>
                    </div>
                  </dl>
                  <p className={styles.earn}>
                    <Icon name="star" size={14} /> You will earn <b>{pts(earn)} points</b> on this order
                  </p>
                  <button type="button" className={styles.pay} onClick={payOnline} disabled={webState === "paying"}>
                    {webState === "paying" ? (
                      <>
                        <Spinner size={16} /> Paying with QRIS
                      </>
                    ) : (
                      `Pay ${rupiah(total)}`
                    )}
                  </button>
                </div>
              </div>
            ) : (
              lastWeb && (
                <div className={styles.paid} key="paid">
                  <span className={styles.ok}>
                    <Check size={26} />
                  </span>
                  <p className={styles.h}>Order W-{lastWeb.order} is paid</p>
                  <p className={styles.muted}>
                    {rupiah(lastWeb.total)} paid. {lastWeb.spend ? `${pts(lastWeb.spend)} points used, ` : ""}
                    {pts(lastWeb.earn)} points earned. The same balance works at the counter.
                  </p>
                  <button type="button" className={styles.ghost} onClick={() => setWebState("cart")}>
                    Buy again
                  </button>
                </div>
              )
            )}
          </div>
        </Browser>
      </div>

      <div className={styles.phoneCol}>
        <Phone
          label="Member app, Mantra Hobby"
          tone="light"
          overlay={
            <div className={styles.noteSlot} aria-live="polite">
              {note && (
                <div key={note.id} className={styles.note}>
                  <span className={styles.appIcon} aria-hidden="true">
                    M
                  </span>
                  <span className={styles.noteText}>
                    <b>{note.title}</b>
                    <span>{note.body}</span>
                  </span>
                  <span className={styles.now}>now</span>
                </div>
              )}
            </div>
          }
        >
          <div className={styles.app}>
            <div className={styles.appTop}>
              <p className={styles.appHi}>Sari Wulandari</p>
              <p className={styles.appTier}>Gold member since 2025</p>
              <p className={styles.appBal}>{pts(shown)}</p>
              <p className={styles.appWorth}>points, worth {rupiah(balance * POINT_VALUE)}</p>
              <div className={styles.barcode}>
                <FakeBarcode seed="MH-0042-7781" className={styles.bars} />
                <span>MH 0042 7781</span>
              </div>
            </div>
            <div className={styles.appBody}>
              <p className={styles.appSection}>Activity</p>
              <ul className={styles.activity}>
                {ledger.map((e) => (
                  <li key={e.id}>
                    <span className={styles.tag} data-ch={e.channel}>
                      {e.channel === "Web" ? "Online" : e.channel === "Store" ? "In store" : "Bonus"}
                    </span>
                    <span className={styles.actText}>
                      {e.label}
                      <small>{e.time}</small>
                    </span>
                    <b data-neg={e.amount < 0 || undefined}>
                      {e.amount > 0 ? "+" : ""}
                      {pts(e.amount)}
                    </b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Phone>
      </div>

      <div className={styles.pos}>
        <Tablet label="Point of sale at the Kemang store">
          <div className={styles.posUi}>
            <header className={styles.posHead}>
              <span className={styles.posBrand}>Mantra POS · Kemang</span>
              <button type="button" className={styles.net} data-on={online || undefined} onClick={() => setNetwork(!online)} aria-pressed={!online}>
                <Icon name={online ? "wifi" : "wifiOff"} size={16} />
                {online ? "Online" : "Offline"}
                {queued > 0 && <b>{queued} waiting</b>}
                {syncing && <Spinner size={13} />}
              </button>
            </header>
            <div className={styles.posBody}>
              <div className={styles.catalog}>
                {STORE_ITEMS.map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => {
                      if (posStep === "receipt") setPosStep(lastSale ? "member" : "idle");
                      setBasket((b) => [...b, it.id]);
                    }}
                    disabled={posStep === "charging" || posStep === "scanning"}
                  >
                    <ProductPhoto name={it.photo} className={styles.posArt} sizes="(max-width: 720px) 45vw, 160px" />
                    <span>{it.name}</span>
                    <small>{rupiah(it.price)}</small>
                  </button>
                ))}
              </div>
              <div className={styles.ticket}>
                {posStep === "idle" && (
                  <button type="button" className={styles.scanBtn} onClick={scanMember}>
                    <Icon name="scan" size={18} /> Scan member barcode
                  </button>
                )}
                {posStep === "scanning" && (
                  <p className={styles.scanning}>
                    <Spinner size={16} /> Looking up member
                  </p>
                )}
                {(posStep === "member" || posStep === "charging" || posStep === "receipt") && (
                  <div className={styles.memberChip}>
                    <span className={styles.initials}>SW</span>
                    <span>
                      <b>Sari Wulandari</b>
                      <small>Gold · {pts(balance)} pts</small>
                    </span>
                  </div>
                )}

                {posStep === "receipt" && lastSale ? (
                  <div className={styles.receipt} key={lastSale.id}>
                    <span className={styles.okSmall}>
                      <Check size={16} />
                    </span>
                    <p>
                      <b>Sale {lastSale.id} complete</b>
                    </p>
                    <p className={styles.muted}>
                      {rupiah(lastSale.total)} by {method}.{" "}
                      {lastSale.state === "queued" ? "Saved on this POS. Points go out when the connection is back." : `Sent to loyalty, +${pts(lastSale.points)} points.`}
                    </p>
                    <button
                      type="button"
                      className={styles.posGhost}
                      onClick={() => {
                        setLastSale(null);
                        setPosStep("idle");
                      }}
                    >
                      Next customer
                    </button>
                  </div>
                ) : (
                  <>
                    <ul className={styles.basket}>
                      {basketItems.length === 0 ? (
                        <li className={styles.basketEmpty}>Tap a product to add it</li>
                      ) : (
                        basketItems.map((b, i) => (
                          <li key={i}>
                            <span>{b.name}</span>
                            <span className={styles.num}>{rupiah(b.price)}</span>
                          </li>
                        ))
                      )}
                    </ul>
                    <div className={styles.methods} role="radiogroup" aria-label="Payment method">
                      {["QRIS", "Debit", "Cash"].map((m) => (
                        <button key={m} type="button" role="radio" aria-checked={method === m} onClick={() => setMethod(m)}>
                          {m}
                        </button>
                      ))}
                    </div>
                    <button type="button" className={styles.charge} onClick={charge} disabled={!basketItems.length || posStep === "charging" || posStep === "scanning"}>
                      {posStep === "charging" ? (
                        <>
                          <Spinner size={16} /> Charging
                        </>
                      ) : (
                        `Charge ${rupiah(basketTotal)}`
                      )}
                    </button>
                    {posStep === "idle" && basketItems.length > 0 && <p className={styles.noMember}>No member scanned: this sale earns no points.</p>}
                  </>
                )}
              </div>
            </div>
            {sales.length > 0 && (
              <ul className={styles.sales}>
                {sales.slice(0, 3).map((s) => (
                  <li key={s.id}>
                    <span>
                      <b>{s.id}</b> {rupiah(s.total)}
                    </span>
                    <span className={styles.saleState} data-state={s.state}>
                      {s.state === "queued" ? "Waiting to sync" : s.state === "refunded" ? "Refunded" : `+${pts(s.points)} pts`}
                    </span>
                    {s.state === "synced" && (
                      <button type="button" onClick={() => refund(s)}>
                        Refund
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Tablet>
      </div>

      <aside className={styles.side} aria-label="How to try it" data-demo-side>
        <p className={styles.sideTitle}>Try the main path</p>
        <ol className={styles.steps}>
          <Step done={done.web} n={1} text="Slide to use points online and pay. Watch the phone." />
          <Step done={done.store} n={2} text="At the POS, scan the member, add products and charge." />
          <Step done={done.offline} n={3} text="Switch the POS offline, make a sale, then go back online. The points still arrive." />
        </ol>
        <p className={styles.sideNote}>
          One points history per member. Online orders, store sales and refunds all write to it, and a catch-up job picks up sales made while the store was offline.
        </p>
      </aside>
    </div>
  );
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
