import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { APP_LOGO, APP_TITLE } from "@/const";
import { useLocation } from "wouter";

export default function Features() {
  const [, navigate] = useLocation();

  const features = [
    {
      title: "AI-Powered Creativity",
      description: "Leverage advanced AI algorithms to generate unique, surreal visual content that stands out.",
    },
    {
      title: "Cinematic Production",
      description: "Professional-grade video and image production with cinematic aesthetics and storytelling.",
    },
    {
      title: "Brand Transformation",
      description: "Complete visual identity overhaul with cohesive branding systems and guidelines.",
    },
    {
      title: "Strategic Campaigns",
      description: "Data-driven digital marketing campaigns designed to maximize engagement and ROI.",
    },
    {
      title: "Expert Consulting",
      description: "Personalized guidance from industry experts on technology adoption and digital strategy.",
    },
    {
      title: "Secure Solutions",
      description: "Enterprise-grade security practices integrated into all our services and solutions.",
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

      {/* Features Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <h1 className="text-5xl font-bold mb-6 neon-text-gradient text-center">Key Features</h1>
            <p className="text-xl text-foreground/80 text-center mb-16 max-w-2xl mx-auto">
              Discover what makes DANVERSE the premier choice for advanced creative and technology services.
            </p>
          </ScrollReveal>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {features.map((feature, index) => (
              <ScrollReveal key={index} delay={index * 50}>
                <div
                  className="p-8 bg-card border border-border rounded-lg hover-glow transition-all duration-300 card-hover"
                >
                  <h3 className="text-2xl font-semibold mb-3 gradient-text">{feature.title}</h3>
                  <p className="text-foreground/80 leading-relaxed">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Why DANVERSE */}
          <ScrollReveal>
            <section className="py-12 px-8 bg-secondary border border-border rounded-lg mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center text-primary">Why DANVERSE Stands Out</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-5xl mb-4 text-accent">🎨</div>
                  <h3 className="text-xl font-semibold mb-2">Artistic Excellence</h3>
                  <p className="text-foreground/80">Delivering visually stunning, surreal productions that captivate audiences.</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl mb-4 text-accent">⚡</div>
                  <h3 className="text-xl font-semibold mb-2">Cutting-Edge Technology</h3>
                  <p className="text-foreground/80">Utilizing the latest AI and creative tools to push boundaries.</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl mb-4 text-accent">🤝</div>
                  <h3 className="text-xl font-semibold mb-2">Strategic Partnerships</h3>
                  <p className="text-foreground/80">Collaborating with industry leaders to ensure premium quality.</p>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* CTA */}
          <ScrollReveal>
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6 text-foreground">Experience the DANVERSE Difference</h2>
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
