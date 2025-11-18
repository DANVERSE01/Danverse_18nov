import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { APP_LOGO, APP_TITLE } from "@/const";
import { useLocation } from "wouter";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [, navigate] = useLocation();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What services does DANVERSE offer?",
      answer: "DANVERSE provides comprehensive creative and technology services including visual production, branding, digital marketing, AI training, and cybersecurity consulting. We combine artistic excellence with cutting-edge AI technology to deliver innovative solutions.",
    },
    {
      question: "How does AI enhance your creative services?",
      answer: "We leverage advanced AI algorithms to generate unique visual content, streamline production workflows, and create surreal, cinematic productions that would be difficult or impossible to achieve through traditional methods alone.",
    },
    {
      question: "Who is DANVERSE best suited for?",
      answer: "DANVERSE works with startups, institutions, creators, professionals, and enterprises seeking integrated visual identity, innovative marketing campaigns, AI tool integration, or cybersecurity training.",
    },
    {
      question: "What is your typical project timeline?",
      answer: "Project timelines vary based on scope and complexity. We work with clients to establish realistic deadlines and maintain transparent communication throughout the project lifecycle.",
    },
    {
      question: "Do you offer consulting services?",
      answer: "Yes, we provide strategic consulting on artificial intelligence, technology adoption, digital presence optimization, and cybersecurity. Our experts guide clients through digital transformation.",
    },
    {
      question: "Can you help with brand identity from scratch?",
      answer: "Absolutely. We specialize in creating comprehensive visual identity systems including logos, brand guidelines, color palettes, typography, and complete branding strategies.",
    },
    {
      question: "How do you ensure quality in your productions?",
      answer: "We maintain the highest standards through artistic excellence, strategic partnerships with industry leaders, rigorous quality control processes, and continuous innovation in our creative approach.",
    },
    {
      question: "What is your pricing model?",
      answer: "We offer flexible pricing based on project scope, complexity, and requirements. We provide customized quotes after understanding your specific needs. Contact us to discuss your project.",
    },
    {
      question: "How can I get started with DANVERSE?",
      answer: "Simply click 'Start for Free' to begin. We'll discuss your vision, understand your goals, and create a tailored solution that meets your needs.",
    },
    {
      question: "Do you provide ongoing support?",
      answer: "Yes, we offer ongoing support and consultation to ensure your projects continue to deliver value. We're committed to long-term partnerships with our clients.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
            <img src={APP_LOGO} alt={APP_TITLE} className="w-8 h-8" />
            <span className="text-xl font-bold neon-text-gradient">{APP_TITLE}</span>
          </div>
          <div className="flex gap-4">
            <Button variant="ghost" onClick={() => navigate("/")}>Home</Button>
            <Button variant="ghost" onClick={() => navigate("/about")}>About</Button>
            <Button variant="ghost" onClick={() => navigate("/services")}>Services</Button>
            <Button variant="ghost" onClick={() => navigate("/features")}>Features</Button>
            <Button variant="ghost" onClick={() => navigate("/faq")}>FAQ</Button>
            <Button variant="ghost" onClick={() => navigate("/global-accounts")}>DANVERSE</Button>
          </div>
        </div>
      </nav>

      {/* FAQ Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h1 className="text-5xl font-bold mb-6 neon-text-gradient text-center">Frequently Asked Questions</h1>
            <p className="text-xl text-foreground/80 text-center mb-16">
              Find answers to common questions about DANVERSE services and how we can help your business.
            </p>
          </ScrollReveal>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <ScrollReveal key={index} delay={index * 30}>
                <div
                  className="border border-border rounded-lg bg-card overflow-hidden hover-glow transition-all duration-300"
                >
                  <button
                    onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                    className="w-full px-6 py-4 flex justify-between items-center hover:bg-secondary/50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-left gradient-text">{faq.question}</h3>
                    <ChevronDown
                      className={`w-5 h-5 text-accent transition-transform duration-300 ${
                        expandedIndex === index ? "transform rotate-180" : ""
                      }`}
                    />
                  </button>
                  {expandedIndex === index && (
                    <div className="px-6 py-4 border-t border-border bg-secondary/20">
                      <p className="text-foreground/80 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA Section */}
          <ScrollReveal>
            <div className="mt-16 p-12 bg-secondary border border-border rounded-lg text-center">
              <h2 className="text-3xl font-bold mb-4 gradient-text">Still Have Questions?</h2>
              <p className="text-lg text-foreground/80 mb-8">
                Get in touch with our team to discuss your specific needs.
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="lg" className="neon-glow hover-glow bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold">
                  Start for Free
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => window.location.href = "mailto:danverseai@outlook.com"}
                  className="neon-glow hover-glow px-8 py-3 rounded-lg font-semibold"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-foreground/60">
          <p>© 2025 DANVERSE. All rights reserved.</p>
          <div className="mt-4 flex justify-center gap-6">
            <a href="mailto:danverseai@outlook.com" className="hover:text-primary transition">Email</a>
            <a href="https://instagram.com/danverse.creative" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
