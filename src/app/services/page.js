import SectionHeader from "@/components/SectionHeader";
import PageContainer from "@/components/PageContainer";
import Footer from "@/sections/Footer";

export const metadata = {
  title: "Services | Shahzaib",
  description: "Services I offer including web development, design, and digital solutions.",
};

export default function ServicesPage() {
  const services = [
    {
      icon: "🚀",
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies. Responsive, fast, and SEO-optimized.",
      features: ["WordPress Development", "Custom CMS", "E-Commerce Stores", "Web Applications"],
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Beautiful and intuitive interface designs that users love. From wireframes to high-fidelity prototypes.",
      features: ["Wireframing", "Prototyping", "Design Systems", "Responsive Design"],
    },
    {
      icon: "🛍️",
      title: "E-Commerce Solutions",
      description: "Complete e-commerce setup and optimization. Shopify, WordPress WooCommerce, and custom solutions.",
      features: ["Shopify Store Setup", "Product Optimization", "Payment Integration", "Conversion Optimization"],
    },
    {
      icon: "📸",
      title: "Photography",
      description: "Professional product and lifestyle photography that showcases your brand beautifully.",
      features: ["Product Photography", "Lifestyle Shots", "Photo Retouching", "Photography Direction"],
    },
    {
      icon: "🎯",
      title: "Brand Strategy",
      description: "Comprehensive branding solutions from concept to execution. Build a strong, memorable brand identity.",
      features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Brand Messaging"],
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description: "Speed up your website and improve user experience. Technical SEO and performance audits.",
      features: ["Speed Optimization", "SEO Audit", "Core Web Vitals", "Analytics Setup"],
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
            description="A comprehensive range of digital services to help your business grow and succeed online."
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
