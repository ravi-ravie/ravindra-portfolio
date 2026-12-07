export default function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  className = "",
}) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        {index ? (
          <span className="text-[10px] font-medium tracking-[0.18em] text-accent tabular-nums">
            {index}
          </span>
        ) : null}
        {index ? <span className="h-px w-5 bg-line-strong" aria-hidden="true" /> : null}
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
          {eyebrow}
        </span>
      </div>

      <h2 className="mt-4 font-serif text-[2.3rem] leading-[1.02] tracking-[-0.015em] text-ink sm:text-[2.8rem] lg:text-[3.25rem]">
        {title}
        {accent ? (
          <>
            {" "}
            <em className="italic text-accent">{accent}</em>
          </>
        ) : null}
      </h2>

      {description ? (
        <p className="mt-4 max-w-md text-sm leading-7 text-muted">{description}</p>
      ) : null}
    </div>
  );
}
