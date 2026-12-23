"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { RiPauseLine, RiPlayLine } from "@remixicon/react";
import { useTheme } from "./Theme";

type Section = "home" | "products" | "kitchen" | "partners" | "resources" | "events" | "contact" | "about";
const applications = {
  "offset-printing-inks": ["offset", "Offset printing", "Transfer ink from blanket to sheet."],
  "flexo-gravure-liquid-inks": ["liquid", "Flexo and gravure", "Apply liquid ink to a moving web."],
  "uv-led-uv-inks": ["uv", "UV printing", "Cure the ink under UV light."],
  "specialty-screen-inks": ["specialty", "Specialty inks", "Add metallic accents to a print."],
  "digital-print-media": ["media", "Digital print media", "Match the substrate to the job."],
  "pressroom-chemicals-blankets": ["pressroom", "Pressroom maintenance", "Keep print surfaces ready."],
  "lamination-adhesives-coatings": ["coatings", "Coating and lamination", "Protect the printed surface."],
} as const;

type Scene = Section | (typeof applications)[keyof typeof applications][0];

export function ProductFilm({ category, name }: { category: string; name: string }) {
  const [scene, label, description] = Object.hasOwn(applications, category)
    ? applications[category as keyof typeof applications]
    : ["products" as const, "Product catalogue", "Explore specifications and pack sizes."];
  return (
    <PageFilm scene={scene}>
      <h1>{name}</h1>
      <p className="mt-3 text-[16px] text-ink-2">{label}: {description}</p>
    </PageFilm>
  );
}

export function PageFilm({ scene, children }: { scene: Scene; children: ReactNode }) {
  const { theme } = useTheme();
  const home = scene === "home";
  const base = home ? "/images/ink-loop" + (theme === "light" ? "-light" : "") : "/reels/" + scene;
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && !motion.matches && !paused) {
        void el.play().catch(() => {});
      } else {
        el.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      el.pause();
    };
  }, [base, paused]);

  if (home) {
    return (
      <section className="film-banner print-hero" data-scene={scene}>
        <div className="print-hero-stage">
          <div className="film-copy">{children}</div>
          <div className="print-hero-media">
            <video
              key={base}
              ref={video}
              muted
              playsInline
              loop
              preload="metadata"
              disablePictureInPicture
              disableRemotePlayback
              aria-hidden="true"
              tabIndex={-1}
              poster={base + ".webp"}
              src={base + ".mp4"}
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Play background film" : "Pause background film"}
          aria-pressed={paused}
          className="film-pause"
        >
          {paused ? <RiPlayLine className="h-4 w-4" /> : <RiPauseLine className="h-4 w-4" />}
        </button>
      </section>
    );
  }

  return (
    <section className="film-banner" data-scene={scene}>
      <video
        key={base}
        ref={video}
        muted
        playsInline
        loop
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        tabIndex={-1}
        poster={base + ".webp"}
        src={base + ".mp4"}
      />
      <div className="film-content">
        <div className="film-copy">{children}</div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-label={paused ? "Play background film" : "Pause background film"}
        aria-pressed={paused}
        className="film-pause"
      >
        {paused ? <RiPlayLine className="h-4 w-4" /> : <RiPauseLine className="h-4 w-4" />}
      </button>
    </section>
  );
}
