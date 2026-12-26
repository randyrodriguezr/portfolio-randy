import Experience from "@/components/sections/Experience";
import Formation from "@/components/sections/Formation";
import Hero from "@/components/sections/Hero";
import Journey from "@/components/sections/Journey";
import Projects from "@/components/sections/Projects";
import Publications from "@/components/sections/Publications";
import Technologies from "@/components/sections/Technologies";
import { getProjects } from "@/lib/content";

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <Hero />
      <Projects projects={projects} />
      <Experience />
      <Technologies />
      <Publications />
      <Formation />
      <Journey />
    </>
  );
}
