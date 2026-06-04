"use client";

import { useState, useEffect } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  const handleLinkClick = (href) => {
    setIsOpen(false);
  };

  const isActive = (href) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6 flex items-center justify-between transition-all duration-500 ${
          scrolled && !isOpen
            ? "bg-transparent backdrop-blur-md"
            : "bg-transparent py-2"
        }`}
      >
        <Link href="/" className="relative z-50">
          <h1 className="text-2xl md:text-3xl tracking-tighter text-white">
            Shahzaib
          </h1>
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative text-white z-50 w-12 h-12 flex flex-col items-end justify-center gap-[6px] group"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-[2px] bg-white transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] origin-center ${
              isOpen
                ? "w-[32px] bg-white rotate-[-45deg] translate-y-[4px]"
                : "w-[32px] bg-black group-hover:w-[40px]"
            }`}
          />
          <span
            className={`block h-[2px] bg-white transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] origin-center ${
              isOpen
                ? "w-[32px] bg-white rotate-[45deg] translate-y-[-4px]"
                : "w-[24px] bg-black group-hover:w-[32px]"
            }`}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-black flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 flex items-center justify-center pointer-events-none select-none transition-opacity duration-1000 ${
            isOpen ? "opacity-[0.03]" : "opacity-0"
          }`}
        >
          <span className="text-[20vw] font-bold text-white whitespace-nowrap">
            MENU
          </span>
        </div>

        <div className="flex flex-col items-center gap-4 md:gap-6">
          {navLinks.map((link, index) => (
            <div
              key={link.name}
              className="overflow-hidden"
              style={{
                transform: isOpen ? "translateY(0)" : "translateY(100%)",
                opacity: isOpen ? 1 : 0,
                transition: `all 0.8s cubic-bezier(0.76, 0, 0.24, 1) ${
                  0.3 + index * 0.1
                }s`,
              }}
            >
              <Link
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`group flex items-center gap-4 transition-transform duration-300 ${
                  isActive(link.href)
                    ? "text-white"
                    : "text-white/60 hover:text-white hover:translate-x-5"
                }`}
              >
                <span className="text-sm text-white/40 font-mono">
                  0{index + 1}
                </span>
                <span className={`text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter transition-colors duration-300 ${
                  isActive(link.href)
                    ? "text-white"
                    : "hover:text-white/80"
                }`}>
                  {link.name}
                </span>
                <FiArrowUpRight
                  className={`w-8 h-8 text-white md:w-12 md:h-12 transition-all duration-300 ${
                    isOpen ? "opacity-0 group-hover:opacity-100" : "opacity-0"
                  }`}
                />
              </Link>
            </div>
          ))}
        </div>

        <div
          className={`absolute bottom-10 left-6 md:left-12 right-6 md:right-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 transition-all duration-700 ${
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
          style={{
            transitionDelay: isOpen ? "0.6s" : "0s",
          }}
        >
          <div className="flex flex-col gap-2">
            <span className="text-white/40 text-xs uppercase tracking-widest">
              Socials
            </span>
            <div className="flex gap-6">
              {["Twitter", "Instagram", "LinkedIn", "Dribbble"].map(
                (social) => (
                  <a
                    key={social}
                    href="#"
                    className="text-white/60 hover:text-white text-sm hover:-translate-y-1 transition-all duration-300"
                  >
                    {social}
                  </a>
                ),
              )}
            </div>
          </div>
          <div className="text-right">
            <span className="text-white/40 text-xs uppercase tracking-widest block mb-1">
              Get in Touch
            </span>
            <a
              href="mailto:shahzaibshazzo@gmail.com"
              className="text-white hover:text-white/80 transition-colors duration-300"
            >
              shahzaibshazzo@gmail.com
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
