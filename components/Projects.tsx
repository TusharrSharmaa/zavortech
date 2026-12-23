import Section from "./Section";

const projects = [
  { t: "Photonics Technology Company", d: "Optical technology for data centre, network and industrial use." },
  { t: "Test Equipment Provider", d: "Rental and sales of electronic test equipment." },
  { t: "Cybersecurity Platform", d: "A platform for secure online investigations." },
  { t: "Cloud Security Company", d: "Network security across major cloud providers." },
  { t: "B2B Digital Agency", d: "Digital brand experiences for enterprise companies." },
  { t: "Broadband Network Provider", d: "Network solutions for broadband service providers." },
  { t: "Policy Research Institute", d: "Research and publishing on public policy." },
  { t: "Health Information Network", d: "E-prescribing and clinical data exchange." },
  { t: "Enterprise AI Company", d: "An AI software platform for enterprises." },
];

export default function Projects() {
  return (
    <Section
      id="projects"
      center
      eyebrow="Our work"
      title="Projects we've worked on"
      intro="Development and optimization work delivered as an offshore team for Clear Digital."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <div key={p.t} className="glass card-neon flex flex-col rounded-2xl p-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">Development &amp; Optimization</p>
            <h3 className="text-lg font-semibold">{p.t}</h3>
            <p className="mt-2 flex-1 text-sm text-muted">{p.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
