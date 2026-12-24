export interface Head {
  index: string;
  eyebrow: string;
  heading: string;
  headingMuted: string;
}

export function SectionHead({ c, sub }: { c: Head; sub?: string }) {
  return (
    <header className="section-head">
      <div className="section-meta">
        <span className="index-num">{c.index}</span>
        <span className="eyebrow">{c.eyebrow}</span>
      </div>
      <h2 className="section-title">
        {c.heading} <span className="muted">{c.headingMuted}</span>
      </h2>
      {sub ? <p className="section-sub">{sub}</p> : null}
    </header>
  );
}
