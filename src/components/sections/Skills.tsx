"use client";
import { useState } from "react";
import { SKILL_GROUPS, PROJECTS } from "../../lib/data";
import TechLogo from "../ui/TechLogo";
import Heading from "../ui/Heading";
const skills = Object.entries(SKILL_GROUPS).flatMap(([family, names]) =>
  names.map((name) => ({ family, name })),
);
export default function Skills() {
  const [family, setFamily] = useState("All"),
    [selected, setSelected] = useState(0);
  const skill = skills[selected],
    projects = PROJECTS.filter((p) => p.tech.some((t) => t === skill.name));
  return (
    <>
      <style>{`@layer components {
.filters{margin:30px 0 20px;gap:6px}.filters .pill{padding:7px 13px;font-size:.86rem}.skill-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,320px);gap:20px}.elements{display:grid;align-content:start;grid-auto-rows:112px;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px}.element,.inspector,.project{background:white;border-radius:24px;box-shadow:inset 0 0 0 1px var(--line)}.element{min-width:0;min-height:0;padding:8px;text-align:left;display:flex;flex-direction:column;align-items:start;border-radius:10px;transition:background .3s,opacity .3s}.element b{font-size:clamp(1.25rem,2.3vw,2.6rem);line-height:1.2;letter-spacing:-.06em}.element span{font-size:.75rem;line-height:1.1;overflow-wrap:anywhere}.element small{color:var(--mute)}.element[aria-pressed=true]{background:#222;color:white}.element[aria-pressed=true] small{color:white}.inspector{align-self:start;position:sticky;top:90px;text-align:center;padding:24px}.logo-pop{display:grid;place-items:center;margin:26px auto;animation:pop .35s var(--ease)}.uses{border-top:1px solid var(--line);margin-top:12px;padding-top:12px;display:grid;gap:5px}.uses a{font-size:.87rem}
}`}</style>
      <section id="skills" tabIndex={-1} className="section wrap">
        <Heading
          index="02"
          label="Skills"
          lead="The periodic table of my"
          end="stack."
        />
        <div className="filters">
          {["All", ...Object.keys(SKILL_GROUPS)].map((f) => (
            <button
              className="pill"
              aria-pressed={family === f}
              key={f}
              onClick={() => {
                setFamily(f);
                setSelected(
                  Math.max(
                    0,
                    skills.findIndex((s) => s.family === f),
                  ),
                );
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="skill-layout">
          <div className="elements">
            {skills.map(
              (s, i) =>
                (family === "All" || family === s.family) && (
                  <button
                    key={s.name}
                    aria-pressed={selected === i}
                    style={
                      {
                        "--i": (Math.floor(i / 8) + (i % 8)) * 0.8,
                      } as React.CSSProperties
                    }
                    className="element"
                    aria-label={s.name + ", " + s.family}
                    onMouseEnter={() => setSelected(i)}
                    onFocus={() => setSelected(i)}
                    onClick={() => setSelected(i)}
                  >
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    <b>{s.name.slice(0, 2)}</b>
                    <span>{s.name}</span>
                  </button>
                ),
            )}
          </div>
          <aside className="inspector">
            <small className="eyebrow">Stack inspector</small>
            <div key={skill.name} className="logo-pop">
              <TechLogo name={skill.name} size={150} />
            </div>
            <h3>{skill.name}</h3>
            <p>{skill.family}</p>
            {projects.length > 0 && (
              <div className="uses">
                <small>Used in</small>
                {projects.map((p) => (
                  <a href="#work" key={p.id}>
                    {p.title}
                  </a>
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
