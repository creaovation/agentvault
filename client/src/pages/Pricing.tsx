import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
      cta: "Start Free Trial"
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
      highlighted: true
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
      cta: "Contact Sales"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-lg text-slate-900">AgentVault</span>
          </div>
          <Button variant="ghost" onClick={() => window.location.href = '/'}>Back to Home</Button>
        </div>
      </nav>

      {/* Header */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-5xl font-bold text-slate-900">Simple, Transparent Pricing</h1>
          <p className="text-xl text-slate-600">
            Choose the plan that fits your organization. All plans include a 30-day free trial.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <Card
                key={i}
                className={`flex flex-col transition-all ${
                  plan.highlighted
                    ? 'ring-2 ring-teal-500 shadow-2xl scale-105'
                    : 'border-slate-200'
                }`}
              >
                {plan.highlighted && (
                  <div className="bg-teal-50 border-b border-teal-200 px-6 py-2 text-center">
                    <span className="text-sm font-semibold text-teal-700">Most Popular</span>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <p className="text-sm text-slate-600 mt-2">{plan.description}</p>
                </CardHeader>
                <CardContent className="flex-1 space-y-6">
                  <div>
                    {plan.price !== null ? (
                      <>
                        <span className="text-5xl font-bold text-slate-900">${plan.price}</span>
                        <span className="text-slate-600 ml-2">/month</span>
                      </>
                    ) : (
                      <span className="text-3xl font-bold text-slate-900">Custom Pricing</span>
                    )}
                  </div>

                  <Button
                    className={`w-full ${
                      plan.highlighted
                        ? 'bg-teal-600 hover:bg-teal-700 text-white'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                    }`}
                    size="lg"
                  >
                    {plan.cta} <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>

                  <div className="space-y-3">
                    {plan.features.map((feature, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Frequently Asked Questions</h2>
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
              <div key={i} className="bg-white rounded-lg p-6 border border-slate-200">
                <h3 className="font-semibold text-slate-900 mb-2">{item.q}</h3>
                <p className="text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-bold text-slate-900">Ready to get started?</h2>
          <p className="text-xl text-slate-600">
            Join leading enterprises in taking control of their AI operations
          </p>
          <Button
            size="lg"
            className="bg-teal-600 hover:bg-teal-700 text-white"
            onClick={() => window.location.href = '/demo'}
          >
            Start Your Free Trial <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-sm text-slate-600">
          <p>&copy; 2026 AgentVault. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
