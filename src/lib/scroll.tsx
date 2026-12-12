"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { prefersReducedMotion } from "./hooks";
let engine: Lenis | null = null;
export function scrollToTarget(id: string) {
  const node = document.getElementById(id);
  if (!node) return;
  if (engine) engine.scrollTo(node, { offset: -70 });
  else node.scrollIntoView({ behavior: "instant" });
}
export default function Scroll() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const configure = () => {
      engine?.destroy();
      engine = prefersReducedMotion()
        ? null
        : new Lenis({ autoRaf: true, anchors: false });
    };
    configure();
    media.addEventListener("change", configure);
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (
        !a ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        !document.getElementById(a.hash.slice(1))
      )
        return;
      e.preventDefault();
      history.pushState(null, "", a.hash);
      scrollToTarget(a.hash.slice(1));
      document.getElementById(a.hash.slice(1))?.focus({ preventScroll: true });
    };
    document.addEventListener("click", click);
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add("is-in");
          observer.unobserve(target);
        }
      }),
    );
    document
      .querySelectorAll(".rv,.rv-mask")
      .forEach((el) => observer.observe(el));
    document.documentElement.classList.add("motion-ready");
    return () => {
      engine?.destroy();
      engine = null;
      media.removeEventListener("change", configure);
      document.removeEventListener("click", click);
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);
  return null;
}
export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) engine?.stop();
  else engine?.start();
}
