export default function Heading({
  index,
  label,
  lead,
  end,
}: {
  index: string;
  label: string;
  lead: string;
  end: string;
}) {
  return (
    <header className="sec-title">
      <div className="eyebrow">
        {index} — {label}
      </div>
      <h2 className="rv-mask">
        {lead} <em>{end}</em>
      </h2>
    </header>
  );
}
