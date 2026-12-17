"use client";

import { useEffect } from "react";

/**
 * All scroll behaviour for the page. GSAP is imported lazily after
 * hydration so it never sits on the critical path for LCP. Every effect
 * starts from the visible, static layout: if this file never runs, the
 * page is complete and readable.
 */
export default function Motion() {
  useEffect(() => {
    let cancelled = false;
    let revert: (() => void) | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const header = document.querySelector<HTMLElement>("[data-header]");
      const ctx = gsap.context(() => {
        /* Header: border after the first scroll, night tone over dark
           sections, tucks away while reading down, returns on scroll up. */
        if (header) {
          const nights = gsap.utils.toArray<HTMLElement>("[data-work-stage], #contact");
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
              const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              header.dataset.hidden = String(
                !reduce && self.direction === 1 && y > window.innerHeight * 0.9,
              );
              setTone();
            },
          });
          setTone();
        }

        /* Project index: mark the project currently in the middle of the
           viewport so the sticky list doubles as a progress map. */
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
            },
          });
        });

        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          /* Hero exit: the name rises faster than the page, the portrait
             settles back and the intro steps aside. */
          const hero = document.querySelector("[data-hero]");
          if (hero) {
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 },
            });
            tl.to("[data-hero-name]", { yPercent: -28 }, 0)
              .to("[data-hero-intro]", { y: -48 }, 0)
              .to("[data-hero-portrait]", { yPercent: 8, scale: 0.94, transformOrigin: "50% 100%" }, 0);
          }

          /* The work section opens from an inset card to full bleed: the
             page changes room as you arrive at the work. */
          const stage = document.querySelector<HTMLElement>("[data-work-stage]");
          if (stage) {
            const gutter = getComputedStyle(document.documentElement)
              .getPropertyValue("--gutter")
              .trim();
            gsap.fromTo(
              stage,
              { clipPath: `inset(0px ${gutter} 0px ${gutter} round 28px)` },
              {
                clipPath: "inset(0px 0px 0px 0px round 0px)",
                ease: "none",
                scrollTrigger: { trigger: stage, start: "top bottom", end: "top 20%", scrub: 0.5 },
              },
            );
          }

          /* Each project draws its own rule and lifts its title as it
             arrives; content is never hidden. */
          gsap.utils.toArray<HTMLElement>("[data-project]").forEach((el) => {
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: el, start: "top 92%", end: "top 50%", scrub: 0.5 },
            });
            tl.fromTo(el.querySelector("[data-rule]"), { scaleX: 0 }, { scaleX: 1 }, 0).fromTo(
              el.querySelector("header"),
              { y: 48 },
              { y: 0 },
              0,
            );
          });
        });
      });

      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return null;
}
