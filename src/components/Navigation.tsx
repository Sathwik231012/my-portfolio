"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV, PROFILE } from "../lib/data";
import { lockScroll } from "../lib/scroll";
import { useScrollProgress } from "../lib/hooks";
export default function Navigation() {
  const [active, setActive] = useState(""),
    [down, setDown] = useState(false),
    [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null),
    menu = useRef<HTMLButtonElement>(null),
    dialog = useRef<HTMLDialogElement>(null);
  useScrollProgress(
    useCallback(() => {
      setDown(scrollY > 40);
      bar.current?.style.setProperty(
        "transform",
        "scaleX(" +
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight) +
          ")",
      );
    }, []),
  );
  useEffect(() => {
    const o = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => o.observe(s));
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    const node = dialog.current;
    if (open) {
      node?.showModal();
      lockScroll(true);
    }
    return () => {
      if (open) {
        node?.close();
        lockScroll(false);
      }
    };
  }, [open]);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const menu = nav.current;
    if (!menu) return;
    const update = () => {
      const item = menu.querySelector<HTMLElement>("a.active");
      if (item) {
        menu.style.setProperty("--left", item.offsetLeft + "px");
        menu.style.setProperty("--width", item.offsetWidth + "px");
      }
      menu.style.setProperty("--shown", item ? "1" : "0");
    };
    update();
    const resize = new ResizeObserver(update);
    resize.observe(menu);
    return () => resize.disconnect();
  }, [active]);
  const close = () => {
    setOpen(false);
    menu.current?.focus();
  };
  return (
    <>
      <style>{`@layer components {
.progress{position:fixed;inset:0 0 auto;height:2px;background:var(--ink);transform:scaleX(0);transform-origin:left;z-index:60}.navhead{position:fixed;top:20px;inset-inline:var(--gutter);z-index:50;display:flex;align-items:center;justify-content:space-between;pointer-events:none}.navhead>*{pointer-events:auto}.brand,.desktop-nav{display:flex;align-items:center;gap:12px}.brand b{width:44px;height:44px;display:grid;place-items:center;border:1px solid;border-radius:50%;font:600 1rem var(--sans);transition:transform .7s var(--ease),background .3s}.brand:hover b{transform:rotate(360deg)}.brand span{font-weight:650;transition:opacity .3s}.down .brand span{opacity:0}.down .brand b{background:var(--ink);color:white}.desktop-nav{gap:2px;padding:5px;border:1px solid var(--line);border-radius:50px;background:#ffffff6b}.down .desktop-nav{background:#ffffffc9;backdrop-filter:blur(12px)}.desktop-nav{position:relative;isolation:isolate}.desktop-nav:before{content:'';position:absolute;z-index:-1;left:0;top:5px;bottom:5px;border-radius:999px;background:var(--ink);opacity:var(--shown,0);width:var(--width,0px);transform:translateX(var(--left,0px));transition:transform .35s var(--ease),width .35s,opacity .25s}.desktop-nav a.active{color:white}.desktop-nav a{padding:7px 15px;border-radius:999px;font-size:.9rem;transition:background .3s}.mobile-menu,.mobile-dialog{display:none}
}`}</style>
      <>
        <div ref={bar} className="progress" />
        <header className={"navhead " + (down ? "down" : "")}>
          <a
            href="#top"
            className="brand"
            aria-label={PROFILE.name + ", back to top"}
          >
            <b>{PROFILE.initials}</b>
            <span>{PROFILE.name}</span>
          </a>
          <nav ref={nav} aria-label="Main" className="desktop-nav">
            {NAV.map((n) => (
              <a
                key={n}
                className={active === n.toLowerCase() ? "active" : ""}
                href={"#" + n.toLowerCase()}
              >
                {n}
              </a>
            ))}
          </nav>
          <button
            ref={menu}
            className="mobile-menu pill"
            onClick={() => setOpen(true)}
            aria-expanded={open}
          >
            Menu ☰
          </button>
        </header>
        <dialog
          ref={dialog}
          className="mobile-dialog"
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
        >
          <button className="pill" onClick={close}>
            Close ×
          </button>
          <nav>
            {NAV.map((n, i) => (
              <a
                key={n}
                style={{ animationDelay: i * 45 + "ms" }}
                onClick={close}
                href={"#" + n.toLowerCase()}
              >
                <small>0{i + 1}</small>
                {n}
              </a>
            ))}
          </nav>
        </dialog>
      </>
    </>
  );
}
