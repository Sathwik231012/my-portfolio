"use client";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../../lib/data";
import { useInView } from "../../lib/hooks";
export default function Hero() {
  const section = useRef<HTMLElement>(null),
    video = useRef<HTMLVideoElement>(null),
    wantSound = useRef(true),
    button = useRef<HTMLButtonElement>(null);
  const visible = useInView(section, 0.35),
    [audible, setAudible] = useState(false);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    let current = true;
    if (!visible) {
      v.pause();
      return;
    }
    const play = async () => {
      v.muted = !wantSound.current;
      try {
        await v.play();
      } catch {
        if (current) {
          v.muted = true;
          await v.play().catch(() => {});
        }
      }
    };
    void play();
    const unlock = (e: Event) => {
      if (e.target === button.current || !wantSound.current) return;
      v.muted = false;
      void v.play().catch(() => {
        v.muted = true;
      });
    };
    const events = ["pointerdown", "keydown", "touchend"];
    events.forEach((e) => window.addEventListener(e, unlock, { once: true }));
    return () => {
      current = false;
      events.forEach((e) => window.removeEventListener(e, unlock));
    };
  }, [visible]);
  const sync = () => {
    const v = video.current;
    setAudible(!!v && !v.paused && !v.muted);
  };
  const toggle = () => {
    const v = video.current;
    if (!v) return;
    wantSound.current = !audible;
    v.muted = !wantSound.current;
    void v.play().catch(() => {});
    sync();
  };
  return (
    <>
      <style>{`@layer components {
.hero{background:var(--paper);height:min(100svh,1130px);min-height:650px;position:relative;isolation:isolate;overflow:hidden;max-width:1920px;margin:auto}.ghost{position:absolute;top:14%;left:50%;transform:translateX(-50%);font-weight:750;font-size:clamp(6rem,20.3vw,390px);line-height:.9;letter-spacing:-.055em;color:transparent;-webkit-text-stroke:1px #c5c2bd;user-select:none}.hero-stage{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;mix-blend-mode:multiply}.hero video{height:min(96svh,1040px);max-height:100%;aspect-ratio:768/960;object-fit:contain;filter:grayscale(1)}.hero-content{position:absolute;left:var(--gutter);top:48%;max-width:47%}.hero-content .eyebrow{margin-bottom:14px;color:var(--ink)}h1{font-size:clamp(3.5rem,5.7vw,7rem)}.hero-content .actions{margin-top:27px}.hero-tools{position:absolute;right:var(--gutter);bottom:18%;display:grid;justify-items:center;gap:14px}.sound{width:46px;height:46px;padding:0;font-size:16px}.ping{animation:ping 2.4s ease-out infinite}.hero-foot{position:absolute;bottom:14px;inset-inline:var(--gutter);display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:12px;font-size:.69rem}
}`}</style>
      <section ref={section} id="top" tabIndex={-1} className="hero">
        <div aria-hidden="true" className="ghost">
          {PROFILE.firstName.toUpperCase()}
        </div>
        <div className="hero-stage">
          <video
            ref={video}
            muted
            loop
            playsInline
            preload="auto"
            poster="/hero/poster.webp"
            aria-describedby="intro-transcript"
            aria-label={PROFILE.name + " introducing himself"}
            onVolumeChange={sync}
            onPause={sync}
            onPlaying={sync}
          >
            <source src="/hero/hero.webm" type="video/webm" />
            <source src="/hero/hero.mp4" type="video/mp4" />
            <track
              kind="captions"
              src="/hero/intro.en.vtt"
              srcLang="en"
              label="English"
            />
          </video>
        </div>
        <span id="intro-transcript" className="sr-only">
          Hi, I’m Sathwik. I’m a full stack developer. I build responsive web
          applications, interactive websites, and AI-powered platforms.
        </span>
        <div className="hero-content">
          <p className="eyebrow">{PROFILE.name}</p>
          <h1>
            Java Full Stack
            <br />
            <em>Developer.</em>
          </h1>
          <div className="actions">
            <a className="pill dark" href="#work">
              Explore work <span>↘</span>
            </a>
            <a className="pill" href="#contact">
              Let’s talk
            </a>
          </div>
        </div>
        <div className="hero-tools">
          <button
            ref={button}
            className={"sound " + (!audible ? "ping" : "")}
            aria-label={
              audible ? "Mute introduction" : "Play introduction with sound"
            }
            onClick={toggle}
          >
            {audible ? "❚❚" : "▶"}
          </button>
          <a className="resume-link" href={PROFILE.resume} download>
            Résumé ↓
          </a>
        </div>
        <div className="hero-foot">
          <span>{PROFILE.location}</span>
          <a href="#about">Scroll to explore ↓</a>
        </div>
      </section>
    </>
  );
}
