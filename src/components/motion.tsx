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

          /* Work chapters: the section's colour eases from one product to
             the next, and each browser frame settles from a slight tilt. */
          const wrap = document.querySelector<HTMLElement>("[data-chapters]");
          const chapters = gsap.utils.toArray<HTMLElement>("[data-chapter]");
          if (wrap && chapters.length) {
            const read = (el: HTMLElement) => {
              const cs = getComputedStyle(el);
              return {
                bg: cs.getPropertyValue("--bg").trim(),
                ink: cs.getPropertyValue("--ink").trim(),
                soft: cs.getPropertyValue("--soft").trim(),
              };
            };
            const colors = chapters.map(read);
            const set = (i: number, duration = 0.8) =>
              gsap.to(wrap, {
                "--chapters-bg": colors[i].bg,
                "--chapters-ink": colors[i].ink,
                "--chapters-soft": colors[i].soft,
                duration,
                ease: "power2.out",
                overwrite: true,
              });
            gsap.set(wrap, {
              "--chapters-bg": colors[0].bg,
              "--chapters-ink": colors[0].ink,
              "--chapters-soft": colors[0].soft,
            });
            wrap.dataset.tween = "true";
            chapters.forEach((ch, i) => {
              ScrollTrigger.create({
                trigger: ch,
                start: "top 55%",
                end: "bottom 55%",
                onEnter: () => set(i),
                onEnterBack: () => set(i),
              });
              const frame = ch.querySelector("[data-chapter-visual] > *");
              if (frame) {
                gsap.fromTo(
                  frame,
                  { rotateX: 14, rotateZ: -2, yPercent: 14, scale: 0.92 },
                  {
                    rotateX: 0,
                    rotateZ: 0,
                    yPercent: 0,
                    scale: 1,
                    ease: "none",
                    scrollTrigger: { trigger: ch, start: "top bottom", end: "top 20%", scrub: true },
                  },
                );
              }
              const name = ch.querySelector("[data-chapter-name]");
              if (name) {
                gsap.from(name, {
                  yPercent: 40,
                  opacity: 0,
                  duration: 1,
                  ease: "expo.out",
                  scrollTrigger: { trigger: ch, start: "top 70%", once: true },
                });
              }
            });
            disposers.push(() => {
              delete wrap.dataset.tween;
            });
          }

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
