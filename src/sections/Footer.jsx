import React from 'react'

function Footer() {
  return (
    <footer className="w-full bg-black border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo */}
        <a href="#home" className="font-['c'] text-white text-lg tracking-tight">
          Conquer
        </a>

        {/* Links */}
        <div className="flex items-center gap-6">
          <a href="#home" className="font-['Inter-regular'] text-white/30 text-xs hover:text-white/60 transition-colors duration-300">Home</a>
          <a href="#about" className="font-['Inter-regular'] text-white/30 text-xs hover:text-white/60 transition-colors duration-300">About</a>
          <a href="#work" className="font-['Inter-regular'] text-white/30 text-xs hover:text-white/60 transition-colors duration-300">Work</a>
          <a href="#contact" className="font-['Inter-regular'] text-white/30 text-xs hover:text-white/60 transition-colors duration-300">Contact</a>
        </div>

        {/* Copyright */}
        <p className="font-['Inter-regular'] text-white/20 text-[11px]">
          © 2026 Conquer
        </p>

      </div>
    </footer>
  )
}

export default Footer