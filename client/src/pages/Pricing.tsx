import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: 299,
      description: "For teams getting started with AI governance",
      features: [
        "Up to 50 agents",
        "Basic audit trail",
        "Email support",
        "30-day retention",
        "Monthly billing"
      ],
      cta: "Start Free Trial",
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      name: "Pro",
      price: 999,
      description: "For growing organizations",
      features: [
        "Up to 500 agents",
        "Advanced analytics",
        "Priority support",
        "1-year retention",
        "Custom workflows",
        "API access",
        "Monthly or annual billing"
      ],
      cta: "Start Free Trial",
      highlighted: true,
      gradient: "from-blue-500 to-purple-600"
    },
    {
      name: "Enterprise",
      price: null,
      description: "For large-scale deployments",
      features: [
        "Unlimited agents",
        "Dedicated support",
        "Custom integrations",
        "SLA guarantee",
        "On-premise option",
        "Advanced security",
        "Custom contracts"
      ],
      cta: "Contact Sales",
      gradient: "from-purple-500 to-pink-600"
    }
  ];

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
          <Button variant="ghost" onClick={() => window.location.href = '/'} className="text-slate-400 hover:text-white">Back to Home</Button>
        </div>
      </nav>

      {/* Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-5xl font-bold text-white">Simple, Transparent Pricing</h1>
          <p className="text-xl text-slate-400">
            Choose the plan that fits your organization. All plans include a 30-day free trial.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <div
                key={i}
                className={`relative flex flex-col transition-all duration-300 ${
                  plan.highlighted ? 'md:scale-105' : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className={`flex-1 rounded-2xl border transition-all duration-300 ${
                  plan.highlighted
                    ? 'border-cyan-500/50 bg-gradient-to-br from-slate-800/50 to-slate-900/50 shadow-2xl shadow-cyan-500/20'
                    : 'border-slate-800 bg-slate-900/30 hover:border-slate-700'
                }`}>
                  <div className="p-8 space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                      <p className="text-sm text-slate-400">{plan.description}</p>
                    </div>

                    <div>
                      {plan.price !== null ? (
                        <>
                          <span className="text-5xl font-bold text-white">${plan.price}</span>
                          <span className="text-slate-400 ml-2">/month</span>
                        </>
                      ) : (
                        <span className="text-3xl font-bold text-white">Custom Pricing</span>
                      )}
                    </div>

                    <Button
                      className={`w-full ${
                        plan.highlighted
                          ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white'
                          : 'bg-slate-800 hover:bg-slate-700 text-white'
                      }`}
                      size="lg"
                    >
                      {plan.cta} <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>

                    <div className="space-y-3 pt-4 border-t border-slate-800">
                      {plan.features.map((feature, j) => (
                        <div key={j} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: "Can I change plans later?",
                a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the next billing cycle."
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, bank transfers, and purchase orders for Enterprise customers."
              },
              {
                q: "Is there a free trial?",
                a: "Yes, all plans include a 30-day free trial with full access to platform features. No credit card required."
              },
              {
                q: "What happens after my trial ends?",
                a: "You'll be prompted to choose a plan. If you don't select one, your account will be paused but your data remains."
              },
              {
                q: "Do you offer annual discounts?",
                a: "Yes, Pro and Enterprise plans include 20% discount when billed annually."
              },
              {
                q: "What's included in support?",
                a: "Starter includes email support. Pro includes priority email and chat. Enterprise includes dedicated support."
              }
            ].map((item, i) => (
              <div key={i} className="bg-slate-800/30 border border-slate-800 rounded-lg p-6 hover:border-slate-700 transition-colors">
                <h3 className="font-semibold text-white mb-2">{item.q}</h3>
                <p className="text-slate-400">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold text-white">Ready to get started?</h2>
          <p className="text-xl text-slate-400">
            Join leading enterprises in taking control of their AI operations
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white group"
            onClick={() => window.location.href = '/demo'}
          >
            Start Your Free Trial <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-sm text-slate-400">
          <p>&copy; 2026 AgentVault. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
