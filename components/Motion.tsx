"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Real header + footer heights → CSS variables (keeps sections and footer fit exact)
    const header = document.querySelector<HTMLElement>(".hdr");
    const footer = document.querySelector<HTMLElement>(".ftr");
    const ro = new ResizeObserver(() => {
      if (header) root.style.setProperty("--header-h", `${header.offsetHeight}px`);
      if (footer) root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      ScrollTrigger.refresh();
    });
    header && ro.observe(header);
    footer && ro.observe(footer);

    // Smooth scroll
    const lenis = reduce ? null : new Lenis({ duration: 1.1, smoothWheel: true });
    if (lenis) {
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Anchor links land exactly under the header
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id ? document.getElementById(id) : document.body;
      if (!el) return;
      e.preventDefault();
      document.body.classList.remove("nav-open");
      const offset = header?.offsetHeight ?? 0;
      const y = id === "home" ? 0 : el.getBoundingClientRect().top + window.scrollY - offset;
      if (lenis) lenis.scrollTo(y, { duration: 1.2, force: true });
      else window.scrollTo({ top: y });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    // Header state
    const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const ctx = gsap.context(() => {
      // Fixed 3D depth per hero card. In a preserve-3d stack the browser orders by depth (not z-index),
      // so the rating card must always be nearest and nothing may animate z per card.
      gsap.set(".hc-back", { z: -90 });
      gsap.set(".hc-main", { z: 0 });
      gsap.set(".hc-front", { z: 90 });
      gsap.set(".hc-rating", { z: 170 });
      gsap.set(".hero-stage, .hero-word > span, .hero [data-fade]", { visibility: "visible" });
      if (reduce) return;
      // Hero intro: headline words rise; the whole card stack flies in as one, cards fade in turn
      gsap.from(".hero-word span", { yPercent: 110, rotateX: -70, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.06, delay: 0.1 });
      gsap.from(".hero [data-fade]", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.2 });
      // photo cards wipe open upward one after another (flat, no skew), then the rating and chip rise in
      gsap.fromTo(".hc-float", { clipPath: "inset(100% 0% 0% 0% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.2, ease: "expo.inOut", stagger: 0.14, delay: 0.15, clearProps: "clipPath" });
      gsap.from(".hc-float img", { scale: 1.3, duration: 1.8, ease: "power3.out", stagger: 0.14, delay: 0.15 });
      gsap.from(".hc-rating, .hc-chip", { opacity: 0, y: 24, duration: 0.8, ease: "power3.out", stagger: 0.12, delay: 1.15 });
      gsap.fromTo(".hero-bg img", { scale: 1.3 }, { scale: 1.1, duration: 2.4, ease: "power2.out" });
      // Scroll: cards spread apart in depth, headline lifts (all clipped inside the hero)
      const st = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hc-back", { yPercent: -18, rotate: -6, ease: "none", scrollTrigger: st });
      gsap.to(".hc-front", { yPercent: 16, rotate: 6, ease: "none", scrollTrigger: st });
      gsap.to(".hc-main", { yPercent: -6, ease: "none", scrollTrigger: st });
      gsap.to(".hero-copy", { yPercent: -14, opacity: 0.3, ease: "none", scrollTrigger: st });
      gsap.to(".hero-bg img", { yPercent: 6, ease: "none", scrollTrigger: st });

      // Section reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          y: 60, rotateX: -18, opacity: 0, transformPerspective: 900, duration: 0.8, ease: "power3.out", stagger: 0.07,
          scrollTrigger: { trigger: group, start: "top 92%", once: true },
        });
      });
      // Image curtain reveal
      gsap.utils.toArray<HTMLElement>("[data-curtain]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      });
      // In-section parallax on images (inner image moves inside an overflow-clipped frame)
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((img) => {
        const amt = Number(img.dataset.parallax || 10);
        gsap.fromTo(img, { yPercent: -amt }, { yPercent: amt, ease: "none", scrollTrigger: { trigger: img.parentElement!, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // Count up
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = parseFloat(el.dataset.count!);
        const dec = (el.dataset.count!.split(".")[1] || "").length;
        const o = { v: 0 };
        gsap.to(o, { v: end, duration: 2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 95%", once: true },
          onUpdate: () => { el.textContent = o.v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }); } });
      });
    });

    // Hero 3D mouse depth + card tilt
    const hero = document.querySelector<HTMLElement>(".hero");
    const onHeroMove = (e: MouseEvent) => {
      if (!hero || reduce) return;
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(".hero-stack", { rotateY: x * 7, rotateX: -y * 5, duration: 1.4, ease: "power3.out" });
      document.querySelectorAll<HTMLElement>(".hc").forEach((c) => {
        const d = Number(c.dataset.depth || 0);
        gsap.to(c, { x: x * 18 * d, y: y * 12 * d, duration: 1.6, ease: "power3.out" });
      });
      gsap.to(".hero-bg img", { x: -x * 30, y: -y * 18, duration: 1.8, ease: "power3.out" });
    };
    hero?.addEventListener("mousemove", onHeroMove);

    const tilts = gsap.utils.toArray<HTMLElement>("[data-tilt]");
    const cleanups: (() => void)[] = [];
    if (!reduce && window.matchMedia("(hover: hover)").matches) {
      tilts.forEach((card) => {
        const max = Number(card.dataset.tilt || 8);
        const move = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
          card.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
          gsap.to(card, { rotateY: x * max, rotateX: -y * max, transformPerspective: 1000, duration: 0.6, ease: "power3.out" });
        };
        const leave = () => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.9, ease: "elastic.out(1,0.6)" });
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", leave);
        cleanups.push(() => { card.removeEventListener("mousemove", move); card.removeEventListener("mouseleave", leave); });
      });
    }

    // Land correctly when opened with a hash
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) requestAnimationFrame(() => window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (header?.offsetHeight ?? 0) }));
    }

    return () => {
      ro.disconnect();
      lenis?.destroy();
      ctx.revert();
      cleanups.forEach((c) => c());
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      hero?.removeEventListener("mousemove", onHeroMove);
    };
  }, []);
  return null;
}
