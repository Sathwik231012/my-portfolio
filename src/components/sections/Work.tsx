"use client";
import { useState } from "react";
import { PROJECTS } from "../../lib/data";
import Heading from "../ui/Heading";
import TechLogo from "../ui/TechLogo";
function Illustration({ id }: { id: (typeof PROJECTS)[number]["id"] }) {
  const trip = id === "travel";
  const movies = id === "movies";
  const exchange = id === "skillexchange";
  return (
    <figure className="illustration">
      <figcaption>Illustrative UI</figcaption>
      <div className="mini-window">
        <div className="mini-chrome">● ● ●</div>
        <strong>{exchange ? "SkillExchange" : trip ? "Travel Trip" : movies ? "Movies App" : "Classroom monitoring"}</strong>
        {exchange ? (
          <>
            <div className="mini-field">Teaching skills ↔ Learning interests</div>
            <div className="mini-field">Skill assessment · Match</div>
            <div className="mini-field">Scheduled video session</div>
          </>
        ) : movies ? (
          <>
            <div className="mini-field">Search by title</div>
            <div className="camera" aria-hidden="true">
              {Array.from({ length: 6 }, (_, slot) => <span key={slot}>▶</span>)}
            </div>
            <div className="mini-field">Trending · Originals · Popular</div>
          </>
        ) : trip ? (
          <>
            <div className="steps">
              {[1, 2, 3, 4, 5].map((n) => (
                <i key={n}>{n}</i>
              ))}
            </div>
            <div className="mini-field">Travel dates</div>
            <div className="mini-field">Guests</div>
          </>
        ) : (
          <>
            <div className="camera">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <span key={n}>◉</span>
              ))}
            </div>
            <div className="mini-field">Attendance · Analytics</div>
          </>
        )}
      </div>
    </figure>
  );
}
export default function Work() {
  const [index, set] = useState(0);
  return (
    <>
      <style>{`@layer components {
.gallery{display:flex;gap:10px;min-height:min(78svh,600px)}.project{flex:1;overflow:hidden;min-width:0;position:relative;transition:flex .6s var(--ease)}.project.expanded{flex:8}.spine{display:flex;flex-direction:column;align-items:center;justify-content:space-between;width:100%;height:100%;padding:24px 10px}.spine b{writing-mode:vertical-rl;font-size:1.15rem}.spine span{font-size:2rem;transition:transform .3s}.spine:hover span{transform:rotate(90deg)}.expanded .spine{position:absolute;top:0;left:0;width:1px;height:1px;padding:0;overflow:hidden}.project-inner{padding:clamp(24px,3vw,50px);display:grid;grid-template-columns:1.15fr 1fr;gap:24px;height:100%;align-items:center}.project h3{margin:18px 0}.project ul{padding:0 0 0 18px;list-style:disc;display:grid;grid-template-columns:1fr 1fr;gap:10px 18px;font-size:.9rem;margin:16px 0}.chips{gap:4px;margin:14px 0 20px}.chips span{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border:1px solid var(--line);border-radius:14px;font-size:.75rem}.illustration{background:#eae9e6;border-radius:18px;min-height:300px;padding:20px;display:grid;place-content:center;position:relative;animation:wipe .6s var(--ease)}.illustration figcaption{position:absolute;bottom:12px;left:18px;font-size:.65rem}.mini-window{width:clamp(160px,19vw,360px);max-width:100%;background:#fcfcfa;border-radius:12px;padding:15px;box-shadow:0 15px 30px #1112;transform:rotate(-3deg)}.mini-window strong{display:block;margin:12px 0}.mini-chrome{font-size:.55rem;letter-spacing:.2em;border-bottom:1px solid var(--line);padding-bottom:8px}.camera{display:grid;gap:3px;grid-template-columns:repeat(3,1fr)}.camera span,.mini-field,.steps i{background:#e2e1de;padding:6px;text-align:center;border-radius:4px}.mini-field{font: .7rem var(--mono);margin-top:8px}.steps{display:flex;gap:3px}.steps i{font-size:.7rem;flex:1}
}`}</style>
      <section id="work" tabIndex={-1} className="section wrap">
        <Heading
          index="03"
          label="Selected work"
          lead="Things I’ve"
          end="built."
        />
        <div className="gallery">
          {PROJECTS.map((p, i) => (
            <article
              key={p.id}
              className={"project " + (index === i ? "expanded" : "")}
              onPointerMove={(e) => {
                if (
                  e.pointerType === "mouse" &&
                  Math.abs(e.movementX) + Math.abs(e.movementY) > 0
                )
                  set(i);
              }}
            >
              <button
                className="spine"
                aria-label={"Show " + p.title}
                aria-expanded={index === i}
                onFocus={() => set(i)}
                onClick={() => set(i)}
              >
                <small>{p.index}</small>
                <b>{p.title}</b>
                <span>+</span>
              </button>
              {index === i && (
                <div className="project-inner">
                  <div>
                    <div className="eyebrow">
                      {p.index} — {p.kicker}
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <ul>
                      {p.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <div className="chips">
                      {p.tech.map((t) => (
                        <span key={t}>
                          <TechLogo name={t} size={15} />
                          {t}
                        </span>
                      ))}
                    </div>
                    <a className="pill dark" href={p.live}>
                      View live demo ↗
                    </a>
                    <a className="pill" href={p.github}>
                      GitHub ↗
                    </a>
                  </div>
                  <Illustration id={p.id} />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
