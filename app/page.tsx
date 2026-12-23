import Hero from "@/components/Hero";
import Audiences from "@/components/Audiences";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import TechMarquee from "@/components/TechMarquee";
import Process from "@/components/Process";
import FinalCta from "@/components/FinalCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Audiences />
      <Services limit={6} />
      <Projects />
      <Stats />
      <TechMarquee />
      <Process />
      <Team />
      <FinalCta />
    </>
  );
}
