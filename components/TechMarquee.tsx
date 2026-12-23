const tech = [
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Python", icon: "python" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "GraphQL", icon: "graphql" },
  { name: "Docker", icon: "docker" },
  { name: "AWS", icon: "aws" },
  { name: "Figma", icon: "figma" },
  { name: "WordPress", icon: "wordpress" },
];

export default function TechMarquee() {
  const row = [...tech, ...tech];
  return (
    <section className="border-y border-line py-14">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Our technologies</p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">The best tools for outstanding results</h2>
      </div>
      <div className="mt-10 overflow-hidden" aria-label="Technologies we work with">
        <div className="marquee gap-4">
          {row.map((t, i) => (
            <span
              key={i}
              aria-hidden={i >= tech.length}
              className="glass flex items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-5 text-sm text-fg/90"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/tech/${t.icon}.svg`} alt="" width={20} height={20} className="h-5 w-5" />
              </span>
              {t.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
