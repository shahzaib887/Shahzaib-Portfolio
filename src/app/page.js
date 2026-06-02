import About from "@/sections/About";
import CaseStudies from "@/sections/CaseStudies";
import CTASection from "@/sections/CTA";
import Footer from "@/sections/Footer";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import WorkExperience from "@/sections/WorkExperince";
import Image from "next/image";

export const metadata = {
  title: "Shahzaib | CMS Developer & Designer",
  description: "Passionate CMS Developer and designer crafting beautiful digital experiences with WordPress, Shopify, and modern web technologies.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects/>
      <CaseStudies/>
      <WorkExperience/>
      <CTASection/>
      <Footer/>
    </main>
  );
}
