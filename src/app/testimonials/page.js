import SectionHeader from "@/components/SectionHeader";
import PageContainer from "@/components/PageContainer";
import Footer from "@/sections/Footer";

export const metadata = {
  title: "Testimonials | Shahzaib",
  description: "What my clients and colleagues say about working with me.",
};

export default function TestimonialsPage() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, Fashion Boutique",
      company: "Luxury Fashion Co.",
      image: "https://i.pravatar.cc/150?img=1",
      text: "Shahzaib completely transformed our online presence. His Shopify store redesign increased our conversion rate by 45%. The level of attention to detail and professionalism was outstanding.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Marketing Director",
      company: "Tech Startup Inc.",
      image: "https://i.pravatar.cc/150?img=2",
      text: "Working with Shahzaib was a game-changer. He didn't just build us a website, he built us a digital business. His strategic approach and technical expertise are exceptional.",
      rating: 5,
    },
    {
      name: "Emma Wilson",
      role: "Founder",
      company: "Digital Agency",
      image: "https://i.pravatar.cc/150?img=3",
      text: "As a fellow designer, I can appreciate Shahzaib's eye for detail and his ability to translate complex ideas into beautiful, functional designs. Highly recommended!",
      rating: 5,
    },
    {
      name: "David Rodriguez",
      role: "Product Manager",
      company: "SaaS Platform",
      image: "https://i.pravatar.cc/150?img=4",
      text: "Shahzaib's development skills are top-notch. He delivered our project on time, within budget, and the code quality is impeccable. Communication throughout was excellent.",
      rating: 5,
    },
    {
      name: "Lisa Anderson",
      role: "Brand Manager",
      company: "Luxury Brand",
      image: "https://i.pravatar.cc/150?img=5",
      text: "The photography work and branding strategy Shahzaib provided elevated our brand completely. It's clear he understands both the artistic and business sides of design.",
      rating: 5,
    },
    {
      name: "James Thompson",
      role: "E-Commerce Manager",
      company: "Online Retail",
      image: "https://i.pravatar.cc/150?img=6",
      text: "Best decision we made was hiring Shahzaib for our e-commerce overhaul. Sales have increased significantly, and the store now runs smoothly. Professional and reliable!",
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
            description="What my clients and colleagues have to say about working together."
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
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-lg">
                      ⭐
                    </span>
                  ))}
                </div>

                {/* Quote */}
                <p className="font-['Inter-regular'] text-white/60 text-sm leading-relaxed mb-6 flex-1">
                  "{testimonial.text}"
                </p>

                {/* Author */}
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

      {/* Stats Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: "98%", label: "Client Satisfaction" },
              { value: "50+", label: "Happy Clients" },
              { value: "100+", label: "Projects Delivered" },
              { value: "5★", label: "Average Rating" },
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

      {/* CTA Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-['a'] text-white text-3xl md:text-4xl tracking-tight mb-6">
            Ready to Work Together?
          </h3>
          <p className="font-['Inter-regular'] text-white/40 text-base md:text-lg mb-10">
            I'd love to hear about your project and discuss how I can help bring it to life.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Start Your Project
          </a>
        </div>
      </section>

      <Footer />
    </PageContainer>
  );
}
