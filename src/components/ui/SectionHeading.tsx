export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "light",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const alignClass = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";
  const textColor = tone === "dark" ? "text-bg" : "text-text";
  const subColor = tone === "dark" ? "text-bg/70" : "text-muted";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignClass}`}>
      {eyebrow ? (
        <span
          className={`font-sans text-sm font-bold uppercase tracking-[0.2em] ${
            tone === "dark" ? "text-bg/80" : "text-primary"
          }`}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        id={id}
        className={`text-display text-4xl uppercase leading-[0.95] sm:text-5xl lg:text-6xl ${textColor}`}
      >
        {title}
      </h2>
      {subtitle ? <p className={`text-base sm:text-lg ${subColor}`}>{subtitle}</p> : null}
    </div>
  );
}
