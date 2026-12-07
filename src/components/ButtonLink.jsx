export default function ButtonLink({
  href,
  children,
  variant = "primary",
  icon: Icon,
  className = "",
  external = false,
  download,
  ...rest
}) {
  const variants = {
    primary:
      "border border-ink bg-ink text-paper hover:border-ink-soft hover:bg-ink-soft",
    secondary:
      "border border-line-strong bg-transparent text-ink hover:border-ink/35 hover:bg-surface",
    quiet:
      "border border-transparent bg-transparent text-ink hover:border-line-strong hover:bg-surface",
  };

  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      download={download}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-[12px] font-medium tracking-[0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variants[variant]} ${className}`}
      {...linkProps}
      {...rest}
    >
      <span>{children}</span>
      {Icon ? (
        <Icon
          size={14}
          strokeWidth={1.8}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      ) : null}
    </a>
  );
}
