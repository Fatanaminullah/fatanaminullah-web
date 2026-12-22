"use client";

import { useEffect } from "react";

/**
 * All scroll behaviour for the page. GSAP, ScrollTrigger and Lenis are
 * imported lazily after hydration so they never sit on the critical path
 * for LCP. Every effect starts from the visible, static layout: if this
 * file never runs, the page is complete and readable.
 *
 * Motion stays calm: smooth scroll, the portrait drifting in its frame,
 * headings and project rules arriving once, and a curved edge that
 * flattens into the contact band.
 */
export default function Motion() {
  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      // Let the CSS load sequence finish first, otherwise GSAP records the
      // mid-animation transforms as the resting state.
      const heroEl = document.querySelector<HTMLElement>("[data-hero]");
      const loading = heroEl?.getAnimations({ subtree: true }) ?? [];
      await Promise.race([
        Promise.all(loading.map((a) => a.finished.catch(() => undefined))),
        new Promise((r) => setTimeout(r, 2500)),
      ]);
      if (cancelled) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const header = document.querySelector<HTMLElement>("[data-header]");
      const disposers: (() => void)[] = [];

      /* Smooth scrolling for wheel and trackpad. Touch keeps native
         scrolling; reduced motion keeps the browser's own. */
      let lenis: InstanceType<typeof Lenis> | undefined;
      if (!reduce) {
        lenis = new Lenis({
          autoRaf: false,
          lerp: 0.11,
          anchors: { offset: -(header?.offsetHeight ?? 64) },
        });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis?.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        disposers.push(() => {
          gsap.ticker.remove(tick);
          lenis?.destroy();
        });
      }

      const ctx = gsap.context(() => {
        /* Header: border after the first scroll, night tone over the dark
           contact band, tucks away while reading down, returns on scroll up. */
        if (header) {
          const nights = gsap.utils.toArray<HTMLElement>("#contact");
          const setTone = () => {
            const y = header.offsetHeight / 2;
            const over = nights.some((el) => {
              const r = el.getBoundingClientRect();
              return r.top <= y && r.bottom >= y;
            });
            header.dataset.tone = over ? "night" : "day";
          };

          ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: (self) => {
              const y = self.scroll();
              header.dataset.scrolled = String(y > 8);
              header.dataset.hidden = String(
                !reduce && self.direction === 1 && y > window.innerHeight * 0.9,
              );
              setTone();
            },
          });
          setTone();
        }

        const mm = gsap.matchMedia();

        /* Work. Desktop with motion: the chapters become one pinned stage.
           Text switches on the left, the screens run past as a tilted reel
           on the right, the colour eases between products and the scroll
           snaps to each one. Created first, with refreshPriority, so every
           trigger further down the page measures the pin's extra length. */
        const wrap = document.querySelector<HTMLElement>("[data-chapters]");
        const work = document.querySelector<HTMLElement>("#work");
        const chapters = gsap.utils.toArray<HTMLElement>("[data-chapter]");
        const root = getComputedStyle(document.documentElement);
        const page = {
          bg: root.getPropertyValue("--paper").trim(),
          ink: root.getPropertyValue("--ink").trim(),
          soft: root.getPropertyValue("--ink-2").trim(),
        };
        const productColors = chapters.map((el) => {
          const cs = getComputedStyle(el);
          return {
            bg: cs.getPropertyValue("--bg").trim(),
            ink: cs.getPropertyValue("--ink").trim(),
            soft: cs.getPropertyValue("--soft").trim(),
          };
        });
        const lum = (c: string) => {
          const [r, g, b] = gsap.utils.splitColor(c).map((v) => {
            const x = v / 255;
            return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const contrast = (x: string, y: string) => {
          const [hi, lo] = [lum(x), lum(y)].sort((m, n) => n - m);
          return (hi + 0.05) / (lo + 0.05);
        };
        // Step -1 is the page's own cream, so the section eases out of the
        // page into the first product instead of starting on a hard edge.
        // After the last product the page eases into the sand of the
        // Experience band, so no section ever sits on a split background.
        const sand = { ...page, bg: root.getPropertyValue("--paper-2").trim() };
        const colors = [page, ...productColors, sand];
        const paint = (p: number) => {
          const q = gsap.utils.clamp(0, colors.length - 1, p + 1);
          const i = Math.min(Math.floor(q), colors.length - 2);
          const t = q - i;
          const a = colors[i];
          const b = colors[i + 1];
          const bg = gsap.utils.interpolate(a.bg, b.bg, t) as string;
          // Text never blends: it takes whichever side's ink reads better on
          // the background at this exact moment.
          const side = contrast(bg, a.ink) >= contrast(bg, b.ink) ? a : b;
          const html = document.documentElement.style;
          html.setProperty("--page-bg", bg);
          html.setProperty("--page-ink", side.ink);
          // Mid-blend, the page's muted brown gets too faint: use full ink.
          const muted = (side === page || side === sand) && t > 0.02 && t < 0.98;
          const soft = muted ? page.ink : side.soft;
          html.setProperty("--page-soft", soft);
        };
        const clearPaint = () => {
          const html = document.documentElement.style;
          html.removeProperty("--page-bg");
          html.removeProperty("--page-ink");
          html.removeProperty("--page-soft");
        };

        if (wrap && work && chapters.length > 1) {
          /* Cream into the first product while the heading scrolls up. */
          mm.add("(prefers-reduced-motion: no-preference)", () => {
            work.dataset.tween = "true";
            paint(-1);
            ScrollTrigger.create({
              trigger: wrap,
              start: "top 90%",
              end: "top 20%",
              onUpdate: (self) => paint(self.progress - 1),
              onLeaveBack: () => paint(-1),
            });
            /* Last product into the sand of the first band after the work
               (the services section, then Experience). */
            ScrollTrigger.create({
              trigger: "[data-sand]",
              start: "top 85%",
              end: "top 35%",
              onUpdate: (self) => paint(chapters.length - 1 + self.progress),
              onLeave: () => paint(chapters.length),
            });
            return () => {
              delete work.dataset.tween;
              clearPaint();
            };
          });

          mm.add(
            "(min-width: 1025px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
            () => {
              const n = chapters.length;
              const parts = chapters.map((ch) => ({
                text: ch.querySelector<HTMLElement>("[data-chapter-text]"),
                chars: Array.from(ch.querySelectorAll<HTMLElement>("h3 .char")),
                card: ch.querySelector<HTMLElement>("[data-card]"),
                tint: ch.querySelector<HTMLElement>("[data-tint]"),
              }));
              const rail = gsap.utils.toArray<HTMLButtonElement>("[data-goto]");
              const fill = document.querySelector<HTMLElement>("[data-rail-fill]");
              wrap.dataset.reel = "true";
              wrap.dataset.tween = "true";

              /* The screens sit on a large dial whose centre is far to the
                 right: scrolling turns the dial, so the next screen swings
                 up from below along the curve. The project name rolls
                 letter by letter like a departure board. */
              const STEP = 40; // degrees between screens on the dial
              const render = (p: number, withPaint = true) => {
                const radius = window.innerWidth * 0.7;
                parts.forEach(({ text, chars, card, tint }, i) => {
                  const d = i - p;
                  const ad = Math.abs(d);
                  if (text) {
                    const o = gsap.utils.clamp(0, 1, 1 - ad * 2.4);
                    text.style.visibility = ad > 0.75 ? "hidden" : "visible";
                    text.querySelectorAll<HTMLElement>(":scope > :not(h3)").forEach((el) => {
                      el.style.opacity = String(o);
                    });
                  }
                  chars.forEach((c, k) => {
                    // Later letters lag a little, so the name rolls in letter
                    // by letter; at rest (d = 0) every letter sits at 0.
                    const y = gsap.utils.clamp(-115, 115, d * (1 + k * 0.09) * 230);
                    c.style.transform = `translate3d(0, ${y}%, 0)`;
                  });
                  if (card) {
                    card.style.visibility = ad > 1.6 ? "hidden" : "visible";
                    card.style.transformOrigin = `calc(50% + ${radius}px) 50%`;
                    card.style.transform = `rotate(${-d * STEP}deg) scale(${1 - Math.min(ad, 1) * 0.3})`;
                  }
                  if (tint) tint.style.opacity = String(Math.min(ad, 1) * 0.72);
                });
                const active = Math.round(p);
                rail.forEach((b, i) => b.setAttribute("aria-current", String(i === active)));
                if (fill) fill.style.transform = `scaleX(${p / (n - 1)})`;
                if (withPaint) paint(p);
              };

              // isActive can read true mid-refresh, so check the real scroll.
              const inside = (self: ScrollTrigger) => {
                const y = self.scroll();
                return y >= self.start && y <= self.end;
              };
              const st = ScrollTrigger.create({
                trigger: wrap,
                start: "top top",
                end: () => `+=${(n - 1) * window.innerHeight}`,
                pin: true,
                refreshPriority: 1,
                invalidateOnRefresh: true,
                snap: { snapTo: 1 / (n - 1), duration: { min: 0.3, max: 0.8 }, delay: 0.1, ease: "power2.inOut" },
                onUpdate: (self) => render(self.progress * (n - 1), inside(self)),
                onRefresh: (self) => render(self.progress * (n - 1), inside(self)),
              });
              render(0, false);

              const go = (e: Event) => {
                const i = Number((e.currentTarget as HTMLElement).dataset.goto);
                const y = st.start + (i / (n - 1)) * (st.end - st.start);
                if (lenis) lenis.scrollTo(y, { duration: 1.2 });
                else window.scrollTo({ top: y, behavior: "smooth" });
              };
              rail.forEach((b) => b.addEventListener("click", go));

              return () => {
                rail.forEach((b) => {
                  b.removeEventListener("click", go);
                  b.removeAttribute("aria-current");
                });
                parts.forEach(({ text, chars, card, tint }) => {
                  text?.removeAttribute("style");
                  text?.querySelectorAll<HTMLElement>(":scope > *").forEach((el) => el.style.removeProperty("opacity"));
                  chars.forEach((c) => c.style.removeProperty("transform"));
                  card?.removeAttribute("style");
                  tint?.removeAttribute("style");
                });
                fill?.style.removeProperty("transform");
                delete wrap.dataset.reel;
                delete wrap.dataset.tween;
              };
            },
          );

          /* Stacked chapters with motion (phones, tablets): the colour still
             eases from one product to the next. */
          mm.add("(max-width: 1024px) and (prefers-reduced-motion: no-preference), (max-height: 619px) and (prefers-reduced-motion: no-preference)", () => {
            wrap.dataset.tween = "true";
            chapters.forEach((ch, i) => {
              ScrollTrigger.create({
                trigger: ch,
                // The first chapter takes over where the cream-to-colour ease ends.
                start: i === 0 ? "top 20%" : "top 55%",
                end: "bottom 55%",
                onToggle: (self) => {
                  if (!self.isActive) return;
                  const from = { p: Number(wrap.dataset.p ?? 0) };
                  gsap.to(from, {
                    p: i,
                    duration: 0.8,
                    ease: "power2.out",
                    overwrite: true,
                    onUpdate: () => {
                      wrap.dataset.p = String(from.p);
                      paint(from.p);
                    },
                  });
                },
              });
            });
            return () => {
              delete wrap.dataset.tween;
              delete wrap.dataset.p;
            };
          });
        }
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          /* Portrait: the photo drifts inside its frame while the hero
             leaves, and the name lifts a little faster than the page. */
          const hero = document.querySelector<HTMLElement>("[data-hero]");
          if (hero) {
            gsap
              .timeline({
                defaults: { ease: "none" },
                scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
              })
              .fromTo("[data-hero-media]", { yPercent: 0 }, { yPercent: 8 }, 0)
              .fromTo("[data-hero-name]", { yPercent: 0 }, { yPercent: -18 }, 0);
          }

          /* Headings rise word by word the first time they arrive. */
          gsap.utils.toArray<HTMLElement>("[data-split]").forEach((h) => {
            gsap.from(h.querySelectorAll(".word > span"), {
              yPercent: 110,
              duration: 1,
              ease: "expo.out",
              stagger: 0.07,
              scrollTrigger: { trigger: h, start: "top 85%", once: true },
            });
          });

          /* The sand band's curved edge flattens as the contact band arrives. */
          const curve = document.querySelector<HTMLElement>("[data-curve]");
          if (curve) {
            gsap.fromTo(
              curve,
              { scaleY: 1 },
              {
                scaleY: 0,
                ease: "none",
                scrollTrigger: { trigger: "#contact", start: "top bottom", end: "top 30%", scrub: true },
              },
            );
          }
        });

        /* Magnetic calls to action on precise pointers. */
        if (finePointer && !reduce) {
          gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
            const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
            const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
            const strength = el.dataset.email !== undefined ? 0.12 : 0.3;
            const move = (e: PointerEvent) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * strength);
              yTo((e.clientY - (r.top + r.height / 2)) * strength);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            el.addEventListener("pointermove", move);
            el.addEventListener("pointerleave", leave);
            disposers.push(() => {
              el.removeEventListener("pointermove", move);
              el.removeEventListener("pointerleave", leave);
            });
          });
        }
      });

      // Fonts with display: optional can change metrics after first paint,
      // and opening a project row changes the page height.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      let refreshTimer = 0;
      const ro = new ResizeObserver(() => {
        clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      const main = document.querySelector("main");
      if (main) ro.observe(main);
      disposers.push(() => {
        ro.disconnect();
        clearTimeout(refreshTimer);
      });

      cleanup = () => {
        ctx.revert();
        disposers.forEach((d) => d());
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
