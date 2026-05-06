import About from "@/sections/About";
import CaseStudies from "@/sections/CaseStudies";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import WorkExperience from "@/sections/WorkExperince";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects/>
      <CaseStudies/>
      <WorkExperience/>
    </main>
  );
}
