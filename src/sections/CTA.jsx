import React from 'react'

function CTASection() {
  return (
    <section className="relative w-full bg-black py-24 md:py-32 lg:py-40 px-6 md:px-10 overflow-hidden">
      

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        
        {/* Label */}
        <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-6">
          Currently accepting new projects
        </span>

        {/* Heading */}
        <h2 className="font-['a'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
          Ready to Start<br />
          Your Journey?
        </h2>

        {/* Subtext */}
        <p className="font-['Inter-regular'] text-white/40 text-base md:text-lg leading-relaxed max-w-xl mx-auto mt-6 md:mt-8">
          Let's build something exceptional together. Your brand deserves more than ordinary.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10 md:mt-12">
          <a 
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Start a Project
          </a>
          <a 
            href="https://wa.me/923XXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent text-white font-['Inter'] text-sm tracking-wide rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
          >
            Chat on WhatsApp
          </a>
        </div>

      </div>
    </section>
  )
}

export default CTASection