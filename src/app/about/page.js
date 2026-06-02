import SectionHeader from "@/components/SectionHeader";
import PageContainer from "@/components/PageContainer";
import PrimaryButton from "@/components/PrimaryButton";
import Footer from "@/sections/Footer";

export const metadata = {
  title: "About | Shahzaib",
  description: "Learn more about my background, skills, and expertise as a developer.",
};

export default function AboutPage() {
  return (
    <PageContainer>
      {/* Hero Section */}
      <section className="w-full bg-black pt-32 md:pt-40 pb-24 md:pb-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="Get to Know Me"
            title="About Me"
            description="Developer, designer, and digital craftsman with a passion for creating meaningful experiences."
          />
        </div>
      </section>

      {/* Main About Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {/* Left Column */}
            <div>
              <h3 className="font-['a'] text-white text-2xl md:text-3xl tracking-tight mb-6">
                Who I Am
              </h3>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-6">
                I'm a passionate CMS Developer and designer with expertise in building, customizing, and managing websites using modern technologies. With a keen eye for design and a deep understanding of user experience, I create digital solutions that blend functionality with stunning visual design.
              </p>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-6">
                I specialize in WordPress, Shopify, and custom CMS solutions. Every project I work on is crafted with meticulous attention to detail and a focus on delivering results that exceed expectations.
              </p>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed">
                Beyond development, I'm also passionate about photography and UI design, which allows me to bring a holistic perspective to every project I undertake.
              </p>
            </div>

            {/* Right Column - Stats */}
            <div className="flex flex-col justify-center">
              <div className="space-y-8">
                {[
                  { value: "50+", label: "Projects Completed" },
                  { value: "5+", label: "Years Experience" },
                  { value: "100%", label: "Client Satisfaction" },
                  { value: "24/7", label: "Support Available" },
                ].map((stat, i) => (
                  <div key={i} className="border-l-2 border-white/20 pl-6">
                    <div className="font-['c'] text-white text-4xl md:text-5xl tracking-tight">
                      {stat.value}
                    </div>
                    <div className="font-['Inter-regular'] text-white/40 text-sm tracking-wide mt-2">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <h3 className="font-['a'] text-white text-3xl md:text-4xl tracking-tight mb-16">
            Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {[
              {
                title: "Quality First",
                description: "I believe in delivering only the best quality work. Every line of code, every design element is carefully crafted.",
              },
              {
                title: "Client Focused",
                description: "Your success is my success. I work closely with clients to understand their vision and bring it to life.",
              },
              {
                title: "Innovation",
                description: "I stay updated with the latest trends and technologies to ensure your projects are modern and future-proof.",
              },
              {
                title: "Transparency",
                description: "Clear communication is key. I keep you informed every step of the way and explain technical concepts simply.",
              },
            ].map((value, i) => (
              <div
                key={i}
                className="p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500"
              >
                <h4 className="font-['c'] text-white text-xl tracking-tight mb-3">
                  {value.title}
                </h4>
                <p className="font-['Inter-regular'] text-white/40 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-['a'] text-white text-3xl md:text-4xl tracking-tight mb-6">
            Let's Create Something Great
          </h3>
          <p className="font-['Inter-regular'] text-white/40 text-base md:text-lg mb-10">
            Whether you have a project in mind or just want to discuss ideas, I'd love to hear from you.
          </p>
          <PrimaryButton href="/contact">Get In Touch</PrimaryButton>
        </div>
      </section>

      <Footer />
    </PageContainer>
  );
}
