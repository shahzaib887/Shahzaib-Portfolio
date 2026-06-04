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
            label="About Me"
            title="About Me"
            description="I am a CMS Developer with hands-on experience in building, customizing, and maintaining websites using WordPress and other CMS platforms."
          />
        </div>
      </section>

      {/* Main About Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <h3 className="font-['a'] text-white text-3xl md:text-4xl tracking-tight mb-6">
                Practical Web Development for Real Business Needs
              </h3>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-6">
                I am a passionate CMS Developer with hands-on experience in building, customizing, and maintaining websites using WordPress and other CMS platforms. I enjoy turning ideas into practical, user-friendly websites that are easy to manage and built for real business needs.
              </p>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed mb-6">
                Over the years, I have worked with teams across different environments, including international companies, where I focused on responsive layouts, custom development, performance improvements, and reliable site maintenance.
              </p>
              <p className="font-['Inter-regular'] text-white/60 text-base md:text-lg leading-relaxed">
                I value clean execution, clear communication, and work that creates a better user experience.
              </p>
            </div>

            <div>
              <h4 className="font-['a'] text-white text-2xl md:text-3xl tracking-tight mb-6">
                My Approach
              </h4>
              <p className="font-['Inter-regular'] text-white/50 text-base md:text-lg leading-relaxed">
                I keep development simple, structured, and dependable. My goal is not only to make a website look good, but also to make sure it performs well, loads efficiently, and stays easy to manage over time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  );
}
