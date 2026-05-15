import { ArrowRight, CheckCircle2, Shield, Lock, BarChart3, Zap, Users, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const handleStartFreeTrial = () => {
    window.location.href = '/demo';
  };

  const handleNavigateToDemo = () => {
    window.location.href = '/demo';
  };

  const handleSignIn = () => {
    window.location.href = '/signin';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-lg text-slate-900">AgentVault</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Features</a>
            <a href="/pricing" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
            <a href="#how-it-works" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">How it Works</a>
            <a href="#faq" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">FAQ</a>
            <Button variant="ghost" size="sm" onClick={handleSignIn}>Sign In</Button>
            <Button size="sm" className="bg-teal-600 hover:bg-teal-700">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium">
                  AI Governance Platform
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                  Govern Your AI Agents at Scale
                </h1>
                <p className="text-xl text-slate-600 max-w-lg">
                  Immutable audit trails, real-time approvals, and cost tracking for every AI agent in your organization.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white" onClick={handleStartFreeTrial}>
                  Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={handleNavigateToDemo}>
                  View Demo
                </Button>
              </div>

              <div className="flex items-center gap-8 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  <span>No credit card</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  <span>30-day free trial</span>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 rounded-2xl blur-3xl"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl border border-slate-200 p-8">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-slate-900">Agent Dashboard</h3>
                      <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm text-slate-600">Active Agents</span>
                        <span className="font-bold text-slate-900">156</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm text-slate-600">Pending Approvals</span>
                        <span className="font-bold text-slate-900">12</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm text-slate-600">Total Cost (MTD)</span>
                        <span className="font-bold text-slate-900">$24,580</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-slate-900">Enterprise-Grade Governance</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Everything you need to manage AI agents with confidence and compliance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Immutable Audit Trail",
                desc: "Cryptographically linked chain of all agent actions with forensic analysis capabilities"
              },
              {
                icon: Lock,
                title: "Real-Time Approvals",
                desc: "Human-in-the-loop governance with automated approval workflows and policy enforcement"
              },
              {
                icon: BarChart3,
                title: "Cost Tracking",
                desc: "Track LLM costs, API usage, and human interventions across your entire agent fleet"
              },
              {
                icon: Zap,
                title: "Zero-Code Integration",
                desc: "Universal gateway proxy routes all agent traffic through governance layer automatically"
              },
              {
                icon: Users,
                title: "Role-Based Access",
                desc: "Admin, approver, and viewer roles with granular permission controls"
              },
              {
                icon: GitBranch,
                title: "Change Tracking",
                desc: "Monitor agent behavior drift and understand why decisions were made months later"
              }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-300 hover:shadow-lg transition-all">
                <feature.icon className="w-10 h-10 text-teal-600 mb-4" />
                <h3 className="font-semibold text-lg text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-slate-900">How It Works</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Three simple steps to govern your AI agents
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Register Agents",
                desc: "Each agent gets an immutable passport with ownership, capabilities, and approval requirements"
              },
              {
                step: "2",
                title: "Set Policies",
                desc: "Define approval workflows, cost limits, and governance rules for your organization"
              },
              {
                step: "3",
                title: "Monitor & Control",
                desc: "Real-time dashboard with audit trails, approval queue, and cost analytics"
              }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="absolute -top-6 left-0 w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <div className="pt-8 p-6 bg-white rounded-xl border border-slate-200">
                  <h3 className="font-semibold text-lg text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-slate-900">Simple, Transparent Pricing</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Choose the plan that fits your organization
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Starter",
                price: "$299",
                desc: "For teams getting started with AI governance",
                features: ["Up to 50 agents", "Basic audit trail", "Email support", "30-day retention"]
              },
              {
                name: "Pro",
                price: "$999",
                desc: "For growing organizations",
                features: ["Up to 500 agents", "Advanced analytics", "Priority support", "1-year retention", "Custom workflows"],
                highlighted: true
              },
              {
                name: "Enterprise",
                price: "Custom",
                desc: "For large-scale deployments",
                features: ["Unlimited agents", "Dedicated support", "Custom integrations", "SLA guarantee", "On-premise option"]
              }
            ].map((plan, i) => (
              <div key={i} className={`rounded-xl border transition-all ${plan.highlighted ? 'bg-white border-teal-300 shadow-xl scale-105' : 'bg-white border-slate-200'}`}>
                <div className="p-8 space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">{plan.name}</h3>
                    <p className="text-slate-600 text-sm mt-1">{plan.desc}</p>
                  </div>
                  <div>
                    <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                    {plan.price !== "Custom" && <span className="text-slate-600 ml-2">/month</span>}
                  </div>
                  <Button className={`w-full ${plan.highlighted ? 'bg-teal-600 hover:bg-teal-700' : 'bg-slate-200 hover:bg-slate-300 text-slate-900'}`}>
                    Get Started
                  </Button>
                  <ul className="space-y-3">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-teal-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold text-slate-900">Ready to Govern Your AI Agents?</h2>
          <p className="text-xl text-slate-600">
            Join leading enterprises in taking control of their AI operations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-white" onClick={handleStartFreeTrial}>
              Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={handleNavigateToDemo}>
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg"></div>
                <span className="font-bold text-slate-900">AgentVault</span>
              </div>
              <p className="text-sm text-slate-600">Governance for your AI workforce</p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-slate-900">Features</a></li>
                <li><a href="#" className="hover:text-slate-900">Pricing</a></li>
                <li><a href="#" className="hover:text-slate-900">Docs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-slate-900">About</a></li>
                <li><a href="#" className="hover:text-slate-900">Blog</a></li>
                <li><a href="#" className="hover:text-slate-900">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-slate-900">Privacy</a></li>
                <li><a href="#" className="hover:text-slate-900">Terms</a></li>
                <li><a href="#" className="hover:text-slate-900">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 pt-8 text-center text-sm text-slate-600">
            <p>&copy; 2026 AgentVault. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
