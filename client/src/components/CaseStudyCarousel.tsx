import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, TrendingUp, Shield, DollarSign, Users } from "lucide-react";

interface CaseStudy {
  id: string;
  company: string;
  industry: string;
  logo: string;
  challenge: string;
  solution: string;
  results: {
    metric: string;
    value: string;
    icon: React.ReactNode;
  }[];
  testimonial: {
    quote: string;
    author: string;
    title: string;
  };
  color: {
    bg: string;
    accent: string;
    text: string;
  };
}

const caseStudies: CaseStudy[] = [
  {
    id: "1",
    company: "Nexus Financial",
    industry: "Financial Services",
    logo: "🏦",
    challenge:
      "Deployed 47 AI agents across trading, compliance, and customer service without centralized governance. Regulators demanded immediate visibility into agent capabilities and audit trails.",
    solution:
      "Implemented AgentOps Governance Platform to create immutable passports for all agents. Automated compliance reporting reduced audit preparation time from 3 weeks to 2 days.",
    results: [
      { metric: "Risk Reduction", value: "65%", icon: <Shield className="w-5 h-5" /> },
      { metric: "Audit Time Saved", value: "93%", icon: <TrendingUp className="w-5 h-5" /> },
      { metric: "Compliance Score", value: "98%", icon: <Users className="w-5 h-5" /> },
      { metric: "Annual Savings", value: "$2.1M", icon: <DollarSign className="w-5 h-5" /> },
    ],
    testimonial: {
      quote:
        "AgentOps transformed our AI governance from a compliance nightmare into a competitive advantage. We now deploy agents with confidence, knowing every action is tracked and auditable.",
      author: "Sarah Chen",
      title: "Chief Risk Officer, Nexus Financial",
    },
    color: {
      bg: "from-blue-50 to-blue-100",
      accent: "bg-blue-100 text-blue-900",
      text: "text-blue-900",
    },
  },
  {
    id: "2",
    company: "MediCare Systems",
    industry: "Healthcare",
    logo: "🏥",
    challenge:
      "Deployed patient-facing AI agents for appointment scheduling and medical records retrieval. HIPAA compliance required immutable audit logs and strict access controls.",
    solution:
      "Used AgentOps' universal gateway to proxy all agent traffic without modifying existing systems. Immutable passports ensured every data access was logged and compliant.",
    results: [
      { metric: "Compliance Violations", value: "0", icon: <Shield className="w-5 h-5" /> },
      { metric: "Deployment Speed", value: "4x Faster", icon: <TrendingUp className="w-5 h-5" /> },
      { metric: "Patient Trust Score", value: "96%", icon: <Users className="w-5 h-5" /> },
      { metric: "Audit Efficiency", value: "+78%", icon: <DollarSign className="w-5 h-5" /> },
    ],
    testimonial: {
      quote:
        "With AgentOps, we achieved HIPAA compliance without slowing down innovation. The immutable audit logs give our compliance team peace of mind and patients confidence.",
      author: "Dr. James Mitchell",
      title: "VP of Digital Health, MediCare Systems",
    },
    color: {
      bg: "from-green-50 to-green-100",
      accent: "bg-green-100 text-green-900",
      text: "text-green-900",
    },
  },
  {
    id: "3",
    company: "RetailMax Global",
    industry: "E-Commerce",
    logo: "🛍️",
    challenge:
      "Running 120+ AI agents across inventory, pricing, and customer support. Cost spiraling out of control with no visibility into which agents were profitable.",
    solution:
      "Deployed AgentOps FinOps to track costs per agent across all LLM providers. Identified and shut down 18 low-ROI agents, optimized others for cost efficiency.",
    results: [
      { metric: "Cost Reduction", value: "34%", icon: <DollarSign className="w-5 h-5" /> },
      { metric: "Agent Efficiency", value: "+52%", icon: <TrendingUp className="w-5 h-5" /> },
      { metric: "Agents Optimized", value: "87", icon: <Users className="w-5 h-5" /> },
      { metric: "ROI Improvement", value: "3.2x", icon: <Shield className="w-5 h-5" /> },
    ],
    testimonial: {
      quote:
        "AgentOps gave us financial visibility into our AI operations. We went from 'AI is expensive' to 'AI is our most profitable automation.' Game-changer.",
      author: "Michael Torres",
      title: "Chief Technology Officer, RetailMax Global",
    },
    color: {
      bg: "from-amber-50 to-amber-100",
      accent: "bg-amber-100 text-amber-900",
      text: "text-amber-900",
    },
  },
  {
    id: "4",
    company: "TechVenture Labs",
    industry: "SaaS / Software",
    logo: "💻",
    challenge:
      "Rapidly deploying experimental AI agents for internal tools. Difficult to track which agents were approved, what data they accessed, and who was responsible.",
    solution:
      "Implemented AgentOps to create a 'system of record' for all agents. Automated approval workflows and immutable passports made governance scalable.",
    results: [
      { metric: "Approval Time", value: "-89%", icon: <TrendingUp className="w-5 h-5" /> },
      { metric: "Governance Overhead", value: "-71%", icon: <Shield className="w-5 h-5" /> },
      { metric: "Agent Deployments", value: "10x Growth", icon: <Users className="w-5 h-5" /> },
      { metric: "Security Incidents", value: "0", icon: <DollarSign className="w-5 h-5" /> },
    ],
    testimonial: {
      quote:
        "We went from manually tracking agents in spreadsheets to a fully automated governance system. AgentOps let us scale AI safely and confidently.",
      author: "Elena Rodriguez",
      title: "VP of Engineering, TechVenture Labs",
    },
    color: {
      bg: "from-purple-50 to-purple-100",
      accent: "bg-purple-100 text-purple-900",
      text: "text-purple-900",
    },
  },
];

export default function CaseStudyCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const goToPrevious = () => {
    setDirection("left");
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? caseStudies.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setDirection("right");
    setCurrentIndex((prevIndex) => (prevIndex === caseStudies.length - 1 ? 0 : prevIndex + 1));
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? "right" : "left");
    setCurrentIndex(index);
  };

  const currentStudy = caseStudies[currentIndex];

  return (
    <section className="py-20 bg-background">
      <div className="container space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold font-poppins">Enterprise Success Stories</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how leading enterprises transformed their AI operations with AgentOps Governance Platform.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className={`bg-gradient-to-br ${currentStudy.color.bg} rounded-2xl overflow-hidden border-2 border-border`}>
            <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
              {/* Left: Content */}
              <div className="space-y-6 flex flex-col justify-between">
                {/* Company Header */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{currentStudy.logo}</span>
                    <div>
                      <h3 className="text-2xl font-bold font-poppins">{currentStudy.company}</h3>
                      <p className="text-sm text-muted-foreground">{currentStudy.industry}</p>
                    </div>
                  </div>
                </div>

                {/* Challenge & Solution */}
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-sm uppercase tracking-wide mb-2 text-muted-foreground">
                      Challenge
                    </h4>
                    <p className="text-base leading-relaxed">{currentStudy.challenge}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm uppercase tracking-wide mb-2 text-muted-foreground">
                      Solution
                    </h4>
                    <p className="text-base leading-relaxed">{currentStudy.solution}</p>
                  </div>
                </div>

                {/* Testimonial */}
                <div className={`${currentStudy.color.accent} rounded-lg p-4 border-l-4 border-primary`}>
                  <p className="italic text-sm mb-3">"{currentStudy.testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold text-sm">{currentStudy.testimonial.author}</p>
                    <p className="text-xs text-muted-foreground">{currentStudy.testimonial.title}</p>
                  </div>
                </div>
              </div>

              {/* Right: Results Grid */}
              <div className="flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-4">
                  {currentStudy.results.map((result, idx) => (
                    <Card key={idx} className="p-4 bg-white/50 backdrop-blur border border-white/20 hover:shadow-md transition-shadow">
                      <div className="flex items-start gap-2 mb-2">
                        <div className="text-primary">{result.icon}</div>
                      </div>
                      <p className="text-2xl font-bold font-poppins mb-1">{result.value}</p>
                      <p className="text-xs text-muted-foreground font-medium">{result.metric}</p>
                    </Card>
                  ))}
                </div>

                {/* CTA */}
                <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-lg mt-6">
                  Read Full Case Study →
                </Button>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 md:-translate-x-20 p-2 rounded-full bg-primary text-white hover:bg-primary/80 transition-colors"
            aria-label="Previous case study"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 md:translate-x-20 p-2 rounded-full bg-primary text-white hover:bg-primary/80 transition-colors"
            aria-label="Next case study"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2">
          {caseStudies.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-primary w-8"
                  : "bg-border w-2 hover:bg-muted-foreground"
              }`}
              aria-label={`Go to case study ${index + 1}`}
            />
          ))}
        </div>

        {/* Stats Summary */}
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { label: "Enterprise Clients", value: "50+" },
            { label: "Agents Governed", value: "5,000+" },
            { label: "Compliance Rate", value: "99.8%" },
            { label: "Cost Saved", value: "$45M+" },
          ].map((stat, i) => (
            <Card key={i} className="p-6 text-center border border-border hover:border-primary/50 transition-colors">
              <p className="text-3xl font-bold font-poppins text-primary mb-2">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
