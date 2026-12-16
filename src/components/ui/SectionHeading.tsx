import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-ink dark:text-cyan-300">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg text-muted text-pretty">{description}</p>}
    </Reveal>
  );
}
