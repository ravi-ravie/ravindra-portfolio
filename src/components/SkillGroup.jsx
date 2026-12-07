export default function SkillGroup({ group, index }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-b border-ink/70 pb-3">
        <h3 className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink">
          {group.title}
        </h3>
        <span className="text-[9px] tabular-nums tracking-[0.14em] text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <ul className="divide-y divide-line/80">
        {group.items.map((item) => (
          <li key={item} className="flex items-center gap-2.5 py-3">
            <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-[12.5px] leading-5 text-ink-soft">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
