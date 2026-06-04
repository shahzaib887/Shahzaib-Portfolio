"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative rounded-b-2xl w-full h-screen min-h-[600px] sm:min-h-[700px] overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://ik.imagekit.io/ili57xm9v/porfolio%20shahzaib/shahzaib%204.jpeg"
          alt="Shahzaib Khan"
          fill
          className="object-cover object-[center_30%] opacity-80 "
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end">
        <div className="w-full flex flex-col lg:flex-row h-auto lg:h-[55vh]">
          <div
            className="left w-full lg:w-[60%] flex justify-start items-center p-4 sm:p-6 md:p-8 lg:p-12 opacity-0 animate-fadeInUp"
            style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.95]  tracking-[-0.04em] text-white">
              Shahzaib
              <br />
              <span className="text-white">Khan</span>
            </h1>
          </div>

          <div
            className="right w-full lg:w-[40%] flex flex-col justify-center gap-4 sm:gap-6 p-4 sm:p-6 md:p-8 lg:p-12 opacity-0 animate-fadeInUp"
            style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
          >
            <h2 className="text-white text-lg sm:text-xl lg:text-2xl font-[Inter-regular] leading-tight">
              CMS & Web Developer Who Builds Clean, Fast, and Scalable Websites
            </h2>

            <p className="text-white/60 text-sm sm:text-base leading-tight">
              I design, customize, and maintain modern websites using WordPress and other CMS platforms. My focus is on responsive design, performance, usability, and smooth digital experiences.
            </p>

            <div className="flex flex-wrap gap-3 mt-4">
              <a
                href="/projects"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all duration-300"
              >
                View My Work
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/20 text-white text-sm font-semibold hover:bg-white/10 transition-all duration-300"
              >
                Contact Me
              </a>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3 mt-4">
              <span className="px-3 py-1.5 sm:px-4 sm:py-2 border border-white/20 rounded-full text-white/80 text-xs sm:text-sm backdrop-blur-sm">
                WordPress
              </span>
              <span className="px-3 py-1.5 sm:px-4 sm:py-2 border border-white/20 rounded-full text-white/80 text-xs sm:text-sm backdrop-blur-sm">
                Webflow
              </span>
              <span className="px-3 py-1.5 sm:px-4 sm:py-2 border border-white/20 rounded-full text-white/80 text-xs sm:text-sm backdrop-blur-sm">
                Adobe Experience Manager
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
      `}</style>
    </section>
  );
}
