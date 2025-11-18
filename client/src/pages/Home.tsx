import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ScrollReveal";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

export default function Home() {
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

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background opacity-50"></div>
        
        {/* Animated grid background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(112,192,255,0.05)_25%,rgba(112,192,255,0.05)_26%,transparent_27%,transparent_74%,rgba(112,192,255,0.05)_75%,rgba(112,192,255,0.05)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(112,192,255,0.05)_25%,rgba(112,192,255,0.05)_26%,transparent_27%,transparent_74%,rgba(112,192,255,0.05)_75%,rgba(112,192,255,0.05)_76%,transparent_77%,transparent)] bg-[length:50px_50px]"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <ScrollReveal className="max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 neon-text-gradient leading-tight">
              Advanced Creative Solutions Powered by AI
            </h1>
            
            <p className="text-xl md:text-2xl text-foreground/80 mb-12 leading-relaxed max-w-3xl mx-auto">
              Transform your vision into reality with DANVERSE. We combine artistic excellence, cutting-edge AI technology, and strategic expertise to deliver extraordinary results.
            </p>

            <div className="flex gap-4 justify-center mb-16 flex-wrap">
              <Button
                size="lg"
                className="neon-glow hover-glow bg-primary text-primary-foreground px-8 py-6 rounded-lg font-semibold text-lg flex items-center gap-2 transition-all duration-300"
              >
                Start for Free <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate("/about")}
                className="neon-glow hover-glow px-8 py-6 rounded-lg font-semibold text-lg transition-all duration-300"
              >
                Learn More
              </Button>
            </div>

            {/* Social Proof */}
            <div className="text-foreground/60 text-sm">
              <p>Trusted by startups, institutions, and creative professionals worldwide</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-center mb-16 neon-text-gradient">Our Services</h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { icon: "🎬", title: "Visual Production", desc: "Surreal, cinematic media production with AI-generated storytelling" },
              { icon: "✨", title: "Branding", desc: "Complete visual identity systems and brand strategy" },
              { icon: "📱", title: "Digital Marketing", desc: "Strategic campaigns from concept to execution" },
              { icon: "🤖", title: "AI Training", desc: "Expert guidance on AI tools and integration" },
              { icon: "🔒", title: "Cybersecurity", desc: "Professional security training and consulting" },
              { icon: "💡", title: "Consulting", desc: "Strategic guidance on digital transformation" },
            ].map((service, index) => (
              <ScrollReveal key={index} delay={index * 50}>
                <div className="p-8 bg-card border border-border rounded-lg hover-glow transition-all duration-300">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 text-primary">{service.title}</h3>
                  <p className="text-foreground/80">{service.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why DANVERSE */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-center mb-16 neon-text-gradient">Why Choose DANVERSE</h2>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🎨", title: "Artistic Excellence", desc: "We deliver visually stunning, surreal productions that captivate audiences and stand out from the competition." },
              { icon: "⚡", title: "AI-Powered Innovation", desc: "Leverage cutting-edge AI technology to create unique, innovative solutions that push creative boundaries." },
              { icon: "🤝", title: "Strategic Partnerships", desc: "We collaborate with industry leaders to ensure premium quality and access to the best resources." },
            ].map((item, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="p-8 bg-card border border-border rounded-lg hover-glow">
                  <div className="text-5xl mb-4 text-accent">{item.icon}</div>
                  <h3 className="text-2xl font-semibold mb-3 text-primary">{item.title}</h3>
                  <p className="text-foreground/80">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4 text-center max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-bold mb-6 text-foreground">Ready to Transform Your Vision?</h2>
            <p className="text-xl text-foreground/80 mb-12">
              Join startups, institutions, and creative professionals who are already leveraging DANVERSE to achieve extraordinary results.
            </p>
            <Button
              size="lg"
              className="neon-glow hover-glow bg-primary text-primary-foreground px-10 py-6 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2"
            >
              Start for Free <ArrowRight className="w-5 h-5" />
            </Button>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={APP_LOGO} alt={APP_TITLE} className="w-6 h-6" />
                <span className="font-bold text-lg">{APP_TITLE}</span>
              </div>
              <p className="text-foreground/60 text-sm">Advanced Creative and Tech Services</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-primary">Navigation</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><button onClick={() => navigate("/")} className="hover:text-primary transition">Home</button></li>
                <li><button onClick={() => navigate("/about")} className="hover:text-primary transition">About</button></li>
                <li><button onClick={() => navigate("/services")} className="hover:text-primary transition">Services</button></li>
                <li><button onClick={() => navigate("/features")} className="hover:text-primary transition">Features</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-primary">Resources</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><button onClick={() => navigate("/faq")} className="hover:text-primary transition">FAQ</button></li>
                <li><button onClick={() => navigate("/global-accounts")} className="hover:text-primary transition">Global Accounts</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-primary">Contact</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="mailto:danverseai@outlook.com" className="hover:text-primary transition">Email</a></li>
                <li><a href="https://instagram.com/danverse.creative" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">Instagram</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-foreground/60 text-sm">
            <p>© 2025 DANVERSE. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
