import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Shield, TrendingUp, Zap } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("compliance");

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-lg text-white">AgentVault</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm text-slate-400 hover:text-white transition-colors">How it Works</a>
            <a href="#use-cases" className="text-sm text-slate-400 hover:text-white transition-colors">Use Cases</a>
            <a href="/pricing" className="text-sm text-slate-400 hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="text-sm text-slate-400 hover:text-white transition-colors">FAQ</a>
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">Sign In</Button>
            <Button size="sm" className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-24 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-block px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full">
            <span className="text-sm font-medium bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">AI Governance Platform</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
            Govern Your AI Agents at Scale
          </h1>

          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Immutable audit trails, real-time approvals, and cost governance for every AI agent in your organization. Built for enterprises that need control without compromise.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white group"
              onClick={() => window.location.href = '/demo'}
            >
              Start Free Trial <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-slate-700 text-white hover:bg-slate-800"
              onClick={() => window.location.href = '/demo'}
            >
              View Demo
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 pt-8 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>30-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Enterprise-grade security</span>
            </div>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Enterprise-Grade Governance</h2>
          <p className="text-lg text-slate-400">Everything you need to manage AI agents with confidence and compliance</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: "Immutable Audit Trails",
              description: "Cryptographically linked audit chains that prove every action. Tamper-proof records for compliance.",
              gradient: "from-cyan-500 to-blue-600"
            },
            {
              icon: Zap,
              title: "Real-Time Approvals",
              description: "Automated approval workflows with human-in-the-loop controls. Approve or reject in seconds.",
              gradient: "from-blue-500 to-purple-600"
            },
            {
              icon: TrendingUp,
              title: "Cost Governance",
              description: "Track, optimize, and control AI spending across your entire organization. Prevent runaway costs.",
              gradient: "from-purple-500 to-pink-600"
            }
          ].map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div key={i} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative p-8 border border-slate-800 rounded-2xl hover:border-slate-700 transition-colors">
                  <div className={`w-12 h-12 bg-gradient-to-br ${pillar.gradient} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{pillar.title}</h3>
                  <p className="text-slate-400">{pillar.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="px-4 sm:px-6 lg:px-8 py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-lg text-slate-400">Three simple steps to enterprise AI governance</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Register Agents", description: "Add your AI agents to AgentVault. We generate cryptographic identities for each agent." },
              { step: "02", title: "Set Policies", description: "Define approval workflows, cost limits, and compliance rules. Customize for your organization." },
              { step: "03", title: "Monitor & Govern", description: "Real-time dashboards show agent activity, costs, and audit trails. Make informed decisions." }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-bold text-transparent bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="px-4 sm:px-6 lg:px-8 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Built for Every Role</h2>
          <p className="text-lg text-slate-400">Different teams, different needs. AgentVault adapts to your organization.</p>
        </div>

        <div className="flex gap-4 mb-12 border-b border-slate-800">
          {[
            { id: "compliance", label: "Compliance Officers", icon: "🔒" },
            { id: "finance", label: "Finance Teams", icon: "💰" },
            { id: "engineering", label: "Engineering Leaders", icon: "⚙️" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-medium transition-all border-b-2 ${
                activeTab === tab.id
                  ? "text-white border-b-cyan-500"
                  : "text-slate-400 border-b-transparent hover:text-slate-300"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            {activeTab === "compliance" && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Compliance Officers</h3>
                <p className="text-slate-400">Maintain regulatory compliance with immutable audit trails and automated reporting.</p>
                <ul className="space-y-3">
                  {["Tamper-proof audit logs", "Automated compliance reports", "Role-based access control"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === "finance" && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Finance Teams</h3>
                <p className="text-slate-400">Control AI spending and optimize costs across your entire organization.</p>
                <ul className="space-y-3">
                  {["Real-time cost tracking", "Budget alerts and limits", "Detailed cost attribution"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === "engineering" && (
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Engineering Leaders</h3>
                <p className="text-slate-400">Monitor agent performance and ensure reliability at scale.</p>
                <ul className="space-y-3">
                  {["Real-time agent monitoring", "Performance metrics", "Automated alerts"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="h-80 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">{activeTab === "compliance" ? "🔒" : activeTab === "finance" ? "💰" : "⚙️"}</div>
              <p className="text-slate-400">Interactive dashboard preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why AgentVault</h2>
            <p className="text-lg text-slate-400">The difference between chaos and control</p>
          </div>

          <div className="space-y-6">
            {[
              { manual: "Manual spreadsheets", agentvault: "Automated, real-time tracking" },
              { manual: "Scattered approval processes", agentvault: "Centralized workflow engine" },
              { manual: "No audit trail", agentvault: "Immutable, cryptographic records" },
              { manual: "Reactive cost management", agentvault: "Proactive cost governance" }
            ].map((item, i) => (
              <div key={i} className="grid md:grid-cols-2 gap-8">
                <div className="p-6 bg-slate-800/30 border border-slate-700 rounded-lg">
                  <p className="text-slate-400">
                    <span className="font-semibold">Manual Governance:</span> {item.manual}
                  </p>
                </div>
                <div className="p-6 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-lg">
                  <p className="text-white">
                    <span className="font-semibold">AgentVault:</span> {item.agentvault}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Ready to govern your AI agents?</h2>
        <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
          Join leading enterprises in taking control of their AI operations
        </p>
        <Button
          size="lg"
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white group"
          onClick={() => window.location.href = '/demo'}
        >
          Start Your Free Trial <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg"></div>
                <span className="font-bold text-white">AgentVault</span>
              </div>
              <p className="text-sm text-slate-400">Enterprise AI governance platform</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="/pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="/demo" className="hover:text-white transition-colors">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2026 AgentVault. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
