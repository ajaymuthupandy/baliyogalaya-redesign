"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "./Client";

gsap.registerPlugin(ScrollTrigger);

const RETREATS = [
  {
    name: "Yoga Retreat",
    line: "Daily asana, pranayama and meditation in the green calm of Ubud.",
    includes: ["Daily yoga", "Meditation", "Sattvic meals", "Stay"],
    imgs: [
      ["/img/yr-path.webp", "Meditation on a forest boardwalk"],
      ["/img/yr-class.webp", "Group yoga class"],
      ["/img/yr-park.webp", "Wheel pose outdoors"],
      ["/img/yr-studio.webp", "Seated meditation in the studio"],
    ],
  },
  {
    name: "Ayurveda Retreat",
    line: "Ayurvedic therapies, gentle practice and nourishing food to reset body and mind.",
    includes: ["Ayurveda therapies", "Gentle yoga", "Healing meals", "Stay"],
    imgs: [
      ["/img/ar-lake.webp", "Restorative pose by the lake"],
      ["/img/ar-calm.webp", "Meditation in nature"],
      ["/img/hero-meal.webp", "Sattvic Ayurvedic thali"],
      ["/img/ayurvedic-retreat-bali.webp", "Teacher guiding students"],
    ],
  },
];

const PER = 4;
const TOTAL = RETREATS.length * PER; // 8 slides
const SLIDE_MS = 4500;
const STEP_VH = 0.55; // scroll distance per slide while pinned (in viewport heights)

type Lenis = { scrollTo: (y: number, o?: object) => void };

export default function Retreats() {
  const [idx, setIdx] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [pinned, setPinned] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const idxRef = useRef(0);

  const show = (n: number) => {
    const next = (n + TOTAL) % TOTAL;
    if (next === idxRef.current) return;
    setPrev(idxRef.current);
    idxRef.current = next;
    setIdx(next);
  };

  // Desktop: pin the section and let scrolling drive the slider through every slide,
  // then release the pin so the page moves on to the next section.
  useEffect(() => {
    const section = wrapRef.current?.closest("section");
    if (!section) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const header = () => document.querySelector<HTMLElement>(".hdr")?.offsetHeight ?? 0;
      const st = ScrollTrigger.create({
        trigger: section,
        start: () => `top top+=${header()}`,
        end: () => `+=${Math.round(window.innerHeight * STEP_VH * (TOTAL - 1))}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        refreshPriority: 10,
        snap: { snapTo: 1 / (TOTAL - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: "power2.inOut" },
        onUpdate: (self) => show(Math.round(self.progress * (TOTAL - 1))),
      });
      stRef.current = st;
      setPinned(true);
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      return () => {
        stRef.current = null;
        setPinned(false);
      };
    });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Clicks (cards, thumbs, arrows): when pinned, scroll to that slide's position so scroll and slider stay in step
  const go = (n: number) => {
    const st = stRef.current;
    if (!st) return show(n);
    const t = Math.max(0, Math.min(TOTAL - 1, n));
    const y = st.start + ((st.end - st.start) * t) / (TOTAL - 1);
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(y, { duration: 0.9, force: true });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const r = Math.floor(idx / PER);
  const i = idx % PER;
  const cur = RETREATS[r];

  return (
    <div className="wrap rt" ref={wrapRef}>
      <div className="rt-text">
        <h2 data-reveal>Rest, heal and come back to yourself</h2>
        <div className="rt-options" role="tablist" data-reveal>
          {RETREATS.map((x, n) => (
            <button key={x.name} type="button" role="tab" aria-selected={r === n} className={`rt-opt${r === n ? " on" : ""}`} onClick={() => go(n * PER)}>
              <span className="rt-opt-img">
                <Image src={x.imgs[0][0]} alt="" fill sizes="170px" quality={80} />
              </span>
              <span className="rt-opt-body">
                <b>{x.name}</b>
                <span className="rt-opt-meta">
                  <span>5 Days</span>
                  <span>Flexible dates</span>
                </span>
              </span>
              <span className="rt-opt-price">$699</span>
            </button>
          ))}
        </div>
        <div className="rt-detail" key={r}>
          <p>{cur.line}</p>
          <ul>
            {cur.includes.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <a className="btn btn-light" href="#contact">Book Your Seat <Arrow /></a>
      </div>

      <div className="rt-stage-wrap">
        <div className="rt-stage" data-tilt="3">
          {RETREATS.flatMap((x, n) =>
            x.imgs.map(([src, alt], k) => {
              const f = n * PER + k;
              const state = f === idx ? " on" : f === prev ? " prev" : "";
              return (
                <div key={src} className={`rt-slide${state}`} aria-hidden={f !== idx}>
                  <Image src={src} alt={alt} fill sizes="(min-width:1024px) 58vw, 100vw" quality={90} priority={f === 0} />
                </div>
              );
            })
          )}
          {/* phones/tablets (no pin): invisible timer advances the slider; pauses on hover */}
          {!pinned && <i key={`t-${idx}`} className="rt-timer" style={{ animationDuration: `${SLIDE_MS}ms` }} onAnimationEnd={() => show(idx + 1)} aria-hidden />}
          <div className="rt-tag glass" key={`tag-${r}`}>
            <span>{cur.name} in Bali</span>
            <b>From $699</b>
          </div>
          <div className="rt-nav">
            <button type="button" aria-label="Previous photo" onClick={() => go(pinned ? idx - 1 : (idx - 1 + TOTAL) % TOTAL)}><Arrow /></button>
            <button type="button" aria-label="Next photo" onClick={() => go(pinned ? idx + 1 : (idx + 1) % TOTAL)}><Arrow /></button>
          </div>
        </div>
        <div className="rt-thumbs">
          {cur.imgs.map(([src, alt], k) => (
            <button key={src} type="button" className={`rt-thumb${k === i ? " on" : ""}`} onClick={() => go(r * PER + k)} aria-label={`Show ${alt}`}>
              <Image src={src} alt="" fill sizes="12vw" quality={80} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
