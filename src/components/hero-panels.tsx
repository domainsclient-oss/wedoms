"use client";

import { Pause, Play } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import automation from "@/images/automation.webp";
import custom from "@/images/custom.webp";
import dream from "@/images/dream.webp";
import greens from "@/images/greens.webp";
import mobile from "@/images/mobile.webp";
import saas from "@/images/saas.webp";
import street from "@/images/street.webp";
import website from "@/images/website.webp";
import yard from "@/images/yard.webp";
import clinic from "@/images/clinic.webp";
import { Screen, type ScreenKind } from "@/components/ui-screens";
import { serviceLinks } from "@/lib/site";

type Slide = {
  title: string;
  text: string;
  tone: string;
  left: StaticImageData;
  right: StaticImageData;
  screen: ScreenKind;
};

// Same order as `services` in lib/site.ts, which provides the links.
const slides: Slide[] = [
  {
    title: "Websites",
    text: "Fast sites, designed from scratch around what you sell.",
    tone: "#ffb01f",
    left: website,
    right: greens,
    screen: "shop",
  },
  {
    title: "AI and automation",
    text: "Assistants that answer, sort and file, so your team doesn’t have to.",
    tone: "#d5eeec",
    left: automation,
    right: street,
    screen: "chat",
  },
  {
    title: "Custom web apps",
    text: "Software shaped to the way your team already works.",
    tone: "#ffb01f",
    left: custom,
    right: yard,
    screen: "rows",
  },
  {
    title: "SaaS products",
    text: "Sign-up, billing and the one feature people will pay for.",
    tone: "#d5eeec",
    left: saas,
    right: clinic,
    screen: "plans",
  },
  {
    title: "Mobile apps",
    text: "Android and iOS apps that open quickly and feel at home.",
    tone: "#ffb01f",
    left: mobile,
    right: dream,
    screen: "route",
  },
];

const INTERVAL = 5000;
const reduceQuery = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = matchMedia(reduceQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

function Photo({ src, first }: { src: StaticImageData; first: boolean }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      quality={60}
      sizes="(max-width: 860px) 60vw, 30vw"
      loading="eager"
      fetchPriority={first ? "high" : "low"}
    />
  );
}

/** Four rounded panels that change together, one service at a time. */
export function HeroPanels() {
  const [{ now, before }, setTurn] = useState({ now: 0, before: -1 });
  const [paused, setPaused] = useState(false);
  const [warm, setWarm] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const reduced = useSyncExternalStore(
    subscribe,
    () => matchMedia(reduceQuery).matches,
    () => false,
  );
  const running = !paused && !reduced;

  const show = (next: number) =>
    setTurn((t) => (t.now === next ? t : { now: next, before: t.now }));

  useEffect(() => {
    if (!running) return;
    let visible = true;
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    if (root.current) seen.observe(root.current);
    // Fetch the next photos shortly before they are needed.
    const early = setTimeout(() => setWarm(true), INTERVAL - 2000);
    const timer = setInterval(() => {
      if (visible && !document.hidden)
        setTurn((t) => ({ now: (t.now + 1) % slides.length, before: t.now }));
    }, INTERVAL);
    return () => {
      seen.disconnect();
      clearTimeout(early);
      clearInterval(timer);
    };
  }, [running]);

  const upcoming = (now + 1) % slides.length;

  return (
    <div className="hero-show" ref={root}>
      <div className="panels">
        {slides.map((slide, i) => {
          const state =
            i === now
              ? before === -1
                ? "still"
                : "enter"
              : i === before
                ? "leave"
                : warm && i === upcoming
                  ? "wait"
                  : null;
          if (!state) return null;
          return (
            <div
              key={i}
              className={`slide slide-${state}`}
              aria-hidden={i !== now}
              inert={i !== now}
            >
              <div className="cell cell-photo">
                <Photo src={slide.left} first={i === 0} />
              </div>
              <div
                className="cell cell-text"
                style={{ background: slide.tone }}
              >
                <h2>{slide.title}</h2>
                <p>{slide.text}</p>
                <a href={serviceLinks[i].href}>
                  See the service
                  <span className="sr-only">: {slide.title}</span>
                </a>
              </div>
              <div className="cell cell-screen" aria-hidden="true">
                <Screen kind={slide.screen} />
              </div>
              <div className="cell cell-photo">
                <Photo src={slide.right} first={false} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="hero-control">
        <div role="group" aria-label="Choose a service to show">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              className="dot"
              aria-label={slide.title}
              aria-pressed={i === now}
              onClick={() => {
                show(i);
                setPaused(true);
              }}
            />
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            className="hero-pause"
            onClick={() => setPaused(!paused)}
          >
            {paused ? (
              <Play aria-hidden="true" />
            ) : (
              <Pause aria-hidden="true" />
            )}
            {paused ? "Play" : "Pause"}
          </button>
        )}
      </div>
    </div>
  );
}
