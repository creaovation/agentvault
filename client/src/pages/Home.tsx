import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Shield, TrendingDown, Eye, Lock, BarChart3 } from "lucide-react";
import { useState } from "react";
import InteractiveDemo from "@/components/InteractiveDemo";
import CaseStudyCarousel from "@/components/CaseStudyCarousel";
import IntegrationsSection from "@/components/IntegrationsSection";

export default function Home() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  
  const handleNavigateToDemo = () => {
    window.location.href = '/demo';
  };
  
  const handleStartFreeTrial = () => {
    window.location.href = '/demo';
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-lg">AgentOps</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-sm hover:text-primary transition-colors">Features</a>
            <a href="#crux" className="text-sm hover:text-primary transition-colors">The Crux</a>
            <a href="#demo" className="text-sm hover:text-primary transition-colors">Try Demo</a>
            <a href="#case-studies" className="text-sm hover:text-primary transition-colors">Case Studies</a>
            <a href="#integrations" className="text-sm hover:text-primary transition-colors">Integrations</a>
            <a href="#cta" className="text-sm hover:text-primary transition-colors">Get Started</a>
            <Button variant="default" size="sm">Sign In</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663653871546/ioeCgUXihfLJpnTnniFPr7/agentops_hero_bg-cbg6kamj8CeMp9MPpTqqw3.webp"
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/70 to-transparent"></div>
        </div>
        
        <div className="container py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold font-poppins leading-tight">
                <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                  System of Record
                </span>
                <br />
                for Your AI Workforce
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Transform fragmented, unmanageable AI agents into accountable, transparent, and profitable organizational assets.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg transition-all" onClick={handleStartFreeTrial}>
                Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={handleNavigateToDemo}>
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>30-day free access</span>
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-3xl"></div>
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663653871546/ioeCgUXihfLJpnTnniFPr7/agentops_board_report_mockup-PjntHJARN6QjPuXp7SFqM6.webp"
                alt="Board-Ready Report"
                className="relative rounded-2xl shadow-2xl border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-20 bg-card border-t border-border">
        <div className="container space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold font-poppins">The Problem</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              AI agents are everywhere, but nobody knows who owns them, what they can do, or how much they cost.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Eye, title: "No Visibility", desc: "Fragmented tools across observability, security, and compliance." },
              { icon: Lock, title: "No Accountability", desc: "Unclear ownership, capabilities, and approval chains." },
              { icon: BarChart3, title: "No Financial Control", desc: "Hidden costs buried across cloud bills and API usage." }
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-xl bg-background border border-border hover:border-primary/50 transition-colors">
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Crux Section */}
      <section id="crux" className="py-20">
        <div className="container space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold font-poppins">The Crux: Our Unique Edge</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A universal "System of Record" for AI agents with zero-code integration and immutable accountability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Universal Agent Gateway",
                desc: "Zero-code proxy integration. Route all agent traffic through our governance layer—no SDK installation required.",
                icon: "🌐"
              },
              {
                title: "Immutable Agent Passport",
                desc: "Every agent gets a cryptographically signed identity with ownership, capabilities, and approval history.",
                icon: "🛂"
              },
              {
                title: "Agent FinOps",
                desc: "Track costs across all LLM providers, tools, and human interventions. Measure true ROI per agent.",
                icon: "💰"
              }
            ].map((item, i) => (
              <div
                key={i}
                className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer"
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-lg mb-3 font-dm-sans">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <img 
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663653871546/ioeCgUXihfLJpnTnniFPr7/agentops_features_illustration-WfA9eMGjxMGuDUeDFwKUUY.webp"
            alt="Features Illustration"
            className="w-full rounded-2xl border border-border shadow-lg"
          />
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="py-20 bg-card border-t border-border">
        <div className="container space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold font-poppins">Key Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to govern AI agents at enterprise scale.
            </p>
          </div>

          <div className="space-y-12">
            {[
              {
                title: "Board-Ready AI Agent Inventory Report",
                desc: "One-click synthesis of agent inventory, risk scores, and compliance status. Executive-level clarity without technical jargon.",
                features: ["Agent ownership & capabilities", "Aggregated risk scoring", "Cost per agent", "Compliance status"]
              },
              {
                title: "Immutable Change Tracking for Self-Learning Agents",
                desc: "Track every evolution of autonomous agents. Understand why decisions were made, even months after the fact.",
                features: ["Knowledge base changes", "Behavior drift detection", "Audit-ready logs", "Forensic analysis"]
              },
              {
                title: "Proactive Human-in-the-Loop Governance",
                desc: "Critical actions automatically trigger human review workflows. Stop or end agent actions before potential harm.",
                features: ["Approval workflows", "Real-time intervention", "Policy enforcement", "Audit trails"]
              }
            ].map((feature, i) => (
              <div key={i} className="grid md:grid-cols-2 gap-8 items-center">
                <div className={i % 2 === 1 ? "md:order-2" : ""}>
                  <h3 className="text-3xl font-bold font-poppins mb-4">{feature.title}</h3>
                  <p className="text-lg text-muted-foreground mb-6">{feature.desc}</p>
                  <ul className="space-y-3">
                    {feature.features.map((f, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl h-64 flex items-center justify-center ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="text-6xl opacity-30">
                    {i === 0 ? "📊" : i === 1 ? "🔍" : "✅"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Advantage */}
      <section className="py-20">
        <div className="container space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold font-poppins">10x Better Than Competitors</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See how AgentOps compares to existing solutions.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  <th className="text-center py-4 px-4 font-semibold">AgentOps.ai</th>
                  <th className="text-center py-4 px-4 font-semibold">Galileo</th>
                  <th className="text-center py-4 px-4 font-semibold text-primary">AgentOps Gov</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Primary User", agentops: "Developers", galileo: "Security", agentopsgov: "Board/CFO/CISO" },
                  { feature: "Integration", agentops: "Heavy SDK", galileo: "Middleware", agentopsgov: "Zero-Code Proxy" },
                  { feature: "Cost Tracking", agentops: "Basic Tokens", galileo: "Limited", agentopsgov: "Full FinOps" },
                  { feature: "Accountability", agentops: "Technical Logs", galileo: "Guardrails", agentopsgov: "Immutable Passport" },
                  { feature: "Self-Learning Tracking", agentops: "No", galileo: "No", agentopsgov: "Yes" },
                  { feature: "Human-in-the-Loop", agentops: "No", galileo: "Limited", agentopsgov: "Integrated" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border hover:bg-card/50 transition-colors">
                    <td className="py-4 px-4 font-medium">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-muted-foreground">✓</td>
                    <td className="py-4 px-4 text-center text-muted-foreground">✓</td>
                    <td className="py-4 px-4 text-center text-primary font-semibold">✓✓✓</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="border-t border-border">
        <InteractiveDemo />
      </section>

      {/* Case Study Carousel Section */}
      <section id="case-studies" className="border-t border-border">
        <CaseStudyCarousel />
      </section>

      {/* Integrations Section */}
      <section id="integrations" className="border-t border-border">
        <IntegrationsSection />
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-20 bg-gradient-to-r from-primary via-secondary to-primary text-white">
        <div className="container text-center space-y-8">
          <h2 className="text-5xl font-bold font-poppins">Ready to Govern Your AI Workforce?</h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join enterprise leaders who are transforming AI agents from mysterious scripts into accountable organizational assets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xs">A</span>
                </div>
                <span className="font-bold">AgentOps</span>
              </div>
              <p className="text-sm text-muted-foreground">System of Record for AI agents</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 AgentOps Governance Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
