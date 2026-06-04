import React from 'react'
import Link from 'next/link'

function Footer() {
  return (
    <footer className="w-full bg-black border-t border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo */}
        <Link href="/" className="font-['c'] text-white text-lg tracking-tight">
          Shahzaib
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link href="/" className="font-['Inter-regular'] text-white/30 text-xs hover:text-white/60 transition-colors duration-300">Home</Link>
          <Link href="/about" className="font-['Inter-regular'] text-white/30 text-xs hover:text-white/60 transition-colors duration-300">About</Link>
          <Link href="/projects" className="font-['Inter-regular'] text-white/30 text-xs hover:text-white/60 transition-colors duration-300">Projects</Link>
          <Link href="/contact" className="font-['Inter-regular'] text-white/30 text-xs hover:text-white/60 transition-colors duration-300">Contact</Link>
        </div>

        {/* Copyright */}
        <p className="font-['Inter-regular'] text-white/20 text-[11px]">
          © 2026 Shahzaib
        </p>

      </div>
    </footer>
  )
}

export default Footer