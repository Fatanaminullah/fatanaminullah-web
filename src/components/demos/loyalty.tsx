"use client";

import { useState } from "react";
import { FakeQr, Phone, pts, rupiah } from "./frames";
import { Check, Icon, Screen, Sheet, Spinner, Toast, mmss, useCountUp, useCountdown, useLater, useToast } from "./kit";
import { Photo } from "./photo";
import styles from "./loyalty.module.css";

const ART_PHOTO: Record<string, string> = {
  cup: "rindang-upsize",
  pastry: "rindang-croissant",
  iced: "rindang-iced",
  beans: "rindang-beans",
};

function RewardArt({ art }: { art: string }) {
  return (
    <span className={styles.art} aria-hidden="true">
      <Photo name={ART_PHOTO[art]} sizes="(max-width: 720px) 45vw, 200px" />
    </span>
  );
}

// Rindang Coffee is made up, and so are its members, outlets and receipts.
// Rule for the demo: 1 point for every Rp1.000 on the receipt.

type Entry = { id: number; label: string; place?: string; amount: number; day: string; time: string };
type Stage = "welcome" | "phone" | "otp" | "pin" | "pin2" | "app";
type Tab = "home" | "rewards" | "vouchers" | "history";
type View = Tab | "scan" | "send" | "voucher";

type Reward = { id: string; name: string; cost: number; note: string; art: string };
type Voucher = { id: string; reward: Reward; code: string; used?: string };

const TIERS = [
  { name: "Bronze", min: 0 },
  { name: "Silver", min: 300 },
  { name: "Gold", min: 1000 },
];

const REWARDS: Reward[] = [
  { id: "upsize", name: "Free size upgrade", cost: 120, note: "Any drink, regular to large.", art: "cup" },
  { id: "croissant", name: "Butter croissant", cost: 180, note: "Baked every morning in Kemang.", art: "pastry" },
  { id: "kopsu", name: "Es kopi susu aren", cost: 250, note: "Our house iced coffee with palm sugar.", art: "iced" },
  { id: "beans", name: "House blend 250 g", cost: 1500, note: "Gayo and Toraja beans, roasted weekly.", art: "beans" },
];

const RECEIPTS = [
  { no: "RC-KMG-0912-0418", place: "Rindang Kemang", total: 86000 },
  { no: "RC-SNP-0912-0233", place: "Rindang Senopati", total: 142000 },
  { no: "RC-KMG-0912-0425", place: "Rindang Kemang", total: 58000 },
  { no: "RC-BTR-0912-0107", place: "Rindang Bintaro", total: 215000 },
];

const CONTACTS = [
  { name: "Rina Kusuma", phone: "0812-****-5521", initials: "RK" },
  { name: "Bagas Saputra", phone: "0857-****-1093", initials: "BS" },
  { name: "Ayu Lestari", phone: "0813-****-7740", initials: "AL" },
];

const OTP = "482913";
const EXISTING = { name: "Dimas Pratama", balance: 1240, lifetime: 1240 };

function tierOf(lifetime: number) {
  let i = 0;
  TIERS.forEach((t, k) => {
    if (lifetime >= t.min) i = k;
  });
  const next = TIERS[i + 1];
  const progress = next ? (lifetime - TIERS[i].min) / (next.min - TIERS[i].min) : 1;
  return { tier: TIERS[i], next, progress };
}

const clockAt = (n: number) => {
  const m = 9 * 60 + 41 + n * 3;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}.${String(m % 60).padStart(2, "0")}`;
};

export default function LoyaltyDemo() {
  const later = useLater();
  const { toast, show } = useToast();

  // Sign-up
  const [stage, setStage] = useState<Stage>("welcome");
  const [phone, setPhone] = useState("");
  const [phoneErr, setPhoneErr] = useState("");
  const [sending, setSending] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpErr, setOtpErr] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [pin, setPin] = useState("");
  const [pinFirst, setPinFirst] = useState("");
  const [pinErr, setPinErr] = useState("");
  const resend = useCountdown(30, stage === "otp", stage);

  // Member
  const [name, setName] = useState("Dimas Pratama");
  const [balance, setBalance] = useState(0);
  const [lifetime, setLifetime] = useState(0);
  const [ledger, setLedger] = useState<Entry[]>([]);
  const [tick, setTick] = useState(0);
  const [view, setView] = useState<View>("home");
  const [dir, setDir] = useState<"forward" | "back" | "up">("forward");
  const [done, setDone] = useState({ join: false, earn: false, redeem: false });

  // Earn
  const [scan, setScan] = useState<"aim" | "reading" | "checking">("aim");
  const [receiptIx, setReceiptIx] = useState(0);
  const [paper, setPaper] = useState(RECEIPTS[0]);
  const [earned, setEarned] = useState<{ points: number; receipt: (typeof RECEIPTS)[number] } | null>(null);
  const [dupe, setDupe] = useState<(typeof RECEIPTS)[number] | null>(null);
  const [tierUp, setTierUp] = useState<string | null>(null);

  // Redeem
  const [detail, setDetail] = useState<Reward | null>(null);
  const [redeeming, setRedeeming] = useState(false);
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [openVoucher, setOpenVoucher] = useState<string | null>(null);
  const [usingVoucher, setUsingVoucher] = useState(false);
  const voucherLeft = useCountdown(15 * 60, view === "voucher", openVoucher);

  // Send
  const [to, setTo] = useState<(typeof CONTACTS)[number] | null>(null);
  const [amount, setAmount] = useState(100);
  const [sendPin, setSendPin] = useState("");
  const [sendState, setSendState] = useState<"pick" | "amount" | "pin" | "sending" | "sent">("pick");
  const [attempts, setAttempts] = useState(3);
  const [sendErr, setSendErr] = useState("");

  const shownBalance = useCountUp(balance);
  const { tier, next, progress } = tierOf(lifetime);
  const day = "Sen, 21 Des 2026";

  const log = (label: string, value: number, place?: string) => {
    const n = tick;
    setTick((t) => t + 1);
    setLedger((l) => [{ id: Date.now() + Math.random(), label, place, amount: value, day: "Today", time: clockAt(n) }, ...l]);
  };

  const go = (v: View, d: "forward" | "back" | "up" = "forward") => {
    setDir(d);
    setView(v);
  };

  // --- sign-up flow
  const sendCode = () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 12 || !digits.startsWith("8")) {
      setPhoneErr("Enter a mobile number that starts with 8, for example 812 3456 7890.");
      return;
    }
    setPhoneErr("");
    setSending(true);
    later(() => {
      setSending(false);
      setStage("otp");
      setOtp("");
      setOtpErr("");
    }, 1100);
  };

  const typeOtp = (v: string) => {
    const code = v.replace(/\D/g, "").slice(0, 6);
    setOtp(code);
    setOtpErr("");
    if (code.length === 6) {
      setVerifying(true);
      later(() => {
        setVerifying(false);
        if (code === OTP) setStage("pin");
        else {
          setOtpErr("That code is not right. Check the SMS and try again.");
          setOtp("");
        }
      }, 900);
    }
  };

  const pressPin = (d: string) => {
    if (stage !== "pin" && stage !== "pin2") return;
    setPinErr("");
    const p = (pin + d).slice(0, 6);
    setPin(p);
    if (p.length < 6) return;
    later(() => {
      if (stage === "pin") {
        setPinFirst(p);
        setPin("");
        setStage("pin2");
      } else if (p === pinFirst) {
        setPin("");
        setStage("app");
        setBalance(100);
        setLifetime(100);
        setTick(1);
        setLedger([{ id: 1, label: "Welcome bonus", amount: 100, day: "Today", time: clockAt(0) }]);
        setDone((x) => ({ ...x, join: true }));
        later(() => show("Welcome to Rindang Rewards. 100 points added.", "good"), 450);
      } else {
        setPin("");
        setPinErr("The PINs do not match. Start again.");
        setPinFirst("");
        setStage("pin");
      }
    }, 220);
  };

  const signIn = () => {
    setName(EXISTING.name);
    setBalance(EXISTING.balance);
    setLifetime(EXISTING.lifetime);
    setLedger([
      { id: 3, label: "Receipt", place: "Rindang Senopati", amount: 96, day: "Yesterday", time: "16.22" },
      { id: 2, label: "Es kopi susu aren", amount: -250, day: "18 Des", time: "08.05" },
      { id: 1, label: "Receipt", place: "Rindang Kemang", amount: 128, day: "18 Des", time: "08.03" },
    ]);
    setStage("app");
    setDone((x) => ({ ...x, join: true }));
  };

  // --- earn
  const openScanner = () => {
    setScan("aim");
    setEarned(null);
    setDupe(null);
    setPaper(RECEIPTS[receiptIx % RECEIPTS.length]);
    go("scan", "up");
    later(() => setScan("reading"), 1300);
    later(() => setScan("checking"), 2000);
    later(() => {
      const r = RECEIPTS[receiptIx % RECEIPTS.length];
      const points = Math.floor(r.total / 1000);
      const before = tierOf(lifetime).tier.name;
      const after = tierOf(lifetime + points).tier.name;
      setBalance((b) => b + points);
      setLifetime((v) => v + points);
      log("Receipt", points, r.place);
      setReceiptIx((i) => i + 1);
      setEarned({ points, receipt: r });
      setDone((x) => ({ ...x, earn: true }));
      if (after !== before) later(() => setTierUp(after), 900);
    }, 2900);
  };

  const scanAgain = () => {
    const last = RECEIPTS[(receiptIx - 1 + RECEIPTS.length) % RECEIPTS.length];
    setEarned(null);
    setScan("checking");
    later(() => setDupe(last), 900);
  };

  // --- redeem
  const redeem = (r: Reward) => {
    setRedeeming(true);
    later(() => {
      setRedeeming(false);
      setBalance((b) => b - r.cost);
      log(r.name, -r.cost);
      const v: Voucher = { id: `${r.id}-${Date.now()}`, reward: r, code: `RDG-${r.id.slice(0, 3).toUpperCase()}-${4100 + vouchers.length * 37}` };
      setVouchers((l) => [v, ...l]);
      setDetail(null);
      setOpenVoucher(v.id);
      setDone((x) => ({ ...x, redeem: true }));
      go("voucher");
    }, 1000);
  };

  const scanAtCounter = (id: string) => {
    setUsingVoucher(true);
    later(() => {
      setUsingVoucher(false);
      setVouchers((l) => l.map((v) => (v.id === id ? { ...v, used: `Used at Rindang Kemang, ${clockAt(tick)}` } : v)));
      show("Voucher scanned by the cashier. Enjoy.", "good");
    }, 1200);
  };

  // --- send
  const startSend = () => {
    setTo(null);
    setSendPin("");
    setSendErr("");
    setSendState("pick");
    setAmount(Math.min(100, balance));
    go("send");
  };

  const pressSendPin = (d: string) => {
    if (sendState !== "pin" || attempts === 0) return;
    setSendErr("");
    const p = (sendPin + d).slice(0, 6);
    setSendPin(p);
    if (p.length < 6) return;
    const ok = p === (pinFirst || "123456");
    setSendState("sending");
    later(() => {
      setSendPin("");
      if (ok && to) {
        setBalance((b) => b - amount);
        log(`Sent to ${to.name}`, -amount);
        setSendState("sent");
      } else {
        const left = attempts - 1;
        setAttempts(left);
        setSendState("pin");
        setSendErr(left > 0 ? `Wrong PIN. ${left} ${left === 1 ? "attempt" : "attempts"} left. No points moved.` : "PIN locked for 30 minutes. No points moved.");
      }
    }, 900);
  };

  const opened = vouchers.find((v) => v.id === openVoucher);
  const darkStatus = stage === "welcome" || (stage === "app" && (view === "scan" || view === "home"));

  return (
    <div className={styles.demo}>
      <Phone
        label="Member app demo, Rindang Coffee"
        tone={darkStatus ? "light" : "dark"}
        overlay={
          <>
            <Toast show={!!toast} tone={toast?.tone} place="top">
              {toast?.text}
            </Toast>
            <Sheet open={!!detail} onClose={redeeming ? undefined : () => setDetail(null)} label={detail?.name ?? "Reward"}>
              {detail && (
                <div className={styles.detail}>
                  <RewardArt art={detail.art} />
                  <p className={styles.sheetTitle}>{detail.name}</p>
                  <p className={styles.muted}>{detail.note}</p>
                  <ul className={styles.terms}>
                    <li>Valid at all Rindang outlets for 30 days</li>
                    <li>Show the QR code to the cashier before paying</li>
                  </ul>
                  {balance >= detail.cost ? (
                    <button type="button" className={styles.primary} onClick={() => redeem(detail)} disabled={redeeming}>
                      {redeeming ? (
                        <>
                          <Spinner /> Redeeming
                        </>
                      ) : (
                        `Redeem for ${pts(detail.cost)} points`
                      )}
                    </button>
                  ) : (
                    <>
                      <button type="button" className={styles.primary} disabled>
                        {pts(detail.cost - balance)} more points needed
                      </button>
                      <p className={styles.hint}>Scan a receipt to earn more.</p>
                    </>
                  )}
                </div>
              )}
            </Sheet>
            <Sheet open={!!earned} onClose={() => setEarned(null)} label="Points earned">
              {earned && (
                <div className={styles.result}>
                  <span className={styles.okMark}>
                    <Check size={28} />
                  </span>
                  <p className={styles.big}>+{pts(earned.points)} points</p>
                  <dl className={styles.receipt}>
                    <div>
                      <dt>Outlet</dt>
                      <dd>{earned.receipt.place}</dd>
                    </div>
                    <div>
                      <dt>Receipt</dt>
                      <dd>{earned.receipt.no}</dd>
                    </div>
                    <div>
                      <dt>Total</dt>
                      <dd>{rupiah(earned.receipt.total)}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    className={styles.primary}
                    onClick={() => {
                      setEarned(null);
                      go("home", "back");
                    }}
                  >
                    Done
                  </button>
                  <button type="button" className={styles.textBtn} onClick={scanAgain}>
                    Scan the same receipt again
                  </button>
                </div>
              )}
            </Sheet>
            <Sheet open={!!dupe} onClose={() => setDupe(null)} label="Receipt already used">
              {dupe && (
                <div className={styles.result}>
                  <span className={styles.badMark} aria-hidden="true">
                    !
                  </span>
                  <p className={styles.sheetTitle}>Already claimed</p>
                  <p className={styles.muted}>
                    Receipt {dupe.no} earned its points today at {clockAt(tick - 1)}. Each receipt counts once.
                  </p>
                  <button
                    type="button"
                    className={styles.primary}
                    onClick={() => {
                      setDupe(null);
                      go("home", "back");
                    }}
                  >
                    Back to home
                  </button>
                </div>
              )}
            </Sheet>
            <Sheet open={!!tierUp} onClose={() => setTierUp(null)} label="New tier">
              {tierUp && (
                <div className={styles.result}>
                  <span className={styles.tierMark} data-tier={tierUp} aria-hidden="true">
                    <Icon name="star" size={28} />
                  </span>
                  <p className={styles.sheetTitle}>You are now {tierUp}</p>
                  <p className={styles.muted}>
                    {tierUp === "Silver" ? "Free size upgrade on your birthday week, and early access to new menus." : "Points earn 1.5x on every receipt."}
                  </p>
                  <button type="button" className={styles.primary} onClick={() => setTierUp(null)}>
                    Nice
                  </button>
                </div>
              )}
            </Sheet>
          </>
        }
      >
        {stage !== "app" ? (
          <Screen id={stage} className={styles.onboard} dir="forward">
            {stage === "welcome" && (
              <div className={styles.welcome}>
                <div className={styles.welcomeArt} aria-hidden="true">
                  <Photo name="rindang-welcome" sizes="(max-width: 720px) 100vw, 360px" position="50% 40%" />
                </div>
                <p className={styles.logo}>Rindang Coffee</p>
                <p className={styles.welcomeTitle}>Every cup counts.</p>
                <p className={styles.welcomeText}>Earn points from your receipt at any Rindang outlet and swap them for drinks and beans.</p>
                <button type="button" className={styles.light} onClick={() => setStage("phone")}>
                  Join and get 100 points
                </button>
                <button type="button" className={styles.ghostLight} onClick={signIn}>
                  I already have an account
                </button>
              </div>
            )}

            {stage === "phone" && (
              <div className={styles.form}>
                <button type="button" className={styles.iconBtn} aria-label="Back" onClick={() => setStage("welcome")}>
                  <Icon name="back" />
                </button>
                <p className={styles.formTitle}>Your phone number</p>
                <p className={styles.muted}>We send a 6-digit code by SMS. No password to remember.</p>
                <label className={styles.phoneField} data-error={phoneErr ? true : undefined}>
                  <span className={styles.cc}>+62</span>
                  <input
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="812 3456 7890"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/[^\d ]/g, "").slice(0, 15));
                      setPhoneErr("");
                    }}
                    onKeyDown={(e) => e.key === "Enter" && sendCode()}
                    aria-label="Phone number"
                    aria-invalid={!!phoneErr}
                  />
                </label>
                <p className={styles.error} aria-live="polite">
                  {phoneErr}
                </p>
                <button type="button" className={styles.fillBtn} onClick={() => setPhone("812 3456 7890")}>
                  Use demo number
                </button>
                <button type="button" className={styles.primary} onClick={sendCode} disabled={sending || phone.trim() === ""}>
                  {sending ? (
                    <>
                      <Spinner /> Sending code
                    </>
                  ) : (
                    "Send code"
                  )}
                </button>
              </div>
            )}

            {stage === "otp" && (
              <div className={styles.form}>
                <button type="button" className={styles.iconBtn} aria-label="Back" onClick={() => setStage("phone")}>
                  <Icon name="back" />
                </button>
                <p className={styles.formTitle}>Enter the code</p>
                <p className={styles.muted}>Sent by SMS to +62 {phone}</p>
                <label className={styles.otp}>
                  <input
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    value={otp}
                    onChange={(e) => typeOtp(e.target.value)}
                    aria-label="6-digit code"
                    disabled={verifying}
                    className={styles.otpInput}
                  />
                  {Array.from({ length: 6 }, (_, i) => (
                    <span key={i} className={styles.otpCell} data-active={i === otp.length || undefined} data-error={otpErr ? true : undefined}>
                      {otp[i] ?? ""}
                    </span>
                  ))}
                </label>
                <p className={styles.error} aria-live="polite">
                  {verifying ? (
                    <span className={styles.checking}>
                      <Spinner size={14} /> Checking
                    </span>
                  ) : (
                    otpErr
                  )}
                </p>
                <p className={styles.muted}>{resend > 0 ? `Resend code in ${mmss(resend)}` : "Did not get it? Resend code"}</p>
                <div className={styles.sms} aria-label="Message suggestion">
                  <span className={styles.smsFrom}>From Messages</span>
                  <button type="button" onClick={() => typeOtp(OTP)} disabled={verifying}>
                    {OTP.split("").join(" ")}
                  </button>
                </div>
              </div>
            )}

            {(stage === "pin" || stage === "pin2") && (
              <div className={styles.form}>
                <p className={styles.formTitle}>{stage === "pin" ? "Create a 6-digit PIN" : "Enter the PIN again"}</p>
                <p className={styles.muted}>You use it to send points and to sign in on a new phone.</p>
                <Dots n={pin.length} error={!!pinErr} />
                <p className={styles.error} aria-live="polite">
                  {pinErr}
                </p>
                <Keypad onKey={pressPin} onDelete={() => setPin((p) => p.slice(0, -1))} />
              </div>
            )}
          </Screen>
        ) : (
          <div className={styles.app}>
            <div className={styles.body} data-view={view}>
              {view === "home" && (
                <Screen id="home" dir={dir} className={styles.home}>
                  <div className={styles.homeTop}>
                    <div className={styles.homeHead}>
                      <div>
                        <p className={styles.homeHi}>Good morning,</p>
                        <p className={styles.homeName}>{name.split(" ")[0]}</p>
                      </div>
                      <span className={styles.bell} aria-hidden="true">
                        <Icon name="bell" />
                      </span>
                    </div>
                    <div className={styles.card}>
                      <div className={styles.cardRow}>
                        <span className={styles.cardLabel}>Rindang Rewards</span>
                        <span className={styles.tierChip} data-tier={tier.name}>
                          {tier.name}
                        </span>
                      </div>
                      <p className={styles.balance} aria-live="polite">
                        {pts(shownBalance)}
                        <span> points</span>
                      </p>
                      <div
                        className={styles.bar}
                        role="progressbar"
                        aria-label={next ? `Progress to ${next.name}` : "Top tier reached"}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round(progress * 100)}
                      >
                        <span style={{ transform: `scaleX(${progress})` }} />
                      </div>
                      <p className={styles.cardFoot}>{next ? `${pts(next.min - lifetime)} points to ${next.name}` : "Top tier until Dec 2027"}</p>
                    </div>
                  </div>
                  <div className={styles.homeBody}>
                    <div className={styles.quick}>
                      <button type="button" onClick={openScanner}>
                        <Icon name="scan" />
                        Scan receipt
                      </button>
                      <button type="button" onClick={() => go("rewards")}>
                        <Icon name="gift" />
                        Rewards
                      </button>
                      <button type="button" onClick={startSend} disabled={balance === 0}>
                        <Icon name="send" />
                        Send points
                      </button>
                    </div>
                    <p className={styles.section}>Swap your points</p>
                    <ul className={styles.strip}>
                      {REWARDS.slice(0, 3).map((r) => (
                        <li key={r.id}>
                          <button type="button" onClick={() => setDetail(r)}>
                            <RewardArt art={r.art} />
                            <span className={styles.stripName}>{r.name}</span>
                            <span className={styles.stripCost}>{pts(r.cost)} pts</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <div className={styles.promo}>
                      <p className={styles.promoTitle}>Double points weekend</p>
                      <p>Sat and Sun at Rindang Bintaro, until 28 Des.</p>
                    </div>
                  </div>
                </Screen>
              )}

              {view === "scan" && (
                <Screen id="scan" dir="up" className={styles.scanner}>
                  <button type="button" className={styles.closeCam} aria-label="Close scanner" onClick={() => go("home", "back")}>
                    <Icon name="close" />
                  </button>
                  <div className={styles.viewfinder} data-state={scan}>
                    <div className={styles.paper} aria-hidden="true">
                      <span className={styles.paperHead}>RINDANG COFFEE</span>
                      <span>{paper.place.replace("Rindang ", "")}, Jakarta</span>
                      <span className={styles.paperRule} />
                      <span>Es kopi susu aren  x2</span>
                      <span>Butter croissant  x1</span>
                      <span className={styles.paperRule} />
                      <span className={styles.paperTotal}>TOTAL {rupiah(paper.total)}</span>
                      <FakeQr seed={paper.no} className={styles.paperQr} />
                    </div>
                    <span className={styles.corners} aria-hidden="true" />
                    <span className={styles.scanLine} aria-hidden="true" />
                  </div>
                  <p className={styles.camText} aria-live="polite">
                    {scan === "aim" && "Point the camera at the QR code on your receipt"}
                    {scan === "reading" && "QR code found"}
                    {scan === "checking" && (
                      <span className={styles.checking}>
                        <Spinner size={14} /> Checking receipt
                      </span>
                    )}
                  </p>
                </Screen>
              )}

              {view === "rewards" && (
                <Screen id="rewards" dir={dir} className={styles.page}>
                  <PageHead title="Rewards" sub={`${pts(balance)} points to spend`} />
                  <ul className={styles.grid}>
                    {REWARDS.map((r) => (
                      <li key={r.id}>
                        <button type="button" className={styles.tile} onClick={() => setDetail(r)} data-locked={balance < r.cost || undefined}>
                          <RewardArt art={r.art} />
                          <span className={styles.tileName}>{r.name}</span>
                          <span className={styles.tileCost}>{pts(r.cost)} pts</span>
                          {balance < r.cost && <span className={styles.lock}>{pts(r.cost - balance)} to go</span>}
                        </button>
                      </li>
                    ))}
                  </ul>
                </Screen>
              )}

              {view === "vouchers" && (
                <Screen id="vouchers" dir={dir} className={styles.page}>
                  <PageHead title="My vouchers" />
                  {vouchers.length === 0 ? (
                    <div className={styles.empty}>
                      <span className={styles.emptyArt} aria-hidden="true">
                        <Icon name="ticket" size={30} />
                      </span>
                      <p className={styles.emptyTitle}>No vouchers yet</p>
                      <p className={styles.muted}>Rewards you redeem appear here, ready to show at the counter.</p>
                      <button type="button" className={styles.secondary} onClick={() => go("rewards")}>
                        Browse rewards
                      </button>
                    </div>
                  ) : (
                    <ul className={styles.vList}>
                      {vouchers.map((v) => (
                        <li key={v.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenVoucher(v.id);
                              go("voucher");
                            }}
                            data-used={v.used ? true : undefined}
                          >
                            <RewardArt art={v.reward.art} />
                            <span className={styles.vText}>
                              <strong>{v.reward.name}</strong>
                              <span>{v.used ?? "Valid until 20 Jan 2027"}</span>
                            </span>
                            <span className={styles.vState}>{v.used ? "Used" : "Ready"}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </Screen>
              )}

              {view === "voucher" && opened && (
                <Screen id={`voucher-${opened.id}`} dir="forward" className={styles.page}>
                  <PageHead title={opened.reward.name} onBack={() => go("vouchers", "back")} />
                  <div className={styles.voucher} data-used={opened.used ? true : undefined}>
                    <p className={styles.muted}>{opened.used ? opened.used : "Show this code to the cashier"}</p>
                    <div className={styles.qrWrap}>
                      <FakeQr seed={opened.code} className={styles.qr} />
                      {opened.used && (
                        <span className={styles.usedStamp}>
                          <Check size={22} /> Used
                        </span>
                      )}
                    </div>
                    <p className={styles.code}>{opened.code}</p>
                    {!opened.used && (
                      <>
                        <p className={styles.timer}>Code refreshes in {mmss(voucherLeft)}</p>
                        <button type="button" className={styles.secondary} onClick={() => scanAtCounter(opened.id)} disabled={usingVoucher}>
                          {usingVoucher ? (
                            <>
                              <Spinner size={16} /> Waiting for the cashier
                            </>
                          ) : (
                            "Let the cashier scan it"
                          )}
                        </button>
                      </>
                    )}
                  </div>
                </Screen>
              )}

              {view === "send" && (
                <Screen id={`send-${sendState === "pick" ? "pick" : "flow"}`} dir={dir} className={styles.page}>
                  <PageHead title="Send points" onBack={() => (sendState === "pick" || sendState === "sent" ? go("home", "back") : setSendState("pick"))} />
                  {sendState === "pick" && (
                    <>
                      <p className={styles.muted}>Recent contacts who are members</p>
                      <ul className={styles.contacts}>
                        {CONTACTS.map((c) => (
                          <li key={c.name}>
                            <button
                              type="button"
                              onClick={() => {
                                setTo(c);
                                setSendState("amount");
                              }}
                            >
                              <span className={styles.avatar}>{c.initials}</span>
                              <span className={styles.vText}>
                                <strong>{c.name}</strong>
                                <span>{c.phone}</span>
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {sendState === "amount" && to && (
                    <div className={styles.amountStep}>
                      <p className={styles.muted}>To {to.name}</p>
                      <p className={styles.amountBig}>{pts(amount)}</p>
                      <p className={styles.muted}>of {pts(balance)} points</p>
                      <div className={styles.chips}>
                        {[50, 100, 250, 500].map((a) => (
                          <button key={a} type="button" aria-pressed={amount === a} onClick={() => setAmount(a)} disabled={a > balance}>
                            {a}
                          </button>
                        ))}
                      </div>
                      <button type="button" className={styles.primary} onClick={() => setSendState("pin")} disabled={amount > balance || amount <= 0}>
                        Continue
                      </button>
                    </div>
                  )}
                  {(sendState === "pin" || sendState === "sending") && to && (
                    <div className={styles.pinStep}>
                      <p className={styles.formTitle}>Enter your PIN</p>
                      <p className={styles.muted}>
                        Sending {pts(amount)} points to {to.name}
                        {!pinFirst && " (demo PIN: 123456)"}
                      </p>
                      <Dots n={sendPin.length} error={!!sendErr} />
                      <p className={styles.error} aria-live="polite">
                        {sendState === "sending" ? (
                          <span className={styles.checking}>
                            <Spinner size={14} /> Sending
                          </span>
                        ) : (
                          sendErr
                        )}
                      </p>
                      <Keypad onKey={pressSendPin} onDelete={() => setSendPin((p) => p.slice(0, -1))} disabled={attempts === 0} />
                    </div>
                  )}
                  {sendState === "sent" && to && (
                    <div className={styles.result}>
                      <span className={styles.okMark}>
                        <Check size={28} />
                      </span>
                      <p className={styles.big}>{pts(amount)} points sent</p>
                      <p className={styles.muted}>
                        {to.name} gets a notification now. {day}, {clockAt(tick - 1)}.
                      </p>
                      <button type="button" className={styles.primary} onClick={() => go("home", "back")}>
                        Back to home
                      </button>
                    </div>
                  )}
                </Screen>
              )}

              {view === "history" && (
                <Screen id="history" dir={dir} className={styles.page}>
                  <PageHead title="Points history" />
                  {ledger.length === 0 ? (
                    <div className={styles.empty}>
                      <p className={styles.emptyTitle}>Nothing yet</p>
                      <p className={styles.muted}>Scan your first receipt to start earning.</p>
                    </div>
                  ) : (
                    <History ledger={ledger} />
                  )}
                </Screen>
              )}
            </div>

            {view !== "scan" && (
              <nav className={styles.tabs} aria-label="App sections">
                {(
                  [
                    ["home", "Home", "home"],
                    ["rewards", "Rewards", "gift"],
                    ["vouchers", "Vouchers", "ticket"],
                    ["history", "History", "clock"],
                  ] as const
                ).map(([t, label, icon]) => (
                  <button
                    key={t}
                    type="button"
                    aria-current={view === t || (t === "vouchers" && view === "voucher") || (t === "home" && view === "send")}
                    onClick={() => go(t, "up")}
                  >
                    <Icon name={icon} size={22} />
                    {label}
                    {t === "vouchers" && vouchers.some((v) => !v.used) && <i className={styles.badge} aria-label="Ready vouchers" />}
                  </button>
                ))}
              </nav>
            )}
          </div>
        )}
      </Phone>

      <aside className={styles.side} aria-label="What the back office sees" data-demo-side>
        <p className={styles.sideTitle}>Try the main path</p>
        <ol className={styles.steps}>
          <Step done={done.join} n={1} text="Join with a phone number, the SMS code and a PIN" />
          <Step done={done.earn} n={2} text="Scan a receipt, then try the same receipt twice" />
          <Step done={done.redeem} n={3} text="Redeem a reward and let the cashier scan it" />
        </ol>

        <div className={styles.office}>
          <div className={styles.officeHead}>
            <p className={styles.officeTitle}>Back office</p>
            <span className={styles.live}>
              <i /> Live
            </span>
          </div>
          {stage === "app" ? (
            <>
              <div className={styles.memberRow}>
                <span className={styles.avatarSmall}>{name.split(" ").map((w) => w[0]).join("")}</span>
                <div>
                  <p className={styles.memberName}>{name}</p>
                  <p className={styles.soft}>+62 {phone || "811 2045 7781"} · {tier.name}</p>
                </div>
                <p className={styles.memberPts}>{pts(balance)}</p>
              </div>
              <ul className={styles.log}>
                {ledger.slice(0, 6).map((e) => (
                  <li key={e.id}>
                    <span className={styles.logTime}>
                      {e.day === "Today" ? e.time : e.day}
                    </span>
                    <span className={styles.logLabel}>
                      {e.label}
                      {e.place && <small>{e.place}</small>}
                    </span>
                    <strong data-neg={e.amount < 0 || undefined}>
                      {e.amount > 0 ? "+" : ""}
                      {pts(e.amount)}
                    </strong>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className={styles.waiting}>
              {stage === "welcome" ? "Waiting for a new member to join." : stage === "phone" ? "A visitor is entering their phone number." : "Verifying a new member."}
            </p>
          )}
          <p className={styles.officeNote}>Staff see the same points history the member sees, at the same moment.</p>
        </div>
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

function PageHead({ title, sub, onBack }: { title: string; sub?: string; onBack?: () => void }) {
  return (
    <div className={styles.pageHead}>
      {onBack && (
        <button type="button" className={styles.iconBtn} aria-label="Back" onClick={onBack}>
          <Icon name="back" />
        </button>
      )}
      <div>
        <p className={styles.pageTitle}>{title}</p>
        {sub && <p className={styles.muted}>{sub}</p>}
      </div>
    </div>
  );
}

function History({ ledger }: { ledger: Entry[] }) {
  const days = Array.from(new Set(ledger.map((e) => e.day)));
  return (
    <div className={styles.history}>
      {days.map((d) => (
        <div key={d}>
          <p className={styles.day}>{d}</p>
          <ul>
            {ledger
              .filter((e) => e.day === d)
              .map((e) => (
                <li key={e.id}>
                  <span className={styles.hIcon} data-neg={e.amount < 0 || undefined} aria-hidden="true">
                    <Icon name={e.amount < 0 ? (e.label.startsWith("Sent") ? "send" : "gift") : "scan"} size={18} />
                  </span>
                  <span className={styles.vText}>
                    <strong>{e.label}</strong>
                    <span>
                      {e.place ? `${e.place}, ` : ""}
                      {e.time}
                    </span>
                  </span>
                  <strong className={styles.hAmt} data-neg={e.amount < 0 || undefined}>
                    {e.amount > 0 ? "+" : ""}
                    {pts(e.amount)}
                  </strong>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Dots({ n, error }: { n: number; error: boolean }) {
  return (
    <div className={styles.dots} data-error={error || undefined} aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <i key={i} data-on={i < n || undefined} />
      ))}
    </div>
  );
}

function Keypad({ onKey, onDelete, disabled }: { onKey: (d: string) => void; onDelete: () => void; disabled?: boolean }) {
  return (
    <div className={styles.keys}>
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map((k, i) =>
        k === "" ? (
          <span key={i} />
        ) : (
          <button
            key={i}
            type="button"
            className={styles.key}
            aria-label={k === "del" ? "Delete" : k}
            onClick={() => (k === "del" ? onDelete() : onKey(k))}
            disabled={disabled}
          >
            {k === "del" ? <Icon name="back" size={20} /> : k}
          </button>
        ),
      )}
    </div>
  );
}
