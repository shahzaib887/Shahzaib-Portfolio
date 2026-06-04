import SectionHeader from "@/components/SectionHeader";
import PageContainer from "@/components/PageContainer";
import Footer from "@/sections/Footer";

export const metadata = {
  title: "Services | Shahzaib",
  description: "CMS development and support services for WordPress, Webflow, Wix, Adobe Experience Manager, and custom CMS projects.",
};

export default function ServicesPage() {
  const services = [
    {
      icon: "🧩",
      title: "CMS Development",
      description: "I build and customize websites on WordPress and other CMS platforms based on project requirements.",
      features: ["WordPress", "Webflow", "Wix", "Adobe Experience Manager"],
    },
    {
      icon: "🎨",
      title: "Theme Customization",
      description: "I create and modify themes to match brand identity, layout goals, and content structure.",
      features: ["Theme setup", "Layout adjustments", "Custom templates", "Brand consistency"],
    },
    {
      icon: "🔌",
      title: "Plugin Support",
      description: "I support plugin-related work to extend functionality and improve site behavior.",
      features: ["Plugin configuration", "Troubleshooting", "Compatibility checks", "Feature extensions"],
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description: "I make sure websites adapt properly to desktop, tablet, and mobile screens.",
      features: ["Mobile-first layouts", "Cross-device testing", "Flexible grids", "Touch-friendly UX"],
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description: "I improve speed, structure, and usability to create smoother browsing experiences.",
      features: ["Fast loading", "Code refinement", "Asset optimization", "Performance checks"],
    },
    {
      icon: "🛠️",
      title: "Maintenance and Support",
      description: "I provide ongoing updates, troubleshooting, and content-related support for CMS-based websites.",
      features: ["Site updates", "Issue resolution", "Content support", "Security checks"],
    },
  ];

  return (
    <PageContainer>
      {/* Hero Section */}
      <section className="w-full bg-black pt-32 md:pt-40 pb-24 md:pb-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="What I Offer"
            title="Services"
            description="Services focused on CMS development, customization, and website reliability across WordPress and other platforms."
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="group p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500"
              >
                {/* Icon */}
                <div className="text-4xl mb-4">{service.icon}</div>

                {/* Title */}
                <h3 className="font-['c'] text-white text-xl md:text-2xl tracking-tight mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="font-['Inter-regular'] text-white/40 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, j) => (
                    <li key={j} className="font-['Inter-regular'] text-white/30 text-xs flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-white/40" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-['a'] text-white text-3xl md:text-4xl tracking-tight mb-16">
            My Process
          </h2>

          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your goals, target audience, and project requirements in detail.",
              },
              {
                step: "02",
                title: "Strategy",
                description: "Developing a comprehensive strategy and roadmap tailored to your business needs.",
              },
              {
                step: "03",
                title: "Design & Development",
                description: "Creating beautiful designs and building scalable, performant solutions.",
              },
              {
                step: "04",
                title: "Testing & Launch",
                description: "Thorough testing, optimization, and smooth deployment to production.",
              },
              {
                step: "05",
                title: "Support & Maintenance",
                description: "Ongoing support, updates, and optimization after launch to ensure success.",
              },
            ].map((process, i) => (
              <div key={i} className="flex gap-6 md:gap-12">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 flex items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.02]">
                    <span className="font-['c'] text-white text-lg">{process.step}</span>
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <h3 className="font-['c'] text-white text-xl md:text-2xl tracking-tight mb-2">
                    {process.title}
                  </h3>
                  <p className="font-['Inter-regular'] text-white/40 text-sm md:text-base leading-relaxed">
                    {process.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  );
}
