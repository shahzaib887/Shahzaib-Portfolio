"use client";

import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import PageContainer from "@/components/PageContainer";
import Footer from "@/sections/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setStatus(""), 3000);
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus(""), 3000);
    }
  };

  return (
    <PageContainer>
      {/* Hero Section */}
      <section className="w-full bg-black pt-32 md:pt-40 pb-24 md:pb-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="Let’s Build Something Useful"
            title="Contact"
            description="Have a project in mind or need support with your website? I am available for CMS development, customization, maintenance, and performance-focused web work."
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="w-full bg-black py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mb-24">
            {/* Contact Info */}
            <div className="md:col-span-1">
              <h3 className="font-['c'] text-white text-2xl tracking-tight mb-8">
                Contact Info
              </h3>

              <div className="space-y-8">
                <div>
                  <p className="font-['Inter-regular'] text-white/40 text-xs tracking-widest uppercase mb-2">
                    Email
                  </p>
                  <a
                    href="mailto:shahzaibshazzo@gmail.com"
                    className="font-['Inter-regular'] text-white text-sm hover:text-white/80 transition-colors duration-300"
                  >
                    shahzaibshazzo@gmail.com
                  </a>
                </div>

                <div>
                  <p className="font-['Inter-regular'] text-white/40 text-xs tracking-widest uppercase mb-2">
                    Phone
                  </p>
                  <div className="space-y-2 text-sm">
                    <a
                      href="tel:+923242626476"
                      className="font-['Inter-regular'] text-white hover:text-white/80 transition-colors duration-300 block"
                    >
                      03242626476
                    </a>
                    <a
                      href="tel:+923702439736"
                      className="font-['Inter-regular'] text-white hover:text-white/80 transition-colors duration-300 block"
                    >
                      03702439736
                    </a>
                  </div>
                </div>

                <div>
                  <p className="font-['Inter-regular'] text-white/40 text-xs tracking-widest uppercase mb-2">
                    Location
                  </p>
                  <p className="font-['Inter-regular'] text-white text-sm">
                    Karachi, Pakistan
                  </p>
                </div>

                <div>
                  <p className="font-['Inter-regular'] text-white/40 text-xs tracking-widest uppercase mb-3">
                    LinkedIn
                  </p>
                  <a
                    href="https://www.linkedin.com/in/shahzaib-khan-08004032a"
                    target="_blank"
                    rel="noreferrer"
                    className="font-['Inter-regular'] text-white text-sm hover:text-white/80 transition-colors duration-300"
                  >
                    shahzaib-khan-08004032a
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="md:col-span-2 space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-['Inter-regular'] text-white/40 text-xs tracking-widest uppercase mb-3">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/[0.05] border border-white/[0.1] font-['Inter-regular'] text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/[0.3] transition-colors duration-300"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block font-['Inter-regular'] text-white/40 text-xs tracking-widest uppercase mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/[0.05] border border-white/[0.1] font-['Inter-regular'] text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/[0.3] transition-colors duration-300"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block font-['Inter-regular'] text-white/40 text-xs tracking-widest uppercase mb-3">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.05] border border-white/[0.1] font-['Inter-regular'] text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/[0.3] transition-colors duration-300"
                  placeholder="+92 (300) 123-4567"
                />
              </div>

              <div>
                <label className="block font-['Inter-regular'] text-white/40 text-xs tracking-widest uppercase mb-3">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.05] border border-white/[0.1] font-['Inter-regular'] text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/[0.3] transition-colors duration-300"
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label className="block font-['Inter-regular'] text-white/40 text-xs tracking-widest uppercase mb-3">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 rounded-lg bg-white/[0.05] border border-white/[0.1] font-['Inter-regular'] text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/[0.3] transition-colors duration-300 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full md:w-auto px-8 py-3.5 bg-white text-black font-['Inter'] text-sm tracking-wide rounded-full hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>

                {status === "success" && (
                  <p className="mt-3 font-['Inter-regular'] text-green-400 text-sm">
                    ✓ Message sent successfully! I'll get back to you soon.
                  </p>
                )}

                {status === "error" && (
                  <p className="mt-3 font-['Inter-regular'] text-red-400 text-sm">
                    ✗ Something went wrong. Please try again.
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Additional Contact Methods */}
          <div className="border-t border-white/[0.06] pt-16">
            <h3 className="font-['a'] text-white text-2xl md:text-3xl tracking-tight mb-12">
              Other Ways to Reach Me
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  icon: "💬",
                  title: "Phone Support",
                  description: "Quick questions and project coordination",
                  link: "tel:+923242626476",
                },
                {
                  icon: "📧",
                  title: "Email Me",
                  description: "For detailed project discussions",
                  link: "mailto:shahzaibshazzo@gmail.com",
                },
                {
                  icon: "🔗",
                  title: "LinkedIn",
                  description: "Connect for project updates and professional inquiries",
                  link: "https://www.linkedin.com/in/shahzaib-khan-08004032a",
                },
              ].map((method, i) => (
                <a
                  key={i}
                  href={method.link}
                  className="p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] transition-all duration-500 text-center"
                >
                  <div className="text-4xl mb-4">{method.icon}</div>
                  <h4 className="font-['c'] text-white text-lg tracking-tight mb-2">
                    {method.title}
                  </h4>
                  <p className="font-['Inter-regular'] text-white/40 text-sm">
                    {method.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </PageContainer>
  );
}
