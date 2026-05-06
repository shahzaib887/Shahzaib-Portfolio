import React from 'react'

const milestones = [
  {
    year: '2020',
    title: 'The Beginning',
    desc: 'Started as a two-person team with a single mission — help local brands grow online. First projects were small websites and social media designs.',
    highlight: '2 Founders · 5 Clients',
  },
  {
    year: '2021',
    title: 'First Major Wins',
    desc: 'Landed first e-commerce client and scaled their revenue by 300% in 3 months. Added Meta Ads and Google Ads to our service stack.',
    highlight: '12 Team Members · 40+ Projects',
  },
  {
    year: '2022',
    title: 'Full-Service Agency',
    desc: 'Expanded into video production, brand building, and product photography. Opened a small studio space and built an in-house creative team.',
    highlight: '25 Team Members · 100+ Campaigns',
  },
  {
    year: '2023',
    title: 'Going National',
    desc: 'Started working with brands across Pakistan. Introduced performance-based pricing and became known for delivering real ROI, not just pretty designs.',
    highlight: '40+ Team Members · 500K+ Ad Spend Managed',
  },
  {
    year: '2024',
    title: 'Conquer 360',
    desc: 'Rebranded to Conquer — a full 360° digital agency. Launched our own SaaS tools, expanded video team, and crossed 150+ happy clients.',
    highlight: '50+ Team Members · 150+ Clients',
  },
  {
    year: '2025',
    title: 'The Next Level',
    desc: 'Now serving brands globally. Investing in AI-driven marketing, premium video production, and building the most reliable digital partner for growing businesses.',
    highlight: 'Global Reach · 6+ Figure Monthly Revenue for Clients',
  },
]

function WorkExperience() {
  return (
    <section className="relative w-full bg-black py-24 md:py-32 lg:py-40 px-6 md:px-10 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-center">
          <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-4">
            Our Journey
          </span>
          <h2 className="font-['a'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            Work Experience
          </h2>
          <p className="font-['Inter-regular'] text-white/40 text-sm md:text-base leading-relaxed max-w-lg mx-auto mt-6">
            Six years of building, learning, and delivering results. From a small room to a full-scale digital agency.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/[0.08] md:-translate-x-px" />

          {milestones.map((item, index) => {
            const isLeft = index % 2 === 0

            return (
              <div 
                key={item.year}
                className={`relative flex items-start gap-8 md:gap-0 mb-16 last:mb-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-2 h-2 rounded-full bg-white/20 -translate-x-[3px] mt-2 md:-translate-x-px ring-4 ring-black" />

                {/* Year - Mobile Left, Desktop Center */}
                <div className={`pl-10 md:pl-0 md:w-1/2 ${
                  isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'
                }`}>
                  
                  {/* Year Badge */}
                  <span className={`inline-block font-['c'] text-white text-3xl md:text-4xl tracking-tight mb-3 ${
                    index === milestones.length - 1 ? 'text-[#fff]' : ''
                  }`}>
                    {item.year}
                  </span>

                  {/* Content Card */}
                  <div className={`group relative p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500 ${
                    isLeft ? 'md:ml-auto' : 'md:mr-auto'
                  }`}>
                    
                    {/* Hover glow */}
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

                {/* Spacer for other side */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            )
          })}

        </div>

        {/* Bottom Stats */}
        <div className="mt-20 md:mt-28 pt-12 border-t border-white/[0.06]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: '6+', label: 'Years Active' },
              { value: '150+', label: 'Projects Delivered' },
              { value: '50+', label: 'Team Members' },
              { value: '₹50M+', label: 'Revenue Generated' },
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