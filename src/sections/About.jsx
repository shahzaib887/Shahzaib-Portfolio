import React from "react";

function About() {
  return (
    <section
      id="about"
      className="relative w-full bg-black py-24 md:py-32 lg:py-40 px-6 md:px-10"
    >
      <div className="max-w-5xl mx-auto">
        {/* Main Statement */}
        <h2 className="font-['Inter-regular'] text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight">
          At Conquer, we are a team of{" "}
          <span className="text-white/40">
            creative strategists, performance marketers, and digital builders
          </span>{" "}
          who work with one goal —{" "}
          <span className="text-white">your growth.</span>
        </h2>

        {/* Second Paragraph */}
        <p className="font-['Inter-regular'] text-white/50 text-lg md:text-xl lg:text-2xl leading-relaxed mt-10 md:mt-14 max-w-3xl">
          From building your brand identity from scratch to running campaigns
          that actually convert, we handle it all under one roof.
        </p>

        {/* Third Paragraph */}
        <p className="font-['Inter-regular'] text-white/50 text-base md:text-lg leading-relaxed mt-6 md:mt-8 max-w-2xl">
          We don't believe in generic solutions. Every brand is different and
          deserves a strategy built for them. That's why our clients don't just
          see results — they feel the difference.
        </p>

        {/* CTA Button */}
        <a
          href="#contact"
          className="mt-12 md:mt-16 inline-flex items-center gap-2 px-6 py-2.5 bg-white text-black font-['Inter'] text-xs tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95 group"
        >
          Work With Us
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </section>
  );
}

export default About;