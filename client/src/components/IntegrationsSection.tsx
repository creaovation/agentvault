import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Code2, Zap, GitBranch, ExternalLink } from "lucide-react";

interface Framework {
  id: string;
  name: string;
  icon: string;
  description: string;
  features: string[];
  setupTime: string;
  docs: string;
  color: {
    bg: string;
    border: string;
    text: string;
  };
}

const frameworks: Framework[] = [
  {
    id: "langchain",
    name: "LangChain",
    icon: "🔗",
    description: "The most popular framework for building LLM applications with composable chains and agents.",
    features: ["Drop-in middleware", "Automatic tracing", "Cost tracking", "Risk scoring"],
    setupTime: "< 2 minutes",
    docs: "https://docs.agentops.ai/langchain",
    color: {
      bg: "from-blue-50 to-blue-100",
      border: "border-blue-200",
      text: "text-blue-900",
    },
  },
  {
    id: "crewai",
    name: "CrewAI",
    icon: "👥",
    description: "Framework for orchestrating multi-agent systems with role-based agents and hierarchical workflows.",
    features: ["Agent monitoring", "Task tracking", "Team governance", "Audit logs"],
    setupTime: "< 2 minutes",
    docs: "https://docs.agentops.ai/crewai",
    color: {
      bg: "from-purple-50 to-purple-100",
      border: "border-purple-200",
      text: "text-purple-900",
    },
  },
  {
    id: "autogen",
    name: "AutoGen",
    icon: "🤖",
    description: "Microsoft's framework for building multi-agent conversations with LLMs and human feedback.",
    features: ["Conversation tracking", "Human-in-loop", "Approval workflows", "Cost analysis"],
    setupTime: "< 3 minutes",
    docs: "https://docs.agentops.ai/autogen",
    color: {
      bg: "from-green-50 to-green-100",
      border: "border-green-200",
      text: "text-green-900",
    },
  },
  {
    id: "anthropic",
    name: "Anthropic SDK",
    icon: "🧠",
    description: "Direct integration with Claude API for building agentic systems with tool use and extended thinking.",
    features: ["Tool tracking", "Token counting", "Model monitoring", "Compliance reports"],
    setupTime: "< 2 minutes",
    docs: "https://docs.agentops.ai/anthropic",
    color: {
      bg: "from-amber-50 to-amber-100",
      border: "border-amber-200",
      text: "text-amber-900",
    },
  },
  {
    id: "openai",
    name: "OpenAI SDK",
    icon: "⚡",
    description: "Native support for OpenAI's Assistants API and function calling with full governance.",
    features: ["Assistant tracking", "Function monitoring", "Cost per model", "Usage analytics"],
    setupTime: "< 2 minutes",
    docs: "https://docs.agentops.ai/openai",
    color: {
      bg: "from-slate-50 to-slate-100",
      border: "border-slate-200",
      text: "text-slate-900",
    },
  },
  {
    id: "custom",
    name: "Custom Frameworks",
    icon: "🛠️",
    description: "Universal gateway for any AI framework or custom agent implementation via HTTP proxy.",
    features: ["Framework agnostic", "Zero code changes", "Full visibility", "Immutable records"],
    setupTime: "< 5 minutes",
    docs: "https://docs.agentops.ai/custom",
    color: {
      bg: "from-pink-50 to-pink-100",
      border: "border-pink-200",
      text: "text-pink-900",
    },
  },
];

export default function IntegrationsSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-card/30">
      <div className="container space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Code2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Universal Integration</span>
          </div>
          <h2 className="text-4xl font-bold font-poppins">Works with Your Favorite Frameworks</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            AgentOps integrates seamlessly with popular AI frameworks. Choose your preferred stack—we handle governance, compliance, and cost tracking automatically.
          </p>
        </div>

        {/* Framework Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {frameworks.map((framework) => (
            <Card
              key={framework.id}
              className={`p-6 border-2 ${framework.color.border} bg-gradient-to-br ${framework.color.bg} hover:shadow-lg transition-all group cursor-pointer`}
            >
              {/* Icon & Name */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-4xl mb-2">{framework.icon}</div>
                  <h3 className="text-xl font-bold font-poppins">{framework.name}</h3>
                </div>
                <ExternalLink className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{framework.description}</p>

              {/* Features */}
              <div className="space-y-2 mb-6">
                {framework.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Setup Time */}
              <div className="flex items-center gap-2 mb-6 pb-6 border-t border-current/10">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Setup time: <span className="font-semibold">{framework.setupTime}</span>
                </span>
              </div>

              {/* CTA */}
              <Button
                variant="outline"
                className="w-full"
                onClick={() => window.open(framework.docs, "_blank")}
              >
                View Docs
              </Button>
            </Card>
          ))}
        </div>

        {/* Integration Steps */}
        <div className="mt-16 space-y-8">
          <h3 className="text-2xl font-bold font-poppins text-center">Integration in 3 Steps</h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Install SDK",
                description: "Add the AgentOps SDK to your project with a single pip/npm install command.",
                code: "pip install agentops",
              },
              {
                step: "2",
                title: "Initialize Client",
                description: "Add 2 lines of code to initialize the AgentOps client in your application.",
                code: "client = AgentOps()\nclient.start()",
              },
              {
                step: "3",
                title: "Deploy & Monitor",
                description: "Your agents are now governed. Track costs, risks, and compliance automatically.",
                code: "# That's it! Full visibility",
              },
            ].map((item, idx) => (
              <Card key={idx} className="p-8 border border-border hover:border-primary/50 transition-colors">
                {/* Step Number */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary text-white font-bold text-lg mb-4">
                  {item.step}
                </div>

                {/* Content */}
                <h4 className="text-lg font-bold font-poppins mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>

                {/* Code Block */}
                <div className="bg-slate-900 text-slate-50 rounded-lg p-4 font-mono text-xs overflow-x-auto">
                  <code>{item.code}</code>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* API Gateway Section */}
        <Card className="p-8 md:p-12 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 w-fit">
                <GitBranch className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-primary">Universal Gateway</span>
              </div>
              <h3 className="text-3xl font-bold font-poppins">Not Using a Supported Framework?</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                AgentOps' universal HTTP gateway works with any AI framework or custom agent implementation. Simply proxy your agent traffic through our gateway—zero code changes required.
              </p>
              <ul className="space-y-2 text-sm">
                {[
                  "Works with any LLM provider",
                  "Framework agnostic architecture",
                  "Drop-in proxy configuration",
                  "Full governance & compliance",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="bg-gradient-to-r from-primary to-secondary hover:shadow-lg mt-4">
                Learn About Universal Gateway
              </Button>
            </div>

            {/* Diagram */}
            <div className="bg-white/50 backdrop-blur rounded-lg p-8 border border-white/20">
              <div className="space-y-4 font-mono text-sm">
                <div className="text-center">
                  <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-lg font-semibold mb-4">
                    Your Agent
                  </div>
                </div>
                <div className="text-center text-muted-foreground">↓</div>
                <div className="text-center">
                  <div className="inline-block bg-secondary/10 text-secondary px-4 py-2 rounded-lg font-semibold mb-4">
                    AgentOps Gateway
                  </div>
                </div>
                <div className="text-center text-muted-foreground">↓</div>
                <div className="text-center">
                  <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-lg font-semibold">
                    LLM API
                  </div>
                </div>
                <div className="text-center text-xs text-muted-foreground mt-6">
                  <p>All requests tracked & governed</p>
                  <p>Zero latency overhead</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Support CTA */}
        <div className="text-center space-y-4 pt-8">
          <p className="text-muted-foreground">
            Don't see your framework? <span className="font-semibold">We're constantly adding more integrations.</span>
          </p>
          <Button variant="outline" size="lg">
            Request a Framework Integration
          </Button>
        </div>
      </div>
    </section>
  );
}
