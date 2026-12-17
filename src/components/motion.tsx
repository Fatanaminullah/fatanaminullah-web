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
        const chapters = gsap.utils.toArray<HTMLElement>("[data-chapter]");
        const colors = chapters.map((el) => {
          const cs = getComputedStyle(el);
          return {
            bg: cs.getPropertyValue("--bg").trim(),
            ink: cs.getPropertyValue("--ink").trim(),
            soft: cs.getPropertyValue("--soft").trim(),
          };
        });
        const paint = (p: number) => {
          if (!wrap) return;
          const i = Math.min(Math.floor(p), colors.length - 2);
          const t = gsap.utils.clamp(0, 1, p - i);
          const a = colors[Math.max(i, 0)];
          const b = colors[Math.min(i + 1, colors.length - 1)];
          wrap.style.setProperty("--chapters-bg", gsap.utils.interpolate(a.bg, b.bg, t));
          wrap.style.setProperty("--chapters-ink", t < 0.5 ? a.ink : b.ink);
          wrap.style.setProperty("--chapters-soft", t < 0.5 ? a.soft : b.soft);
        };

        if (wrap && chapters.length > 1) {
          mm.add(
            "(min-width: 1025px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
            () => {
              const n = chapters.length;
              const parts = chapters.map((ch) => ({
                text: ch.querySelector<HTMLElement>("[data-chapter-text]"),
                card: ch.querySelector<HTMLElement>("[data-card]"),
                tint: ch.querySelector<HTMLElement>("[data-tint]"),
              }));
              const rail = gsap.utils.toArray<HTMLButtonElement>("[data-goto]");
              wrap.dataset.reel = "true";
              wrap.dataset.tween = "true";

              const render = (p: number) => {
                const spacing = window.innerHeight * 0.74;
                parts.forEach(({ text, card, tint }, i) => {
                  const d = i - p;
                  const ad = Math.abs(d);
                  if (text) {
                    const o = gsap.utils.clamp(0, 1, 1 - ad * 2.6);
                    text.style.opacity = String(o);
                    text.style.visibility = o < 0.02 ? "hidden" : "visible";
                    text.style.transform = `translate3d(0, ${d * 90}px, 0)`;
                  }
                  if (card) {
                    const s = 1 - Math.min(ad, 1) * 0.14;
                    card.style.visibility = ad > 1.8 ? "hidden" : "visible";
                    card.style.transform =
                      `translate3d(0, ${d * spacing}px, 0) rotateX(10deg) rotateY(-18deg) rotateZ(-4deg) scale(${s})`;
                  }
                  if (tint) tint.style.opacity = String(Math.min(ad, 1) * 0.7);
                });
                const active = Math.round(p);
                rail.forEach((b, i) => b.setAttribute("aria-current", String(i === active)));
                paint(p);
              };

              const st = ScrollTrigger.create({
                trigger: wrap,
                start: "top top",
                end: () => `+=${(n - 1) * window.innerHeight}`,
                pin: true,
                refreshPriority: 1,
                invalidateOnRefresh: true,
                snap: { snapTo: 1 / (n - 1), duration: { min: 0.3, max: 0.8 }, delay: 0.1, ease: "power2.inOut" },
                onUpdate: (self) => render(self.progress * (n - 1)),
                onRefresh: (self) => render(self.progress * (n - 1)),
              });
              render(0);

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
                parts.forEach(({ text, card, tint }) => {
                  text?.removeAttribute("style");
                  card?.removeAttribute("style");
                  tint?.removeAttribute("style");
                });
                delete wrap.dataset.reel;
                delete wrap.dataset.tween;
                wrap.style.removeProperty("--chapters-bg");
                wrap.style.removeProperty("--chapters-ink");
                wrap.style.removeProperty("--chapters-soft");
              };
            },
          );

          /* Stacked chapters with motion (phones, tablets): the colour still
             eases from one product to the next. */
          mm.add("(max-width: 1024px) and (prefers-reduced-motion: no-preference), (max-height: 619px) and (prefers-reduced-motion: no-preference)", () => {
            wrap.dataset.tween = "true";
            paint(0);
            chapters.forEach((ch, i) => {
              ScrollTrigger.create({
                trigger: ch,
                start: "top 55%",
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
              .fromTo("[data-hero-media]", { yPercent: 0, scale: 1.08 }, { yPercent: 10, scale: 1.08 }, 0)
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
