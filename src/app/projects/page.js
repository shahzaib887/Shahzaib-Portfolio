import SectionHeader from "@/components/SectionHeader";
import PageContainer from "@/components/PageContainer";
import OutlineButton from "@/components/OutlineButton";
import Footer from "@/sections/Footer";

export const metadata = {
  title: "Projects | Shahzaib",
  description: "Examples of CMS and website projects focused on WordPress, Webflow, Wix, Adobe Experience Manager, and maintenance work.",
};

const projects = [
  {
    id: 1,
    category: "WordPress",
    title: "WordPress Site Build",
    desc: "Built a WordPress website with custom templates and a streamlined content workflow.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop",
    tags: ["WordPress", "Custom Theme", "CMS"],
    link: "#",
  },
  {
    id: 2,
    category: "Webflow",
    title: "Webflow Landing Page",
    desc: "Created a responsive Webflow page designed for easy updates and fast delivery.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop",
    tags: ["Webflow", "Responsive", "Content"],
    link: "#",
  },
  {
    id: 3,
    category: "Wix",
    title: "Wix Business Website",
    desc: "Delivered a clean business site on Wix with a polished layout and mobile-ready design.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop",
    tags: ["Wix", "Layout", "Mobile-Friendly"],
    link: "#",
  },
  {
    id: 4,
    category: "AEM",
    title: "AEM Page Integration",
    desc: "Implemented Adobe Experience Manager components and page structure for a reliable editorial workflow.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&h=600&fit=crop",
    tags: ["AEM", "Editorial", "CMS"],
    link: "#",
  },
  {
    id: 5,
    category: "Maintenance",
    title: "CMS Support Package",
    desc: "Provided ongoing updates, plugin fixes, and performance tuning for a live website.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop",
    tags: ["Support", "Updates", "Performance"],
    link: "#",
  },
  {
    id: 6,
    category: "Custom CMS",
    title: "Custom CMS Development",
    desc: "Built a custom content management environment tailored to the client’s publishing process.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=600&fit=crop",
    tags: ["Custom CMS", "Workflow", "Maintenance"],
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
            description="A selection of CMS and website projects that reflect practical development, custom content workflows, and reliable site builds."
          />
        </div>
      </section>

      {/* Projects Grid */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <a
                key={project.id}
                href={project.link}
                className="group relative w-full aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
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
            I work across WordPress, Webflow, Wix, Adobe Experience Manager, and custom CMS projects. Reach out to discuss your next site.
          </p>
          <OutlineButton href="/contact">View More or Inquire</OutlineButton>
        </div>
      </section>

      <Footer />
    </PageContainer>
  );
}

