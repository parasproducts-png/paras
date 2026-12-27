"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Global GSAP + ScrollTrigger choreographer for Paras Products.
 * - Top scrubbed scroll-progress hairline
 * - Hero staggered entrance and registration word reveal
 * - Scroll parallax on [data-parallax] media
 * - Reveals [data-aos], [data-reveal], and staggered [data-stagger-group] lists
 * - Numeric roll-up on [data-count] KPIs
 * - Respects prefers-reduced-motion via gsap.matchMedia()
 */
export function MotionDirector() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (progressRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: document.documentElement,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.25,
              },
            }
          );
        }

        const heroWords = gsap.utils.toArray<HTMLElement>("[data-print-word]");
        if (heroWords.length > 0) {
          gsap.from(heroWords, {
            y: 18,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.06,
            clearProps: "transform,opacity",
          });
        }

        const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero-item]");
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 18,
            opacity: 0,
            duration: 0.72,
            ease: "power3.out",
            stagger: 0.07,
            clearProps: "transform,opacity",
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-aos]").forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 88%",
            once: true,
            onEnter: () => el.classList.add("aos-animate"),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-tl-spine]").forEach((spine) => {
          gsap.fromTo(
            spine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top center",
              scrollTrigger: {
                trigger: spine.parentElement || spine,
                start: "top 82%",
                end: "bottom 72%",
                scrub: 0.35,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const strength = Number(el.dataset.parallax || 8);
          gsap.to(el, {
            yPercent: strength,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 22,
            opacity: 0,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-draw-rule]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: "power3.out",
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>(".luminous-cta").forEach((el) => {
          gsap.from(el, {
            y: 20,
            scale: 0.985,
            opacity: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-stagger-group]").forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
          if (items.length === 0) return;
          gsap.from(items, {
            y: 20,
            opacity: 0,
            scale: 0.985,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.06,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const raw = el.dataset.count || "";
          const match = raw.match(/^(\d+)(.*)$/);
          if (!match) return;
          const target = Number(match[1]);
          const suffix = match[2] || "";
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${suffix}`;
            },
            onComplete: () => {
              el.textContent = raw;
            },
          });
        });

        ScrollTrigger.refresh();
      });

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[300] h-[2px] bg-transparent"
    >
      <div
        ref={progressRef}
        className="h-full w-full origin-left scale-x-0 bg-accent"
      />
    </div>
  );
}
