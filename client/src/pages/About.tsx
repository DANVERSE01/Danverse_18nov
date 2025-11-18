import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { useLocation } from "wouter";

export default function About() {
  const { user, isAuthenticated } = useAuth();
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
          <div className="flex gap-4 items-center">
            <Button variant="ghost" onClick={() => navigate("/")}>Home</Button>
            <Button variant="ghost" onClick={() => navigate("/about")}>About</Button>
            <Button variant="ghost" onClick={() => navigate("/services")}>Services</Button>
            <Button variant="ghost" onClick={() => navigate("/features")}>Features</Button>
            <Button variant="ghost" onClick={() => navigate("/faq")}>FAQ</Button>
            <Button variant="ghost" onClick={() => navigate("/global-accounts")}>DANVERSE</Button>
            {isAuthenticated ? (
              <Button variant="outline" size="sm" className="neon-glow hover-glow">
                {user?.name || "Account"}
              </Button>
            ) : (
              <Button size="sm" onClick={() => window.location.href = getLoginUrl()} className="neon-glow hover-glow bg-primary text-primary-foreground">
                Sign In
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* About Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h1 className="text-5xl font-bold mb-6 neon-text-gradient">About DANVERSE</h1>
          </ScrollReveal>
          
          <div className="space-y-8">
            <ScrollReveal>
            <section>
              <h2 className="text-3xl font-semibold mb-4 gradient-text">Our Mission</h2>
              <p className="text-lg text-foreground/90 leading-relaxed">
                DANVERSE is dedicated to providing advanced and future-forward creative solutions powered by artificial intelligence. 
                We combine digital art, strategic consulting, and cutting-edge technology to help businesses and individuals excel in the digital age.
              </p>
            </section>
            </ScrollReveal>

            <ScrollReveal>
            <section>
              <h2 className="text-3xl font-semibold mb-4 gradient-text">What We Do</h2>
              <p className="text-lg text-foreground/90 leading-relaxed mb-4">
                We specialize in integrated solutions that transform your vision into reality:
              </p>
              <ul className="space-y-3 text-foreground/90">
                <li className="flex items-start gap-3">
                  <span className="text-accent">✦</span>
                  <span><strong>Visual Production & Creative:</strong> Surreal, cinematic media production including AI-generated visual storytelling</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent">✦</span>
                  <span><strong>Identity & Branding:</strong> Comprehensive visual identity and branding systems</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent">✦</span>
                  <span><strong>Digital Marketing:</strong> Strategic advertising campaigns from concept to execution</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent">✦</span>
                  <span><strong>Training & Consulting:</strong> Expert guidance on AI tools and digital transformation</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent">✦</span>
                  <span><strong>Cybersecurity:</strong> Professional training and consulting in partnership with leading firms</span>
                </li>
              </ul>
            </section>
            </ScrollReveal>

            <ScrollReveal>
            <section>
              <h2 className="text-3xl font-semibold mb-4 gradient-text">Why Choose Us</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-card border border-border rounded-lg hover-glow card-hover">
                  <h3 className="text-xl font-semibold mb-3 gradient-text">Artistic Excellence</h3>
                  <p className="text-foreground/80">We deliver cinematic, surreal productions that captivate and inspire.</p>
                </div>
                <div className="p-6 bg-card border border-border rounded-lg hover-glow card-hover">
                  <h3 className="text-xl font-semibold mb-3 gradient-text">Strategic Partnerships</h3>
                  <p className="text-foreground/80">We collaborate with industry leaders to ensure the highest standards.</p>
                </div>
                <div className="p-6 bg-card border border-border rounded-lg hover-glow card-hover">
                  <h3 className="text-xl font-semibold mb-3 gradient-text">AI-Powered Innovation</h3>
                  <p className="text-foreground/80">We leverage cutting-edge AI technology to create unique solutions.</p>
                </div>
                <div className="p-6 bg-card border border-border rounded-lg hover-glow card-hover">
                  <h3 className="text-xl font-semibold mb-3 gradient-text">Trusted Expertise</h3>
                  <p className="text-foreground/80">Our team brings years of experience in creative and tech services.</p>
                </div>
              </div>
            </section>
            </ScrollReveal>

            <ScrollReveal>
            <section className="text-center py-8">
              <h2 className="text-3xl font-semibold mb-6 gradient-text">Ready to Transform Your Vision?</h2>
              <Button size="lg" className="neon-glow hover-glow bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold">
                Start for Free
              </Button>
            </section>
            </ScrollReveal>
          </div>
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
