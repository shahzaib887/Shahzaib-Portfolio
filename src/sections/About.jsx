import React from "react";

function About() {
  return (
    <section
      id="about"
      className="relative w-full bg-black py-24 md:py-32 lg:py-40 px-6 md:px-10"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12 lg:gap-16">
          <div>
            <h2 className="font-['Inter-regular'] text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight">
              I am Shahzaib Khan, a CMS developer based in Karachi, Pakistan.
            </h2>
            <p className="font-['Inter-regular'] text-white/50 text-lg md:text-xl leading-relaxed mt-10 max-w-3xl">
              I work on WordPress, Webflow, Wix, and Adobe Experience Manager projects, helping businesses build websites that look professional and work smoothly across devices.
            </p>
            <p className="font-['Inter-regular'] text-white/50 text-base md:text-lg leading-relaxed mt-6 max-w-2xl">
              I focus on clean execution, practical structure, and reliable results.
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.06] bg-white/[0.02] p-8">
            <h3 className="font-['c'] text-white text-2xl mb-6">Highlights</h3>
            <ul className="space-y-4 text-white/60 text-sm md:text-base">
              <li>WordPress and CMS development</li>
              <li>Custom theme and plugin work</li>
              <li>Responsive and mobile-friendly layouts</li>
              <li>Website speed and performance optimization</li>
              <li>Cross-browser and cross-device compatibility</li>
              <li>Collaboration with design and content teams</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;