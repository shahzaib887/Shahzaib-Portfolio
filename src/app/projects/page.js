import SectionHeader from "@/components/SectionHeader";
import PageContainer from "@/components/PageContainer";
import OutlineButton from "@/components/OutlineButton";
import Footer from "@/sections/Footer";

export const metadata = {
  title: "Projects | Shahzaib",
  description: "Explore my latest projects and case studies.",
};

const projects = [
  {
    id: 1,
    category: "E-Commerce",
    title: "Luxury Fashion Store",
    desc: "Complete redesign and optimization of a Shopify store with custom theme development, product photography integration, and conversion optimization strategies.",
    image: "https://i.pinimg.com/736x/dc/5f/c6/dc5fc6a1b01f06e6e2be38d5a345136d.jpg",
    tags: ["Shopify", "E-Commerce", "UI/UX"],
    link: "#",
  },
  {
    id: 2,
    category: "Web Development",
    title: "SaaS Platform",
    desc: "Built a modern SaaS platform with custom WordPress theme, user management system, and integrated payment processing.",
    image: "https://i.pinimg.com/1200x/c0/c0/09/c0c009cf166c59996310c17c5646eda8.jpg",
    tags: ["WordPress", "Custom Development", "Payment Integration"],
    link: "#",
  },
  {
    id: 3,
    category: "Brand Design",
    title: "Digital Agency Rebrand",
    desc: "Complete brand identity redesign including logo, color palette, typography system, and website overhaul.",
    image: "https://i.pinimg.com/1200x/f3/12/ee/f312eeb711678de7bede2ac730a741e8.jpg",
    tags: ["Branding", "Web Design", "Identity"],
    link: "#",
  },
  {
    id: 4,
    category: "Mobile App",
    title: "Fitness Tracking App",
    desc: "UI/UX design for a mobile app focused on fitness tracking with beautiful data visualization and intuitive navigation.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    tags: ["Mobile App", "UI/UX", "Design System"],
    link: "#",
  },
  {
    id: 5,
    category: "WordPress",
    title: "Corporate Website",
    desc: "Built a scalable WordPress site for a corporate client with custom post types, advanced search functionality, and SEO optimization.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=600&fit=crop",
    tags: ["WordPress", "Corporate", "SEO"],
    link: "#",
  },
  {
    id: 6,
    category: "Photography",
    title: "Product Photography Suite",
    desc: "Professional product photography and retouching for an e-commerce brand, featuring lifestyle and studio shots.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop",
    tags: ["Photography", "Product Shoots", "Retouching"],
    link: "#",
  },
];

export default function ProjectsPage() {
  return (
    <PageContainer>
      {/* Hero Section */}
      <section className="w-full bg-black pt-32 md:pt-40 pb-24 md:pb-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="Recent Work"
            title="My Projects"
            description="A selection of recent projects showcasing my skills in web development, design, and digital strategy."
          />
        </div>
      </section>

      {/* Projects Grid */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <a
                key={project.id}
                href={project.link}
                className="group relative w-full aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden"
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8">
                  <span className="inline-block font-['Inter-regular'] text-[#fff]/50 text-[10px] tracking-wide mb-3 px-3 py-1 border border-white/20 rounded-full">
                    {project.category}
                  </span>
                  <h3 className="font-['c'] text-white text-2xl md:text-3xl tracking-tight mb-2">
                    {project.title}
                  </h3>
                  <p className="font-['Inter-regular'] text-white/50 text-xs md:text-sm leading-relaxed hidden md:block">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-4">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="font-['Inter-regular'] text-white/30 text-[10px] tracking-wide">
                        {i < project.tags.length - 1 ? `${tag} ·` : tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* More Projects CTA */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-['a'] text-white text-3xl md:text-4xl tracking-tight mb-6">
            Interested in seeing more?
          </h3>
          <p className="font-['Inter-regular'] text-white/40 text-base md:text-lg mb-10">
            I have many more projects in my portfolio. Let me know if you'd like to discuss a specific type of project or industry.
          </p>
          <OutlineButton href="/contact">View More or Inquire</OutlineButton>
        </div>
      </section>

      <Footer />
    </PageContainer>
  );
}
