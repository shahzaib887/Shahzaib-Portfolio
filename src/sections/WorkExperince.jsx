import React from 'react'

const experiences = [
  {
    year: 'Dec 2024 – Present',
    title: 'CMS Developer',
    company: 'HashOne Global',
    desc: 'Develop, customize, and maintain websites using WordPress and other CMS platforms. Design responsive layouts, create themes and plugins, and ensure compatibility across devices.',
    highlight: 'WordPress, CMS customization, responsive layouts',
  },
  {
    year: 'May 2024 – Present',
    title: 'CMS Developer',
    company: 'Conquer',
    desc: 'Build and customize WordPress websites tailored to client needs. Support theme and plugin development while optimizing performance and responsiveness.',
    highlight: 'Client-focused WordPress solutions, maintenance support',
  },
  {
    year: 'Mar 2023 – Oct 2024',
    title: 'Junior CMS Developer',
    company: 'beforward.jp',
    desc: 'Developed and maintained sites using WordPress and CMS platforms. Customized layouts, improved performance, and collaborated with cross-functional teams.',
    highlight: 'Site optimization, plugin and theme updates',
  },
  {
    year: 'Jan 2023 – Present',
    title: 'Freelance CMS Developer',
    company: 'Qtexh',
    desc: 'Freelance CMS work focused on website customization, content handling, and development support.',
    highlight: 'Freelance support for WordPress and CMS websites',
  },
]

function WorkExperience() {
  return (
    <section className="relative w-full bg-black py-24 md:py-32 lg:py-40 px-6 md:px-10 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-center">
          <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-4">
            Experience
          </span>
          <h2 className="font-['a'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            CMS Work History
          </h2>
          <p className="font-['Inter-regular'] text-white/40 text-sm md:text-base leading-relaxed max-w-lg mx-auto mt-6">
            CMS development roles across WordPress, Webflow, Wix, Adobe Experience Manager and freelance projects.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/[0.08] md:-translate-x-px" />

          {experiences.map((item, index) => {
            const isLeft = index % 2 === 0

            return (
              <div 
                key={item.year}
                className={`relative flex items-start gap-8 md:gap-0 mb-16 last:mb-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="absolute left-4 md:left-1/2 w-2 h-2 rounded-full bg-white/20 -translate-x-[3px] mt-2 md:-translate-x-px ring-4 ring-black" />

                <div className={`pl-10 md:pl-0 md:w-1/2 ${
                  isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'
                }`}>
                  <span className="inline-block font-['c'] text-white text-3xl md:text-4xl tracking-tight mb-3">
                    {item.year}
                  </span>

                  <div className={`group relative p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500 ${
                    isLeft ? 'md:ml-auto' : 'md:mr-auto'
                  }`}>
                    <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10">
                      <h3 className="font-['c'] text-white text-xl md:text-2xl tracking-tight mb-3">
                        {item.title}
                      </h3>
                      <p className="font-['Inter-regular'] text-white/40 text-sm leading-relaxed mb-4">
                        {item.desc}
                      </p>
                      <span className="font-['Inter-regular'] text-[#fff]/70 text-[11px] tracking-wide">
                        {item.highlight}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="hidden md:block md:w-1/2" />
              </div>
            )
          })}

        </div>

        <div className="mt-20 md:mt-28 pt-12 border-t border-white/[0.06]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: '4', label: 'Roles Covered' },
              { value: '4', label: 'Companies Worked At' },
              { value: '3+', label: 'CMS Platforms' },
              { value: 'Ongoing', label: 'Freelance Support' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <span className="font-['c'] text-white text-3xl md:text-4xl lg:text-5xl tracking-tight block">
                  {stat.value}
                </span>
                <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-[0.15em] uppercase mt-2 block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

export default WorkExperience