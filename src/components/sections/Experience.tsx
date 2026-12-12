"use client";
import { useCallback, useRef } from "react";
import Heading from "../ui/Heading";
import { EDUCATION, EXPERIENCE } from "../../lib/data";
import { useScrollProgress } from "../../lib/hooks";
const path = [EDUCATION[0], EDUCATION[1], ...EXPERIENCE, EDUCATION[2]].reverse();
export default function Experience() {
  const line = useRef<HTMLDivElement>(null);
  useScrollProgress(
    useCallback(() => {
      if (!line.current) return;
      const r = line.current.getBoundingClientRect();
      const ratio = Math.min(
        1,
        Math.max(0, (innerHeight * 0.7 - r.top) / r.height),
      );
      line.current.style.setProperty("--path", String(ratio));
      for (const row of line.current.children)
        row.classList.toggle(
          "lit",
          row.getBoundingClientRect().top <= innerHeight * 0.7,
        );
    }, []),
  );
  return (
    <>
      <style>{`@layer components {
.path{position:relative;padding-left:32px;border-left:1px solid var(--line)}.path:before{content:'';position:absolute;inset:0 auto 0 -1px;width:2px;background:#222;transform:scaleY(var(--path,0));transform-origin:top}.path article{position:relative;margin:0 0 32px}.path article:before{content:'';position:absolute;left:-38px;top:6px;background:var(--paper);border:1px solid #777;border-radius:50%;width:11px;height:11px}.path .lit:before{background:#222}.path h3{font-size:1.7rem;margin:8px 0}.path p{margin:4px 0}.next{display:block;padding:20px 24px;border:1px dashed #aaa;border-radius:16px;font-size:1.5rem}
}`}</style>
      <section id="experience" tabIndex={-1} className="wrap section timeline">
        <Heading
          index="05"
          label="Experience"
          lead="Education &"
          end="experience."
        />
        <div ref={line} className="path">
          {path.map((s) => (
            <article key={s.title}>
              <span className="eyebrow">{s.date}</span>
              <h3>{s.title}</h3>
              {"place" in s && <b>{s.place}</b>}
              <p>{s.detail}</p>
              {"certificate" in s && (
                <a className="plain" href={s.certificate}>
                  Certificate ↗
                </a>
              )}
            </article>
          ))}
          <a className="next" href="#contact">
            Next — <em>Your team?</em>
          </a>
        </div>
      </section>
    </>
  );
}
