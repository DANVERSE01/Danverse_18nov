import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { APP_LOGO, APP_TITLE } from "@/const";
import { useLocation } from "wouter";

export default function GlobalAccounts() {
  const [, navigate] = useLocation();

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

      {/* Global Accounts Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <h1 className="text-5xl font-bold mb-6 neon-text-gradient text-center">Global Accounts</h1>
            <p className="text-xl text-foreground/80 text-center mb-16 max-w-2xl mx-auto">
              DANVERSE operates globally, serving clients across multiple regions and time zones.
            </p>
          </ScrollReveal>

          {/* Account Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <ScrollReveal delay={0}>
              <div className="p-8 bg-card border border-border rounded-lg hover-glow card-hover">
                <h3 className="text-2xl font-semibold mb-4 gradient-text">Primary Contact</h3>
                <div className="space-y-3">
                  <p className="text-foreground/80">
                    <strong>Email:</strong> <a href="mailto:danverseai@outlook.com" className="text-accent hover:underline">danverseai@outlook.com</a>
                  </p>
                  <p className="text-foreground/80">
                    <strong>Instagram:</strong> <a href="https://instagram.com/danverse.creative" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">@danverse.creative</a>
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={50}>
              <div className="p-8 bg-card border border-border rounded-lg hover-glow card-hover">
                <h3 className="text-2xl font-semibold mb-4 gradient-text">Global Presence</h3>
                <p className="text-foreground/80 mb-4">
                  We serve clients worldwide with a commitment to quality and innovation across all regions.
                </p>
                <p className="text-foreground/80">
                  Our team operates across multiple time zones to ensure responsive support and seamless collaboration.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Services Availability */}
          <ScrollReveal>
            <section className="mb-16 p-8 bg-secondary border border-border rounded-lg">
              <h2 className="text-3xl font-semibold mb-8 gradient-text">Services Available Globally</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <span className="text-accent text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Visual Production & Creative</h4>
                    <p className="text-foreground/70 text-sm">Available worldwide with remote collaboration</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Identity & Branding</h4>
                    <p className="text-foreground/70 text-sm">Global brand development and strategy</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Digital Marketing</h4>
                    <p className="text-foreground/70 text-sm">Multi-region campaign management</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Training & Consulting</h4>
                    <p className="text-foreground/70 text-sm">Online and on-site training programs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Cybersecurity</h4>
                    <p className="text-foreground/70 text-sm">International security consulting</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-accent text-xl">✓</span>
                  <div>
                    <h4 className="font-semibold text-foreground">Strategic Consulting</h4>
                    <p className="text-foreground/70 text-sm">Global digital transformation guidance</p>
                  </div>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* Time Zone Support */}
          <ScrollReveal>
            <section className="mb-16">
              <h2 className="text-3xl font-semibold mb-8 text-center text-primary">24/7 Support Across Time Zones</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-card border border-border rounded-lg text-center hover-glow">
                  <h4 className="text-xl font-semibold mb-2 text-accent">Americas</h4>
                  <p className="text-foreground/80">EST, CST, MST, PST</p>
                </div>
                <div className="p-6 bg-card border border-border rounded-lg text-center hover-glow">
                  <h4 className="text-xl font-semibold mb-2 text-accent">Europe & Africa</h4>
                  <p className="text-foreground/80">GMT, CET, EAT</p>
                </div>
                <div className="p-6 bg-card border border-border rounded-lg text-center hover-glow">
                  <h4 className="text-xl font-semibold mb-2 text-accent">Asia Pacific</h4>
                  <p className="text-foreground/80">IST, SGT, JST, AEST</p>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* CTA Section */}
          <ScrollReveal>
            <div className="p-12 bg-secondary border border-border rounded-lg text-center">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Connect with DANVERSE Today</h2>
              <p className="text-lg text-foreground/80 mb-8">
                No matter where you are, we're ready to help you achieve your creative and technology goals.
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
