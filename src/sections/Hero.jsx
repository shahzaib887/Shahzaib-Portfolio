"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative rounded-b-2xl w-full h-screen min-h-[700px] overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://ik.imagekit.io/ili57xm9v/porfolio%20shahzaib/shahzaib%204.jpeg"
          alt="Shahzaib Farhan"
          fill
          className="object-cover object-[center_30%] opacity-80 "
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end">
        <div className="w-full flex flex-col lg:flex-row h-auto lg:h-[55vh]">
          <div
            className="left w-full lg:w-[60%] flex justify-start items-center p-6 sm:p-8 lg:p-12 opacity-0 animate-fadeInUp"
            style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.95]  tracking-[-0.04em] text-white">
              Shahzaib
              <br />
              <span className="text-white">Farhan</span>
            </h1>
          </div>

          <div
            className="right w-full lg:w-[40%] flex flex-col justify-center gap-6 p-6 sm:p-8 lg:p-12 opacity-0 animate-fadeInUp"
            style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
          >
            <h2 className="text-white text-xl sm:text-2xl font-[Inter-regular] leading-tight">
              I am a passionate CMS Developer with experience in building,
              customizing, and managing websites using modern technologies.
            </h2>

            <p className="text-white/60 text-base leading-tight">
              Specializing in WordPress, Shopify, and custom CMS solutions. I
              create digital experiences that blend functionality with stunning
              visual design. Every project is crafted with attention to detail
              and a focus on user experience.
            </p>

            <div className="flex flex-wrap gap-3 mt-2">
              <span className="px-4 py-2 border border-white/20 rounded-full text-white/80 text-sm backdrop-blur-sm">
                CMS Developer
              </span>
              <span className="px-4 py-2 border border-white/20 rounded-full text-white/80 text-sm backdrop-blur-sm">
                Photographer
              </span>
              <span className="px-4 py-2 border border-white/20 rounded-full text-white/80 text-sm backdrop-blur-sm">
                UI Designer
              </span>
            </div>
          </div>
        </div>

        <div
          className="bottom w-full ml-25 border-t border-white/10  backdrop-blur-md opacity-0 animate-fadeInUp"
          style={{ animationDelay: "0.9s", animationFillMode: "forwards" }}
        >
          <div className="w-full mx-auto px-6 sm:px-8 lg:px-12 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex flex-col gap-2">
                <span className="text-white text-4xl sm:text-5xl font-[c] tracking-tight">
                  5+
                </span>
                <span className="text-white/40 text-xs uppercase tracking-widest">
                  Years Experience
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-white text-4xl sm:text-5xl font-[c] tracking-tight">
                  50+
                </span>
                <span className="text-white/40 text-xs uppercase tracking-widest">
                  Projects Completed
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-white text-4xl sm:text-5xl font-[c] tracking-tight">
                  30+
                </span>
                <span className="text-white/40 text-xs uppercase tracking-widest">
                  Happy Clients
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-white text-4xl sm:text-5xl font-[c] tracking-tight">
                  100%
                </span>
                <span className="text-white/40 text-xs uppercase tracking-widest">
                  Satisfaction Rate
                </span>
              </div>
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
