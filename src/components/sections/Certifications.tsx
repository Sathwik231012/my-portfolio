import Heading from "../ui/Heading";
import { CERTIFICATIONS } from "../../lib/data";
export default function Certifications() {
  return (
    <>
      <style>{`@layer components {
.cert-band{background:white}.cert-layout,.timeline{display:grid;grid-template-columns:1fr 1.35fr;gap:6%}.cert-layout>div:first-child,.timeline>.sec-title{align-self:start;position:sticky;top:100px}.cert{position:relative;isolation:isolate;display:flex;gap:16px;align-items:center;border-top:1px solid var(--line);padding:20px 12px;transition:color .25s}.cert:before{content:'';position:absolute;inset:0;background:var(--ink);transform:scaleX(0);transform-origin:left;transition:transform .35s var(--ease);z-index:-1}.cert:hover,.cert:focus-visible{color:white}.cert:hover:before,.cert:focus-visible:before{transform:scaleX(1)}.cert strong{display:block;line-height:1.2;font-size:1.25rem}.cert b{margin-left:auto}
}`}</style>
      <section id="certifications" tabIndex={-1} className="cert-band">
        <div className="wrap section cert-layout">
          <div>
            <Heading
              index="04"
              label="Certifications"
              lead="Always"
              end="learning."
            />
            <p>{CERTIFICATIONS.length} certifications</p>
          </div>
          <div>
            {CERTIFICATIONS.map((c, i) => (
              <a className="cert" key={c.title} href={c.href}>
                <small>0{i + 1}</small>
                <span>
                  <strong>{c.title}</strong>
                  <small>{c.issuer}</small>
                </span>
                <b>↗</b>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
