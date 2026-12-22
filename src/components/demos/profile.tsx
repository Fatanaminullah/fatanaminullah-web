"use client";

import Image from "next/image";
import { Archivo } from "next/font/google";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Browser, rupiah } from "./frames";
import { Spinner, useLater } from "./kit";
import styles from "./profile.module.css";

/* Teras Lembah, a made-up hillside retreat. A finished brand website in a
   frame: an opening, scroll-driven chapters, page transitions and a booking
   request. Photos: docs/ASSETS.md. */

// Not preloaded: the showcase sits below the fold, so its font must not
// compete with the page's own fonts for the first paint.
const brand = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", preload: false });

type Page = "home" | "stay" | "room" | "book";
type Go = (p: Page, room?: string) => void;

type Room = { id: string; name: string; photo: string; size: string; bed: string; view: string; price: number; text: string };

const ROOMS: Room[] = [
  {
    id: "terrace",
    name: "Terrace room",
    photo: "lembah-room",
    size: "32 m²",
    bed: "King bed",
    view: "Tea rows",
    price: 1850000,
    text: "Linen, teak and a wide window onto the tea rows. The terrace catches the first sun and the last of the mist.",
  },
  {
    id: "suite",
    name: "Valley suite",
    photo: "lembah-bath",
    size: "54 m²",
    bed: "King bed",
    view: "The valley",
    price: 3200000,
    text: "A stone bath at the window, filled for you at dusk. You see the whole valley from the bed.",
  },
  {
    id: "pavilion",
    name: "Pool pavilion",
    photo: "lembah-pavilion",
    size: "80 m²",
    bed: "King bed and a daybed",
    view: "Pool and garden",
    price: 4600000,
    text: "A pavilion of its own at the end of the garden path, with steps down to the pool.",
  },
];

const CHAPTERS = [
  { time: "06.00", title: "Breakfast from the garden", text: "Eggs from the village, fruit from the slope, coffee grown two hills over.", photo: "lembah-breakfast" },
  { time: "14.00", title: "The pool faces the slope", text: "Warm water, cool air, and nothing to look at but green.", photo: "lembah-pool" },
  { time: "19.00", title: "A stone bath after dark", text: "We fill it before you come back from dinner.", photo: "lembah-bath" },
];

const STATEMENT =
  "Twelve rooms on an old tea estate, 1,400 metres up. No traffic and no televisions. Only the valley, and whatever the weather brings.";

const DATES = ["Fri 9 to Sun 11 Jan", "Fri 16 to Sun 18 Jan", "Fri 23 to Sun 25 Jan"];

const isReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Pic({ name, sizes, className, alt = "", style }: { name: string; sizes: string; className?: string; alt?: string; style?: CSSProperties }) {
  return (
    <span className={`${styles.pic} ${className ?? ""}`} style={style}>
      <Image src={`/demos/${name}.jpg`} alt={alt} fill sizes={sizes} draggable={false} />
    </span>
  );
}

export default function ProfileDemo() {
  const [page, setPage] = useState<Page>("home");
  const [roomId, setRoomId] = useState("terrace");
  const [wipe, setWipe] = useState<"in" | "out" | null>(null);
  const [intro, setIntro] = useState<"wait" | "play" | "done">("wait");
  const [run, setRun] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const later = useLater();

  const playIntro = useCallback(() => {
    setRun((r) => r + 1);
    setIntro("play");
    later(() => setIntro("done"), isReduced() ? 300 : 2600);
  }, [later]);

  // The opening plays the first time the site is on screen.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        playIntro();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [playIntro]);

  // Scroll effects inside the site. Values go straight to CSS variables and
  // data attributes, so scrolling never re-renders React.
  useEffect(() => {
    const sc = scroller.current;
    if (!sc) return;
    const still = isReduced();
    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.setAttribute("data-in", "")),
      { root: sc, threshold: 0.15 },
    );
    sc.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    let frame = 0;
    const update = () => {
      frame = 0;
      const box = sc.getBoundingClientRect();
      sc.toggleAttribute("data-solid", sc.scrollTop > 40);
      sc.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (box.bottom - r.top) / (box.height + r.height)));
        el.style.setProperty("--p", still ? "1" : p.toFixed(4));
      });
      sc.querySelectorAll<HTMLElement>("[data-pin]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (box.top - r.top) / Math.max(1, r.height - box.height)));
        el.style.setProperty("--p", p.toFixed(4));
        el.setAttribute("data-chapter", String(Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length))));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    sc.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      reveal.disconnect();
      cancelAnimationFrame(frame);
      sc.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [page, roomId]);

  const go: Go = (next, room) => {
    const swap = () => {
      if (room) setRoomId(room);
      setPage(next);
      scroller.current?.scrollTo({ top: 0 });
    };
    if (isReduced()) {
      swap();
      return;
    }
    setWipe("in");
    later(() => {
      swap();
      setWipe("out");
    }, 520);
    later(() => setWipe(null), 1100);
  };

  const room = ROOMS.find((r) => r.id === roomId) ?? ROOMS[0];
  const path = page === "home" ? "" : page === "room" ? `/stay/${room.id}` : `/${page}`;

  return (
    <div className={`${styles.demo} ${brand.className}`}>
      <Browser url={`teraslembah.example${path}`} tab="Teras Lembah, a hillside retreat in West Java" label="Brand website demo, Teras Lembah">
        <div className={styles.frame}>
          <div ref={scroller} className={styles.site} data-intro={intro} data-page={page} data-lenis-prevent="">
            <header className={styles.nav}>
              <button type="button" className={styles.mark} onClick={() => go("home")} aria-label="Teras Lembah, home">
                <Logo />
                <span>Teras Lembah</span>
              </button>
              <nav className={styles.links} aria-label="Site">
                <button type="button" aria-current={page === "stay" || page === "room" ? "page" : undefined} onClick={() => go("stay")}>
                  Stay
                </button>
                <button type="button" className={styles.navBook} aria-current={page === "book" ? "page" : undefined} onClick={() => go("book")}>
                  Book
                </button>
              </nav>
            </header>

            <div className={styles.page} key={page + roomId}>
              {page === "home" && <Home run={run} go={go} />}
              {page === "stay" && <Stay go={go} />}
              {page === "room" && <RoomPage room={room} go={go} />}
              {page === "book" && <Book initial={room.id} go={go} />}
              <Footer go={go} />
            </div>

            {intro !== "done" && page === "home" && (
              <div className={styles.loader} key={`l${run}`} aria-hidden="true">
                <span className={styles.loaderWord}>
                  {"Teras Lembah".split("").map((ch, i) => (
                    <span key={i} style={{ "--i": i } as CSSProperties}>
                      {ch === " " ? "\u00a0" : ch}
                    </span>
                  ))}
                </span>
              </div>
            )}
          </div>
          <div className={styles.wipe} data-state={wipe ?? undefined} aria-hidden="true">
            <Logo />
          </div>
          {intro === "done" && page === "home" && (
            <button
              type="button"
              className={styles.replay}
              onClick={() => {
                scroller.current?.scrollTo({ top: 0 });
                playIntro();
              }}
            >
              Replay opening
            </button>
          )}
        </div>
      </Browser>
    </div>
  );
}

function Logo() {
  return (
    <svg className={styles.logo} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M2 24c5-6 9-9 14-9s9 3 14 9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M7 18c3-4 6-6 9-6s6 2 9 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
      <circle cx="16" cy="7" r="2.6" fill="currentColor" />
    </svg>
  );
}

function Home({ run, go }: { run: number; go: Go }) {
  const follow = useRef<HTMLSpanElement>(null);
  const words = STATEMENT.split(" ");
  return (
    <>
      <section className={styles.hero} key={`h${run}`}>
        <span className={styles.heroPic}>
          <Pic name="lembah-hero" sizes="(max-width: 720px) 1px, 1100px" className={styles.heroWide} />
          <Pic name="lembah-valley" sizes="(max-width: 720px) 100vw, 1px" className={styles.heroTall} />
        </span>
        <div className={styles.heroText}>
          <h3 className={styles.heroTitle}>
            <span>Wake up</span> <span>above the clouds.</span>
          </h3>
          <p className={styles.heroSub}>A hillside retreat in Ciwidey, West Java. Two and a half hours from Jakarta.</p>
          <button type="button" className={styles.cta} onClick={() => go("book")}>
            Book a stay
          </button>
        </div>
      </section>

      <section className={styles.statement} data-scrub="" style={{ "--n": words.length } as CSSProperties}>
        <p>
          {words.map((w, i) => (
            <span key={i} style={{ "--i": i } as CSSProperties}>
              {w}{" "}
            </span>
          ))}
        </p>
      </section>

      <section className={styles.day} data-pin="" data-chapter="0">
        <div className={styles.dayStick}>
          <div className={styles.dayPics}>
            {CHAPTERS.map((c, i) => (
              <Pic key={c.photo} name={c.photo} sizes="(max-width: 720px) 100vw, 700px" className={styles.dayPic} style={{ "--k": i } as CSSProperties} />
            ))}
          </div>
          <div className={styles.dayText}>
            <p className={styles.dayHead}>A day at Lembah</p>
            <ol>
              {CHAPTERS.map((c, i) => (
                <li key={c.time} style={{ "--k": i } as CSSProperties}>
                  <span className={styles.dayTime}>{c.time}</span>
                  <span className={styles.dayTitle}>{c.title}</span>
                  <span className={styles.dayBody}>{c.text}</span>
                </li>
              ))}
            </ol>
            <span className={styles.dayBar} aria-hidden="true" />
          </div>
        </div>
      </section>

      <section className={styles.rooms}>
        <div className={styles.roomsHead} data-reveal="">
          <h4>Three ways to stay</h4>
          <button type="button" className={styles.textLink} onClick={() => go("stay")}>
            See all rooms
          </button>
        </div>
        <div
          className={styles.roomRowWrap}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            follow.current?.style.setProperty("--x", `${e.clientX - r.left}px`);
            follow.current?.style.setProperty("--y", `${e.clientY - r.top}px`);
          }}
        >
          <ul className={styles.roomRow}>
            {ROOMS.map((r, i) => (
              <li key={r.id} data-reveal="" style={{ "--k": i } as CSSProperties}>
                <button type="button" className={styles.roomCard} onClick={() => go("room", r.id)}>
                  <Pic name={r.photo} sizes="(max-width: 720px) 78vw, 320px" className={styles.roomPic} />
                  <span className={styles.roomName}>{r.name}</span>
                  <span className={styles.roomMeta}>
                    {r.size} · from {rupiah(r.price)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <span ref={follow} className={styles.follow} aria-hidden="true">
            View
          </span>
        </div>
      </section>

      <section className={styles.grown}>
        <Pic name="lembah-leaf" sizes="(max-width: 720px) 60vw, 420px" className={styles.grownA} />
        <div className={styles.grownText} data-reveal="">
          <h4>Grown on the hill</h4>
          <p>Tea, coffee, vegetables and the flowers on your pillow. Most of what you eat and see here comes from the estate.</p>
        </div>
        <span className={styles.grownB} data-scrub="">
          <Pic name="lembah-flower" sizes="(max-width: 720px) 45vw, 300px" />
        </span>
      </section>
    </>
  );
}

function Stay({ go }: { go: Go }) {
  return (
    <section className={styles.stay}>
      <h3 className={styles.pageTitle} data-reveal="">
        Stay
      </h3>
      <p className={styles.pageLede} data-reveal="">
        Twelve rooms in three kinds. Every one has a terrace or a window onto the valley.
      </p>
      <ul className={styles.stayList}>
        {ROOMS.map((r) => (
          <li key={r.id} data-reveal="">
            <button type="button" className={styles.stayCard} onClick={() => go("room", r.id)}>
              <Pic name={r.photo} sizes="(max-width: 720px) 100vw, 560px" className={styles.stayPic} />
              <span className={styles.stayInfo}>
                <span className={styles.roomName}>{r.name}</span>
                <span className={styles.roomMeta}>
                  {r.size} · {r.view}
                </span>
                <span className={styles.stayPrice}>From {rupiah(r.price)} a night</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RoomPage({ room, go }: { room: Room; go: Go }) {
  return (
    <section className={styles.roomPage}>
      <div className={styles.roomHero} data-scrub="">
        <Pic name={room.photo} sizes="(max-width: 720px) 100vw, 1100px" alt={room.name} />
      </div>
      <div className={styles.roomBody}>
        <button type="button" className={styles.textLink} onClick={() => go("stay")}>
          All rooms
        </button>
        <h3 className={styles.pageTitle}>{room.name}</h3>
        <p className={styles.pageLede}>{room.text}</p>
        <dl className={styles.facts}>
          <div>
            <dt>Size</dt>
            <dd>{room.size}</dd>
          </div>
          <div>
            <dt>Bed</dt>
            <dd>{room.bed}</dd>
          </div>
          <div>
            <dt>View</dt>
            <dd>{room.view}</dd>
          </div>
        </dl>
        <div className={styles.roomBuy}>
          <span>
            From <b>{rupiah(room.price)}</b> a night, breakfast included
          </span>
          <button type="button" className={styles.cta} onClick={() => go("book", room.id)}>
            Book this room
          </button>
        </div>
      </div>
    </section>
  );
}

function Book({ initial, go }: { initial: string; go: Go }) {
  const [room, setRoom] = useState(initial);
  const [date, setDate] = useState(0);
  const [guests, setGuests] = useState(2);
  const [state, setState] = useState<"form" | "sending" | "sent">("form");
  const later = useLater();
  const pick = ROOMS.find((r) => r.id === room) ?? ROOMS[0];

  if (state === "sent") {
    return (
      <section className={styles.book}>
        <div className={styles.sent}>
          <Logo />
          <h3 className={styles.pageTitle}>We have your request.</h3>
          <p className={styles.pageLede}>
            {pick.name}, {DATES[date]}, {guests} {guests === 1 ? "guest" : "guests"}. We confirm on WhatsApp within the hour.
          </p>
          <button type="button" className={styles.cta} onClick={() => go("home")}>
            Back to the home page
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.book}>
      <h3 className={styles.pageTitle}>Book a stay</h3>
      <form
        className={styles.form}
        onSubmit={(e) => {
          e.preventDefault();
          setState("sending");
          later(() => setState("sent"), 1100);
        }}
      >
        <Field label="Room">
          <div className={styles.chips}>
            {ROOMS.map((r) => (
              <button key={r.id} type="button" aria-pressed={room === r.id} onClick={() => setRoom(r.id)}>
                {r.name}
              </button>
            ))}
          </div>
        </Field>
        <Field label="Dates">
          <div className={styles.chips}>
            {DATES.map((d, i) => (
              <button key={d} type="button" aria-pressed={date === i} onClick={() => setDate(i)}>
                {d}
              </button>
            ))}
          </div>
        </Field>
        <Field label="Guests">
          <div className={styles.stepper}>
            <button type="button" aria-label="Fewer guests" disabled={guests <= 1} onClick={() => setGuests((g) => g - 1)}>
              −
            </button>
            <output aria-live="polite">{guests}</output>
            <button type="button" aria-label="More guests" disabled={guests >= 4} onClick={() => setGuests((g) => g + 1)}>
              +
            </button>
          </div>
        </Field>
        <div className={styles.total}>
          <span>2 nights, {pick.name.toLowerCase()}</span>
          <b>{rupiah(pick.price * 2)}</b>
        </div>
        <button type="submit" className={styles.cta} disabled={state === "sending"}>
          {state === "sending" ? (
            <>
              <Spinner /> Sending
            </>
          ) : (
            "Request to book"
          )}
        </button>
      </form>
    </section>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <p className={styles.fieldLabel}>{label}</p>
      {children}
    </div>
  );
}

function Footer({ go }: { go: Go }) {
  return (
    <footer className={styles.footer}>
      <p className={styles.footBig}>Come up for the weekend.</p>
      <button type="button" className={styles.ctaLight} onClick={() => go("book")}>
        Book a stay
      </button>
      <p className={styles.footSmall}>Teras Lembah · Ciwidey, West Java · A made-up brand for this demo</p>
    </footer>
  );
}
