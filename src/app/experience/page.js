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
      year: "December 2024 – Present",
      title: "CMS Developer",
      company: "HashOne Global",
      description:
        "Develop, customize, and maintain websites using WordPress and other CMS platforms. Design responsive layouts, create themes and plugins, and ensure compatibility across devices.",
      highlights: [
        "Developed and maintained WordPress and CMS websites",
        "Created custom themes and plugins for client projects",
        "Improved cross-browser and cross-device compatibility",
      ],
    },
    {
      year: "May 2024 – Present",
      title: "CMS Developer",
      company: "Conquer",
      description:
        "Build and customize WordPress websites tailored to client needs. Support theme and plugin development while optimizing performance and responsiveness.",
      highlights: [
        "Delivered client-focused WordPress solutions",
        "Supported plugin and theme updates",
        "Provided ongoing troubleshooting and maintenance",
      ],
    },
    {
      year: "March 2023 – October 2024",
      title: "Junior CMS Developer",
      company: "beforward.jp",
      description:
        "Developed and maintained sites using WordPress and CMS platforms. Customized layouts, improved performance, and collaborated with cross-functional teams.",
      highlights: [
        "Managed WordPress and CMS-based website updates",
        "Optimized themes, plugins, and site performance",
        "Ensured secure and compatible website releases",
      ],
    },
    {
      year: "January 2023 – Present",
      title: "Freelance CMS Developer",
      company: "Qtexh",
      description:
        "Freelance CMS work focused on website customization, content handling, and development support.",
      highlights: [
        "Supported WordPress and custom CMS projects",
        "Handled content updates and feature enhancements",
        "Delivered responsive, maintainable websites",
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
            description="Work history and roles focused on WordPress, CMS customization, and website maintenance."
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
              { value: "4", label: "Companies Worked At" },
              { value: "4", label: "Roles Covered" },
              { value: "3+", label: "CMS Platforms" },
              { value: "Ongoing", label: "Freelance & Support" },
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
