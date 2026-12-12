"use client";
import { useState } from "react";
import { PROFILE } from "../../lib/data";
export default function Contact() {
  const [status, set] = useState("Copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      set("Copied ✓");
    } catch {
      set("Select email to copy");
    }
  }
  return (
    <>
      <style>{`@layer components {
.contact{position:relative;padding-bottom:22px}.contact h2{font-size:clamp(3.5rem,8vw,8.5rem);margin:26px 0}.hopline{display:block}.word,.word span{display:inline-block}.word{margin-right:.17em}.word span:hover{animation:hop .45s var(--ease)}.l1{font-family:var(--serif);font-style:italic;font-weight:400;color:var(--mute)}.email{margin-bottom:22px}.email a{font-size:clamp(1.25rem,3vw,3rem);text-decoration:underline;text-underline-offset:.14em}.email .pill{padding:5px 12px}.badge{position:absolute;right:var(--gutter);top:32%;width:90px;animation:spin 28s linear infinite;font:12px var(--mono)}footer{margin-top:70px;padding-top:15px;border-top:1px solid var(--line);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px}
}`}</style>
      <section className="wrap section contact" tabIndex={-1} id="contact">
        <div className="eyebrow">06 — Contact</div>
        <h2 aria-label="Let’s build something together.">
          {["Let’s build", "something together."].map((line, i) => (
            <span aria-hidden="true" key={line} className={"hopline l" + i}>
              {line.split(" ").map((word) => (
                <span className="word" key={word}>
                  {[...word].map((c, j) => (
                    <span key={j}>{c}</span>
                  ))}{" "}
                </span>
              ))}
            </span>
          ))}
        </h2>
        <div className="email">
          <a href={"mailto:" + PROFILE.email}>{PROFILE.email}</a>
          <button className="pill" onClick={copy} aria-live="polite">
            {status}
          </button>
        </div>
        <div className="actions">
          <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
          <a href={PROFILE.github}>GitHub ↗</a>
          <a href={PROFILE.linkedin}>LinkedIn ↗</a>
        </div>
        <svg className="badge" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <path
              id="ring"
              d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
            />
          </defs>
          <text>
            <textPath href="#ring" textLength="226">
              SAY HELLO · SAY HELLO ·{" "}
            </textPath>
          </text>
        </svg>
        <footer>
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span>Built with Next.js</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </section>
    </>
  );
}
