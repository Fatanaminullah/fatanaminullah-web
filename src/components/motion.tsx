"use client";

import { useEffect } from "react";

/**
 * All scroll behaviour for the page. GSAP, ScrollTrigger and Lenis are
 * imported lazily after hydration so they never sit on the critical path
 * for LCP. Every effect starts from the visible, static layout: if this
 * file never runs, the page is complete and readable.
 *
 * Motion thesis: the portrait's backdrop grows into the room the work
 * lives in. Everything else supports that one move.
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
        /* Header: border after the first scroll, night tone over dark
           surfaces, tucks away while reading down, returns on scroll up. */
        if (header) {
          const nights = gsap.utils.toArray<HTMLElement>(
            "[data-work-stage], #contact, [data-hero-arch]",
          );
          const setTone = () => {
            const y = header.offsetHeight / 2;
            const over = nights.some((el) => {
              const r = el.getBoundingClientRect();
              return r.top <= y && r.bottom >= y && r.left <= 0 && r.right >= window.innerWidth;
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

        /* Project index: one bar slides to the project in view. */
        const bar = document.querySelector<HTMLElement>("[data-index-bar]");
        gsap.utils.toArray<HTMLElement>("[data-project]").forEach((el) => {
          const link = document.querySelector<HTMLElement>(
            `[data-index-link="${el.dataset.project}"]`,
          );
          if (!link) return;
          ScrollTrigger.create({
            trigger: el,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => {
              link.dataset.active = String(self.isActive);
              if (self.isActive && bar) {
                gsap.to(bar, {
                  y: link.offsetTop,
                  height: link.offsetHeight,
                  duration: reduce ? 0 : 0.7,
                  ease: "expo.out",
                  overwrite: true,
                });
              }
            },
          });
        });

        const mm = gsap.matchMedia();

        mm.add(
          {
            desktop: "(min-width: 901px)",
            mobile: "(max-width: 900px)",
            motion: "(prefers-reduced-motion: no-preference)",
          },
          (c) => {
            const { desktop, mobile, motion } = c.conditions as Record<string, boolean>;
            if (!motion) return;

            const hero = document.querySelector<HTMLElement>("[data-hero]");
            const arch = document.querySelector<HTMLElement>("[data-hero-arch]");
            const chars = gsap.utils.toArray<HTMLElement>("[data-hero-name] .char");

            if (desktop && hero && arch) {
              /* Hero is pinned while its backdrop grows to fill the screen
                 in the work section's colour; the name lifts away letter by
                 letter. When the pin releases, the work is already there. */
              // Layout sizes, not getBoundingClientRect: the rect includes
              // the arch's current transform.
              const coverScale = () => {
                const w = arch.offsetWidth;
                const h = arch.offsetHeight;
                const portrait = arch.offsetParent as HTMLElement | null;
                const pr = portrait?.getBoundingClientRect();
                const cx = pr ? pr.left + pr.width / 2 : window.innerWidth / 2;
                const needX = (2 * Math.max(cx, window.innerWidth - cx)) / w;
                const needY = hero.offsetHeight / h;
                return Math.max(needX, needY) * 1.6;
              };

              const tl = gsap.timeline({
                defaults: { ease: "none" },
                scrollTrigger: {
                  trigger: hero,
                  start: "top top",
                  end: "+=110%",
                  pin: true,
                  scrub: 0.8,
                  invalidateOnRefresh: true,
                },
              });

              // fromTo with explicit rest values: these elements also run a CSS
              // load animation, and GSAP must not adopt its in-flight values.
              tl.fromTo(
                chars,
                { yPercent: 0, y: 0, rotate: 0 },
                { yPercent: -115, rotate: -4, stagger: { each: 0.025, from: "end" }, duration: 0.45 },
                0,
              )
                .to("[data-hero-intro]", { y: -90, autoAlpha: 0, duration: 0.4 }, 0.05)
                .fromTo(
                  "[data-hero-img]",
                  { scale: 1, yPercent: 0, y: 0 },
                  { scale: 0.86, yPercent: 6, transformOrigin: "50% 100%", duration: 0.5 },
                  0.15,
                )
                .fromTo(arch, { scale: 1, y: 0 }, { scale: coverScale, duration: 0.85, ease: "power2.in" }, 0.1)
                .to("[data-hero-img]", { autoAlpha: 0, duration: 0.25 }, 0.6);
            }

            if (mobile && hero) {
              /* Phones: no pin. The name lifts away and the portrait sinks
                 slightly as the page moves on. */
              gsap
                .timeline({
                  defaults: { ease: "none" },
                  scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
                })
                .fromTo(chars, { yPercent: 0, y: 0, rotate: 0 }, { yPercent: -60, stagger: { each: 0.015, from: "end" } }, 0)
                .to("[data-hero-portrait]", { yPercent: 12 }, 0);

              /* The work section opens from an inset card to full bleed. */
              const stage = document.querySelector<HTMLElement>("[data-work-stage]");
              if (stage) {
                gsap.fromTo(
                  stage,
                  { clipPath: "inset(0px 16px 0px 16px round 24px)" },
                  {
                    clipPath: "inset(0px 0px 0px 0px round 0px)",
                    ease: "none",
                    scrollTrigger: { trigger: stage, start: "top bottom", end: "top 25%", scrub: 0.5 },
                  },
                );
              }
            }

            /* Headings rise word by word the first time they arrive. */
            gsap.utils.toArray<HTMLElement>("[data-split]").forEach((h) => {
              gsap.from(h.querySelectorAll(".word > span"), {
                yPercent: 110,
                rotate: 3,
                duration: 1,
                ease: "expo.out",
                stagger: 0.07,
                scrollTrigger: { trigger: h, start: "top 85%", once: true },
              });
            });

            /* Each project draws its rule and its name rises out of a mask
               as it arrives. Body text is never hidden. */
            gsap.utils.toArray<HTMLElement>("[data-project]").forEach((el) => {
              gsap
                .timeline({
                  defaults: { ease: "none" },
                  scrollTrigger: { trigger: el, start: "top 92%", end: "top 50%", scrub: 0.5 },
                })
                .fromTo(el.querySelector("[data-rule]"), { scaleX: 0 }, { scaleX: 1 }, 0)
                .fromTo(
                  el.querySelector("[data-project-name]"),
                  { clipPath: "inset(0% 0% 100% 0%)", yPercent: 40 },
                  { clipPath: "inset(0% 0% -20% 0%)", yPercent: 0 },
                  0,
                );
            });
          },
        );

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

      // Fonts with display: optional can change metrics after first paint.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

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
