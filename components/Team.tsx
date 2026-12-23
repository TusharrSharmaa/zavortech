import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Section from "./Section";

const team = [
  { name: "Tushar Sharma", photo: "/team/tushar-sharma.jpg", role: "Founder & Engineer", bio: "7 years of experience in development and migration on large-scale projects.", linkedin: "https://www.linkedin.com/in/tushar-sharma-67879720b/" },
  { name: "Chander Shekhar", photo: "/team/chander-shekhar.jpg", role: "Lead Developer", bio: "Leads development, from architecture and code reviews through to release.", linkedin: "https://www.linkedin.com/in/shekhar1078/" },
  { name: "Balwinder Kumar", photo: "/team/balwinder-kumar.jpg", role: "Senior UI/UX Designer", bio: "Designs user flows, wireframes and interfaces that are clear and easy to use.", linkedin: "https://www.linkedin.com/in/balwinderuiux/" },
];

export default function Team() {
  return (
    <Section id="team" center eyebrow="Who we are" title="Our team">
      <div className="grid gap-6 md:grid-cols-3">
        {team.map((m) => (
          <div key={m.name} className="glass card-neon flex flex-col items-center rounded-2xl p-6 text-center">
            {existsSync(path.join(process.cwd(), "public", m.photo)) ? (
              <Image src={m.photo} alt={m.name} width={80} height={80} className="h-20 w-20 rounded-full object-cover" />
            ) : (
              <span
                aria-hidden="true"
                className="flex h-20 w-20 items-center justify-center rounded-full bg-alt/20 text-xl font-semibold text-alt"
              >
                {m.name.split(" ").map((w) => w[0]).join("")}
              </span>
            )}
            <h3 className="mt-4 text-lg font-semibold">{m.name}</h3>
            <p className="mt-1 text-sm text-muted">{m.role}</p>
            <p className="mt-3 flex-1 text-sm text-muted">{m.bio}</p>
            <a
              href={m.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-sm font-semibold text-accent hover:underline"
            >
              LinkedIn<span className="sr-only">: {m.name} (opens in a new tab)</span>
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}
