"use client";
import { useEffect, useRef, useState } from "react";
import { EDUCATION, PROFILE, PROJECTS } from "../../lib/data";
import { prefersReducedMotion } from "../../lib/hooks";
import Heading from "../ui/Heading";
export default function About() {
  const [flipped, flip] = useState(false),
    [hover, setHover] = useState(false);
  const rig = useRef<HTMLDivElement>(null),
    motion = useRef({ angle: 0, velocity: 0, x: 0, frame: 0 });
  useEffect(() => {
    const state = motion.current;
    return () => cancelAnimationFrame(state.frame);
  }, []);
  const swing = (x: number) => {
    if (prefersReducedMotion()) return;
    const s = motion.current;
    s.velocity += Math.max(-2, Math.min(2, (x - s.x) * 0.035));
    s.x = x;
    if (s.frame) return;
    const tick = () => {
      s.velocity = (s.velocity - s.angle * 0.055) * 0.89;
      s.angle += s.velocity;
      rig.current?.style.setProperty("--swing", s.angle + "deg");
      s.frame =
        Math.abs(s.angle) + Math.abs(s.velocity) > 0.025
          ? requestAnimationFrame(tick)
          : 0;
    };
    tick();
  };
  const degree = EDUCATION[2];
  return (
    <>
      <style>{`@layer components {
.about{display:grid;grid-template-columns:minmax(0,1fr) 320px minmax(0,1fr);gap:clamp(22px,3vw,50px);align-items:center}.about p,.path p,.project p{color:var(--ink-2);line-height:1.65}.about .secondary{font-size:.92rem;margin:16px 0 22px}.about .actions{gap:16px}.lanyard{transform-origin:top center;transform:rotate(var(--swing,0deg));display:grid;justify-items:center}.strap{background:#333;color:#eee;width:30px;height:56px;overflow:hidden;display:grid;place-items:center}.strap span{writing-mode:vertical-rl;white-space:nowrap;font:9px var(--mono);animation:strap 12s linear infinite}.clip{width:16px;height:24px;border:4px solid #999;border-radius:8px;z-index:1;margin-block:-4px}.idcard{width:min(300px,100%);height:404px;perspective:1000px;animation:sway 5s ease-in-out infinite;transform-origin:top}.faces,.face{display:flex;position:absolute;inset:0;border-radius:22px}.faces{transform-style:preserve-3d;transition:transform .65s var(--ease)}.faces.turn,.back{transform:rotateY(180deg)}.face{backface-visibility:hidden;background:white;box-shadow:0 18px 45px #1111,inset 0 0 0 1px var(--line);align-items:center;flex-direction:column;overflow:hidden;font-size:.87rem}.idband{display:flex;align-items:center;justify-content:space-between;width:100%;padding:10px 20px;background:#171717;color:white;font: .73rem var(--mono);letter-spacing:.12em}.front img{margin:13px 0 8px;border-radius:14px;object-fit:cover;filter:grayscale(1);box-shadow:0 0 0 3px #e0dedb;transition:transform .4s}.front:hover img{transform:scale(1.025)}.face strong{font-size:1.45rem;letter-spacing:-.04em}.idrow,.barrow{display:flex;align-items:center;justify-content:space-between;width:85%;border-top:1px solid var(--line);padding-block:5px}.idrow:first-of-type{margin-top:4px}.barrow i{width:29px;height:29px;border-radius:50%;background:#ddd;font:italic 14px/29px var(--serif)}.back{gap:11px}.id-projects{display:grid;gap:5px;text-align:center;width:85%;font-size:.85rem;line-height:1.35}.back em{margin-top:auto}.back small{padding:0 8px 18px}.facts h3{font-size:1.6rem}.facts dl>div{border-bottom:1px solid var(--line);padding:10px 0}.facts dt,.secondary{color:var(--mute)}.facts dd{margin:0;font-weight:550}.facts blockquote{margin-top:22px;font:italic 1.65rem/1.1 var(--serif)}
}`}</style>
      <section id="about" tabIndex={-1} className="wrap section about">
        <div>
          <Heading index="01" label="About" lead="Hi, I’m" end="Sathwik." />
          <p>{PROFILE.resumeSummary}</p>
          <p className="secondary">
            B.Tech in CSE (AI &amp; ML) · {degree.place}
          </p>
          <div className="actions">
            <a className="pill" download href={PROFILE.resume}>
              Résumé ↓
            </a>
            <a className="plain" href={PROFILE.github}>
              GitHub ↗
            </a>
            <a className="plain" href={PROFILE.linkedin}>
              LinkedIn ↗
            </a>
          </div>
        </div>
        <div
          className="lanyard"
          ref={rig}
          onPointerEnter={(e) => (motion.current.x = e.clientX)}
          onPointerMove={(e) => swing(e.clientX)}
        >
          <div className="strap">
            <span>
              {PROFILE.name} · {PROFILE.role}
            </span>
          </div>
          <i className="clip" />
          <button
            className="idcard"
            aria-label="Flip developer ID"
            aria-pressed={hover || flipped}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHover(true);
            }}
            onPointerLeave={() => setHover(false)}
            onClick={() => {
              flip(!(flipped || hover));
              setHover(false);
            }}
          >
            <span className={"faces " + (hover || flipped ? "turn" : "")}>
              <span className="face front">
                <span className="idband">
                  DEVELOPER ID <b>SM</b>
                </span>
                <img
                  src="/portrait-bust.webp"
                  width="128"
                  height="156"
                  alt={PROFILE.name}
                />
                <strong>{PROFILE.name}</strong>
                <span>{PROFILE.role}</span>
                <span className="idrow">
                  Dept. <b>CSE (AI &amp; ML)</b>
                </span>
                <span className="idrow">
                  Valid till <b>2026</b>
                </span>
                <span className="barrow">
                  <svg width="106" height="22" aria-hidden="true">
                    {[
                      0, 4, 9, 11, 18, 23, 29, 34, 37, 43, 48, 51, 57, 63, 67,
                      74, 78, 84, 90, 97, 102,
                    ].map((n, i) => (
                      <rect key={n} x={n} width={(i % 3) + 1} height="22" />
                    ))}
                  </svg>
                  <i>SM</i>
                </span>
              </span>
              <span className="face back">
                <span className="idband">WHAT I AM</span>
                <strong>{PROFILE.role}</strong>
                <span>{degree.title}</span>
                <span>{degree.detail}</span>
                <span className="id-projects">
                  {PROJECTS.map((project) => (
                    <span key={project.id}>
                      {project.index} · {project.id === "classroom" ? "ClassVision AI" : project.title}
                    </span>
                  ))}
                </span>
                <em>{PROFILE.name}</em>
                <small>If found, say hello · {PROFILE.email}</small>
              </span>
            </span>
          </button>
        </div>
        <aside className="facts">
          <h3>Quick facts</h3>
          <dl>
            {[
              ["Location", PROFILE.location],
              ["Education", degree.title],
              ["Latest internship", "Python Full-Stack Developer"],
              ["Email", PROFILE.email],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <blockquote>“My foundation is in Java and Spring Boot.”</blockquote>
        </aside>
      </section>
    </>
  );
}
