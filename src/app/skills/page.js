import SectionHeader from "@/components/SectionHeader";
import PageContainer from "@/components/PageContainer";
import Footer from "@/sections/Footer";

export const metadata = {
  title: "Skills | Shahzaib",
  description: "My technical skills and expertise.",
};

export default function SkillsPage() {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: [
        "HTML5 & CSS3",
        "JavaScript (ES6+)",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Responsive Design",
        "Web Performance",
      ],
    },
    {
      category: "CMS & Platforms",
      skills: [
        "WordPress",
        "Shopify",
        "WooCommerce",
        "Custom CMS Development",
        "Theme Development",
        "Plugin Development",
      ],
    },
    {
      category: "Design & UX",
      skills: [
        "UI/UX Design",
        "Figma",
        "Adobe XD",
        "Prototyping",
        "Design Systems",
        "User Research",
        "Wireframing",
      ],
    },
    {
      category: "Backend & Tools",
      skills: [
        "Node.js",
        "PHP",
        "Database Design",
        "API Development",
        "Git & GitHub",
        "Vercel & Deployment",
        "SEO Optimization",
      ],
    },
    {
      category: "Photography",
      skills: [
        "Product Photography",
        "Lighting & Composition",
        "Photo Retouching",
        "Lightroom & Photoshop",
        "Studio Setup",
        "Lifestyle Photography",
      ],
    },
    {
      category: "Business Skills",
      skills: [
        "Project Management",
        "Client Communication",
        "Problem Solving",
        "Attention to Detail",
        "Time Management",
        "Strategic Thinking",
      ],
    },
  ];

  return (
    <PageContainer>
      {/* Hero Section */}
      <section className="w-full bg-black pt-32 md:pt-40 pb-24 md:pb-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="Technical & Creative"
            title="My Skills"
            description="A comprehensive overview of my technical expertise and professional capabilities."
          />
        </div>
      </section>

      {/* Skills Grid */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {skillCategories.map((cat, i) => (
              <div
                key={i}
                className="p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-500"
              >
                <h3 className="font-['c'] text-white text-lg md:text-xl tracking-tight mb-6">
                  {cat.category}
                </h3>
                <div className="space-y-3">
                  {cat.skills.map((skill, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-white/30" />
                      <span className="font-['Inter-regular'] text-white/60 text-sm">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proficiency Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-['a'] text-white text-3xl md:text-4xl tracking-tight mb-16">
            Proficiency Levels
          </h2>

          <div className="space-y-8">
            {[
              { skill: "Web Development & React", level: "Advanced", percentage: 95 },
              { skill: "UI/UX Design", level: "Advanced", percentage: 90 },
              { skill: "WordPress & CMS", level: "Expert", percentage: 98 },
              { skill: "E-Commerce Development", level: "Advanced", percentage: 92 },
              { skill: "Product Photography", level: "Professional", percentage: 88 },
              { skill: "Branding & Strategy", level: "Intermediate", percentage: 85 },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-['c'] text-white text-lg">
                    {item.skill}
                  </h4>
                  <span className="font-['Inter-regular'] text-white/40 text-sm">
                    {item.level}
                  </span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-white/60 to-white/40 rounded-full transition-all duration-1000"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-['a'] text-white text-3xl md:text-4xl tracking-tight mb-16">
            Certifications & Education
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "WordPress Advanced Developer",
                issuer: "WordPress Certification Program",
                year: "2023",
              },
              {
                title: "UI/UX Design Fundamentals",
                issuer: "Nielsen Norman Group",
                year: "2023",
              },
              {
                title: "E-Commerce Mastery",
                issuer: "Shopify Academy",
                year: "2022",
              },
              {
                title: "Full Stack Web Development",
                issuer: "Udacity",
                year: "2021",
              },
              {
                title: "Bachelor's Degree in Computer Science",
                issuer: "University of Technology",
                year: "2020",
              },
              {
                title: "Professional Photography Certificate",
                issuer: "Photography Institute",
                year: "2021",
              },
            ].map((cert, i) => (
              <div key={i} className="p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
                <h3 className="font-['c'] text-white text-lg tracking-tight mb-2">
                  {cert.title}
                </h3>
                <p className="font-['Inter-regular'] text-white/40 text-sm mb-3">
                  {cert.issuer}
                </p>
                <span className="font-['Inter-regular'] text-white/20 text-xs tracking-wide">
                  {cert.year}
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
