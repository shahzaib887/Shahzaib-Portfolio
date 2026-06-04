import SectionHeader from "@/components/SectionHeader";
import PageContainer from "@/components/PageContainer";
import Footer from "@/sections/Footer";

export const metadata = {
  title: "Testimonials | Shahzaib",
  description: "Feedback from clients and collaborators on CMS and website work.",
};

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "Ayesha Khan",
      role: "Project Lead",
      company: "Publishing Team",
      image: "https://i.pravatar.cc/150?img=1",
      text: "Shahzaib handled our CMS migration carefully and made the site easier to update. His work improved our editorial workflow and site stability.",
      rating: 5,
    },
    {
      name: "Omar Sheikh",
      role: "Marketing Coordinator",
      company: "Marketing Group",
      image: "https://i.pravatar.cc/150?img=2",
      text: "He quickly understood our needs and delivered a clean, fast website that behaves well on every device. Communication was clear and professional.",
      rating: 5,
    },
    {
      name: "Sara Malik",
      role: "Operations Manager",
      company: "Service Company",
      image: "https://i.pravatar.cc/150?img=3",
      text: "The site maintenance and plugin support made a big difference. We now have a more stable site and a reliable developer to call when needed.",
      rating: 5,
    },
  ];

  return (
    <PageContainer>
      {/* Hero Section */}
      <section className="w-full bg-black pt-32 md:pt-40 pb-24 md:pb-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="Client Feedback"
            title="Testimonials"
            description="What clients and collaborators say about working together on CMS and web development projects."
          />
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, i) => (
              <div
                key={i}
                className="p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500 flex flex-col"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-lg">
                      ⭐
                    </span>
                  ))}
                </div>
                <p className="font-['Inter-regular'] text-white/60 text-sm leading-relaxed mb-6 flex-1">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3 pt-6 border-t border-white/[0.06]">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <h4 className="font-['c'] text-white text-sm tracking-tight">
                      {testimonial.name}
                    </h4>
                    <p className="font-['Inter-regular'] text-white/40 text-xs">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-['a'] text-white text-3xl md:text-4xl tracking-tight mb-6">
            Ready to discuss your website?
          </h3>
          <p className="font-['Inter-regular'] text-white/40 text-base md:text-lg mb-10">
            If you need CMS development, customization, or ongoing support, I’m available to help.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Contact Me
          </a>
        </div>
      </section>

      <Footer />
    </PageContainer>
  );
}
