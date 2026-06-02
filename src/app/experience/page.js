import SectionHeader from "@/components/SectionHeader";
import PageContainer from "@/components/PageContainer";
import Footer from "@/sections/Footer";

export const metadata = {
  title: "Experience | Shahzaib",
  description: "My professional experience and career timeline.",
};

export default function ExperiencePage() {
  const experiences = [
    {
      year: "2023 - Present",
      title: "Senior Developer",
      company: "Digital Solutions Inc.",
      description:
        "Leading web development projects for enterprise clients, managing teams, and implementing cutting-edge technologies. Specializing in WordPress and Next.js applications.",
      highlights: [
        "Led 15+ successful projects for Fortune 500 companies",
        "Managed a team of 5 developers",
        "Improved performance by 40% across projects",
      ],
    },
    {
      year: "2021 - 2023",
      title: "Full Stack Developer",
      company: "Creative Agency Co.",
      description:
        "Developed custom websites and e-commerce solutions for diverse clients. Handled both frontend and backend development with a focus on user experience.",
      highlights: [
        "Built 30+ websites and e-commerce stores",
        "Managed client relationships and project timelines",
        "Implemented SEO strategies increasing traffic by 300%",
      ],
    },
    {
      year: "2020 - 2021",
      title: "Web Designer & Developer",
      company: "Startup Hub",
      description:
        "Worked on UI/UX design and frontend development for a fast-growing startup. Created design systems and responsive web interfaces.",
      highlights: [
        "Designed and developed MVP landing pages",
        "Created comprehensive design system",
        "Collaborated with product team on feature releases",
      ],
    },
    {
      year: "2019 - 2020",
      title: "Junior Developer",
      company: "Tech Solutions",
      description:
        "Started my career learning full-stack development. Worked on WordPress themes, basic e-commerce projects, and client support.",
      highlights: [
        "Maintained 50+ WordPress installations",
        "Developed custom plugins and themes",
        "Provided technical support to clients",
      ],
    },
  ];

  return (
    <PageContainer>
      {/* Hero Section */}
      <section className="w-full bg-black pt-32 md:pt-40 pb-24 md:pb-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="Professional Journey"
            title="Experience"
            description="A timeline of my professional growth, achievements, and key milestones in my career."
          />
        </div>
      </section>

      {/* Timeline */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/[0.08] md:-translate-x-px" />

            {/* Timeline Items */}
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex items-start gap-8 md:gap-0 mb-16 last:mb-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-2 h-2 rounded-full bg-white/20 -translate-x-[3px] mt-2 md:-translate-x-px ring-4 ring-black" />

                  {/* Content */}
                  <div className={`pl-10 md:pl-0 md:w-1/2 ${
                    isLeft ? "md:pr-16 md:text-right" : "md:pl-16 md:text-left"
                  }`}>
                    {/* Year Badge */}
                    <span className="inline-block font-['c'] text-white text-2xl md:text-3xl tracking-tight mb-3">
                      {exp.year}
                    </span>

                    {/* Card */}
                    <div className={`group relative p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500 ${
                      isLeft ? "md:ml-auto" : "md:mr-auto"
                    }`}>
                      <h3 className="font-['c'] text-white text-xl md:text-2xl tracking-tight mb-1">
                        {exp.title}
                      </h3>
                      <p className="font-['Inter-regular'] text-white/50 text-sm mb-4">
                        {exp.company}
                      </p>
                      <p className="font-['Inter-regular'] text-white/40 text-sm leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      <ul className="space-y-2">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i} className="font-['Inter-regular'] text-white/30 text-xs flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-white/40 mt-1.5 flex-shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: "5+", label: "Years of Experience" },
              { value: "100+", label: "Projects Completed" },
              { value: "50+", label: "Happy Clients" },
              { value: "4", label: "Companies Worked At" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <span className="font-['c'] text-white text-3xl md:text-4xl tracking-tight block">
                  {stat.value}
                </span>
                <span className="font-['Inter-regular'] text-white/30 text-xs tracking-widest uppercase mt-2 block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  );
}
