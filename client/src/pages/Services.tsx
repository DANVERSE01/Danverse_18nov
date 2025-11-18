import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { APP_LOGO, APP_TITLE } from "@/const";
import { useLocation } from "wouter";

export default function Services() {
  const [, navigate] = useLocation();

  const services = [
    {
      title: "Visual Production & Creative",
      description: "Surreal, cinematic media production including video, images, and AI-generated visual storytelling.",
      icon: "🎬",
    },
    {
      title: "Identity & Branding",
      description: "Comprehensive visual identity systems including logos, brand guidelines, and moodboards.",
      icon: "✨",
    },
    {
      title: "Digital Marketing",
      description: "Strategic advertising campaigns from concept development to full execution and optimization.",
      icon: "📱",
    },
    {
      title: "AI Training & Consulting",
      description: "Expert training on advanced AI tools and strategic consulting for digital transformation.",
      icon: "🤖",
    },
    {
      title: "Cybersecurity",
      description: "Professional cybersecurity training and consulting in partnership with industry leaders.",
      icon: "🔒",
    },
    {
      title: "Strategic Consulting",
      description: "Personalized guidance on technology adoption, AI integration, and digital presence optimization.",
      icon: "💡",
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

      {/* Services Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <h1 className="text-5xl font-bold mb-6 neon-text-gradient text-center">Our Services</h1>
            <p className="text-xl text-foreground/80 text-center mb-16 max-w-2xl mx-auto">
            Comprehensive creative and technology solutions designed to elevate your brand and drive digital transformation.
            </p>
          </ScrollReveal>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ScrollReveal key={index} delay={index * 50}>
              <div
                className="p-8 bg-card border border-border rounded-lg hover-glow transition-all duration-300 card-hover"
              >
                <div className="text-5xl mb-4 scale-in">{service.icon}</div>
                <h3 className="text-2xl font-semibold mb-3 gradient-text">{service.title}</h3>
                <p className="text-foreground/80 leading-relaxed">{service.description}</p>
              </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA Section */}
          <ScrollReveal>
          <div className="mt-16 p-12 bg-secondary border border-border rounded-lg text-center">
            <h2 className="text-3xl font-bold mb-4 text-foreground">Ready to Get Started?</h2>
            <p className="text-lg text-foreground/80 mb-8">
              Let's discuss how DANVERSE can help transform your vision into reality.
            </p>
            <Button size="lg" className="neon-glow hover-glow bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold">
              Start for Free
            </Button>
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
