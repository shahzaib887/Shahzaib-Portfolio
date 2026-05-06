import React from 'react'

const caseStudies = [
  {
    id: 1,
    category: 'E-Commerce Growth',
    title: 'Zest Skincare',
    desc: 'Complete digital transformation for a local skincare brand. Built a high-converting Shopify store, shot premium product photography, and scaled Meta Ads to 6-figure monthly revenue.',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=600&fit=crop',
    stats: [
      { value: '340%', label: 'Revenue Increase' },
      { value: '8.2×', label: 'ROAS' },
      { value: '50K+', label: 'Orders' },
    ],
    tags: ['Web Design', 'Meta Ads', 'Photography'],
    featured: true,
  },
  {
    id: 2,
    category: 'Brand Identity',
    title: 'Luxe Motors',
    desc: 'Full brand overhaul for a premium car detailing studio. Logo system, brand guidelines, social content strategy, and Google Ads that dominate local search.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop',
    stats: [
      { value: '-52%', label: 'Cost Per Lead' },
      { value: '12K+', label: 'Monthly Leads' },
    ],
    tags: ['Branding', 'Google Ads', 'Social Media'],
    featured: false,
  },
  {
    id: 3,
    category: 'SaaS Launch',
    title: 'Finova App',
    desc: 'End-to-end launch for a fintech startup. UI/UX design, explainer video production, landing page development, and performance marketing across Meta & Google.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    stats: [
      { value: '2M+', label: 'Video Reach' },
      { value: '25K', label: 'App Downloads' },
    ],
    tags: ['UI/UX', 'Video Production', 'Meta Ads'],
    featured: false,
  },
]

function CaseStudies() {
  return (
    <section id="case-studies" className="relative w-full bg-black py-24 md:py-32 lg:py-40 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-16 mb-16 md:mb-24">
          <div>
            <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-4">
              Selected Work
            </span>
            <h2 className="font-['a'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
              Case Studies
            </h2>
          </div>
          <p className="font-['Inter-regular'] text-white/40 text-sm md:text-base leading-relaxed max-w-sm">
            Real results for real brands. Every project is a story of strategy, execution, and growth.
          </p>
        </div>

        {/* Featured Case Study */}
        <a href="#" className="group relative block w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden mb-4 md:mb-5">
          {/* Image */}
          <img 
            src={caseStudies[0].image} 
            alt={caseStudies[0].title}
            className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black via-black/60 to-black/20" />
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-black/50 to-transparent" />

          {/* Content */}
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-10 lg:p-12">
            <div className="max-w-2xl">
              {/* Tags */}
              <div className="flex items-center gap-2 mb-4">
                <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.15em] uppercase">
                  {caseStudies[0].category}
                </span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span className="font-['Inter-regular'] text-[#6C4DFF] text-[10px] tracking-wide">
                  Featured
                </span>
              </div>

              {/* Title */}
              <h3 className="font-['c'] text-white text-3xl md:text-4xl lg:text-5xl tracking-tight mb-3">
                {caseStudies[0].title}
              </h3>

              {/* Description */}
              <p className="font-['Inter-regular'] text-white/50 text-sm md:text-base leading-relaxed mb-6 max-w-lg hidden md:block">
                {caseStudies[0].desc}
              </p>

              {/* Stats */}
              <div className="flex items-center gap-8 md:gap-10">
                {caseStudies[0].stats.map((stat, i) => (
                  <div key={i}>
                    <span className="font-['c'] text-white text-2xl md:text-3xl tracking-tight block">
                      {stat.value}
                    </span>
                    <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-[0.15em] uppercase mt-1 block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Arrow */}
            <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 lg:bottom-12 lg:right-12 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500">
              <span className="text-white text-lg group-hover:text-black transition-colors duration-500">→</span>
            </div>
          </div>
        </a>

        {/* Bottom Grid - 2 Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {caseStudies.slice(1).map((study) => (
            <a 
              key={study.id}
              href="#"
              className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden"
            >
              {/* Image */}
              <img 
                src={study.image} 
                alt={study.title}
                className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-8">
                {/* Category */}
                <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.15em] uppercase block mb-3">
                  {study.category}
                </span>

                {/* Title */}
                <h3 className="font-['c'] text-white text-2xl md:text-3xl tracking-tight mb-3">
                  {study.title}
                </h3>

                {/* Description */}
                <p className="font-['Inter-regular'] text-white/40 text-sm leading-relaxed mb-5 max-w-sm hidden md:block">
                  {study.desc}
                </p>

                {/* Stats */}
                <div className="flex items-center gap-6 md:gap-8">
                  {study.stats.map((stat, i) => (
                    <div key={i}>
                      <span className="font-['c'] text-white text-xl md:text-2xl tracking-tight block">
                        {stat.value}
                      </span>
                      <span className="font-['Inter-regular'] text-white/30 text-[10px] tracking-[0.15em] uppercase mt-0.5 block">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hover Arrow */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white group-hover:border-white transition-all duration-500">
                <span className="text-white text-sm group-hover:text-black transition-colors duration-500">→</span>
              </div>
            </a>
          ))}
        </div>

        {/* View All Link */}
        <div className="mt-14 md:mt-20 text-center">
          <a 
            href="#work"
            className="inline-flex items-center gap-2 font-['Inter-regular'] text-white/40 text-sm tracking-wide hover:text-white transition-colors duration-300 group"
          >
            View All Projects
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>

      </div>
    </section>
  )
}

export default CaseStudies