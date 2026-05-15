import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle2, Lock, Eye, TrendingDown, Copy, ArrowRight, FileText } from "lucide-react";
import { toast } from "sonner";
import AuditLogViewer, { AuditLogEntry } from "./AuditLogViewer";

interface AgentPassport {
  id: string;
  name: string;
  owner: string;
  capabilities: string[];
  dataAccess: string[];
  riskLevel: "low" | "medium" | "high";
  approvalStatus: "pending" | "approved";
  createdAt: string;
  costPerMonth: number;
}

const generateHash = () => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

export default function InteractiveDemo() {
  const [step, setStep] = useState<"form" | "passport">("form");
  const [formData, setFormData] = useState({
    agentName: "",
    owner: "",
    capabilities: [] as string[],
    dataAccess: [] as string[],
  });
  const [passport, setPassport] = useState<AgentPassport | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [activeTab, setActiveTab] = useState<"passport" | "audit">("passport");

  const capabilityOptions = [
    "Email Management",
    "Data Analysis",
    "Customer Support",
    "Report Generation",
    "Code Review",
    "Content Creation",
  ];

  const dataAccessOptions = [
    "Customer Data",
    "Financial Records",
    "HR Systems",
    "Code Repositories",
    "Analytics Dashboard",
    "Email Archive",
  ];

  const handleCapabilityToggle = (capability: string) => {
    setFormData((prev) => ({
      ...prev,
      capabilities: prev.capabilities.includes(capability)
        ? prev.capabilities.filter((c) => c !== capability)
        : [...prev.capabilities, capability],
    }));
  };

  const handleDataAccessToggle = (access: string) => {
    setFormData((prev) => ({
      ...prev,
      dataAccess: prev.dataAccess.includes(access)
        ? prev.dataAccess.filter((a) => a !== access)
        : [...prev.dataAccess, access],
    }));
  };

  const calculateRiskLevel = (): "low" | "medium" | "high" => {
    const sensitiveDataCount = formData.dataAccess.filter((d) =>
      ["Financial Records", "HR Systems", "Customer Data"].includes(d)
    ).length;

    if (sensitiveDataCount >= 2) return "high";
    if (sensitiveDataCount === 1) return "medium";
    return "low";
  };

  const handleCreatePassport = () => {
    if (!formData.agentName || !formData.owner) {
      toast.error("Please fill in all required fields");
      return;
    }

    const riskLevel = calculateRiskLevel();
    const costPerMonth = Math.floor(Math.random() * 5000) + 500;
    const agentId = `AGENT-${Date.now().toString(36).toUpperCase()}`;
    const creationHash = generateHash();

    const newPassport: AgentPassport = {
      id: agentId,
      name: formData.agentName,
      owner: formData.owner,
      capabilities: formData.capabilities,
      dataAccess: formData.dataAccess,
      riskLevel,
      approvalStatus: "approved",
      createdAt: new Date().toLocaleDateString(),
      costPerMonth,
    };

    // Create initial audit log entry
    const creationLog: AuditLogEntry = {
      id: `LOG-${Date.now()}-1`,
      timestamp: new Date().toISOString(),
      action: "created",
      actor: "System Admin",
      hash: creationHash,
      previousHash: undefined,
    };

    // Add approval log
    const approvalLog: AuditLogEntry = {
      id: `LOG-${Date.now()}-2`,
      timestamp: new Date(Date.now() + 1000).toISOString(),
      action: "approved",
      actor: "Compliance Officer",
      hash: generateHash(),
      previousHash: creationHash,
    };

    setPassport(newPassport);
    setAuditLogs([creationLog, approvalLog]);
    setStep("passport");
    setActiveTab("passport");
    toast.success("Immutable Agent Passport created!");
  };

  const handleCopyPassport = () => {
    if (passport) {
      const passportText = JSON.stringify(passport, null, 2);
      navigator.clipboard.writeText(passportText);
      toast.success("Passport copied to clipboard!");
    }
  };

  const handleReset = () => {
    setStep("form");
    setFormData({
      agentName: "",
      owner: "",
      capabilities: [],
      dataAccess: [],
    });
    setPassport(null);
    setAuditLogs([]);
    setActiveTab("passport");
  };

  const handleSimulateChange = () => {
    if (!passport) return;

    const changeLog: AuditLogEntry = {
      id: `LOG-${Date.now()}-${auditLogs.length + 1}`,
      timestamp: new Date().toISOString(),
      action: "modified",
      actor: "Operations Team",
      field: "capabilities",
      oldValue: passport.capabilities.join(", ") || "None",
      newValue: [...passport.capabilities, "New Capability"].join(", "),
      hash: generateHash(),
      previousHash: auditLogs[auditLogs.length - 1]?.hash,
    };

    setAuditLogs([...auditLogs, changeLog]);
    setActiveTab("audit");
    toast.success("Change tracked in audit log!");
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low":
        return "text-green-600 bg-green-50";
      case "medium":
        return "text-amber-600 bg-amber-50";
      case "high":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-card/50">
      <div className="container space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold font-poppins">Try It Yourself</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Create a simulated AI agent and see how the Immutable Agent Passport captures ownership, capabilities, and governance in real-time.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form Section */}
          <div className="space-y-6">
            <Card className="p-8 border-2 border-primary/20">
              <h3 className="text-2xl font-bold font-poppins mb-6">Add an Agent</h3>

              <div className="space-y-6">
                {/* Agent Name */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Agent Name *</label>
                  <Input
                    placeholder="e.g., Customer Support Bot"
                    value={formData.agentName}
                    onChange={(e) => setFormData({ ...formData, agentName: e.target.value })}
                    disabled={step === "passport"}
                    className="border-border"
                  />
                </div>

                {/* Owner */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Owner/Team *</label>
                  <Input
                    placeholder="e.g., Support Operations"
                    value={formData.owner}
                    onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                    disabled={step === "passport"}
                    className="border-border"
                  />
                </div>

                {/* Capabilities */}
                <div>
                  <label className="block text-sm font-semibold mb-3">What can it do?</label>
                  <div className="grid grid-cols-2 gap-3">
                    {capabilityOptions.map((capability) => (
                      <button
                        key={capability}
                        onClick={() => handleCapabilityToggle(capability)}
                        disabled={step === "passport"}
                        className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                          formData.capabilities.includes(capability)
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-background hover:border-primary/50"
                        } ${step === "passport" ? "opacity-50 cursor-not-allowed" : ""}`}
                      >
                        {capability}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Data Access */}
                <div>
                  <label className="block text-sm font-semibold mb-3">What data can it touch?</label>
                  <div className="grid grid-cols-2 gap-3">
                    {dataAccessOptions.map((access) => (
                      <button
                        key={access}
                        onClick={() => handleDataAccessToggle(access)}
                        disabled={step === "passport"}
                        className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                          formData.dataAccess.includes(access)
                            ? "border-secondary bg-secondary/10 text-secondary"
                            : "border-border bg-background hover:border-secondary/50"
                        } ${step === "passport" ? "opacity-50 cursor-not-allowed" : ""}`}
                      >
                        {access}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  {step === "form" ? (
                    <Button
                      onClick={handleCreatePassport}
                      className="flex-1 bg-gradient-to-r from-primary to-secondary hover:shadow-lg"
                      size="lg"
                    >
                      Create Passport <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  ) : (
                    <>
                      <Button onClick={handleReset} variant="outline" className="flex-1" size="lg">
                        Create Another
                      </Button>
                      <Button onClick={handleCopyPassport} className="flex-1 bg-accent hover:bg-accent/90" size="lg">
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Passport
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Passport & Audit Log Display Section */}
          <div className="space-y-6">
            {step === "passport" && passport ? (
              <>
                <div className="text-center space-y-2 mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-green-600">Passport Generated</span>
                  </div>
                </div>

                <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "passport" | "audit")} className="space-y-4">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="passport" className="flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Passport
                    </TabsTrigger>
                    <TabsTrigger value="audit" className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Audit Log
                    </TabsTrigger>
                  </TabsList>

                  {/* Passport Tab */}
                  <TabsContent value="passport" className="space-y-4">
                    <Card className="p-8 border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5">
                      <div className="space-y-6">
                        {/* Header */}
                        <div className="flex items-start justify-between pb-6 border-b border-border">
                          <div>
                            <h3 className="text-2xl font-bold font-poppins mb-1">{passport.name}</h3>
                            <p className="text-sm text-muted-foreground">Immutable Agent Passport</p>
                          </div>
                          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskColor(passport.riskLevel)}`}>
                            {passport.riskLevel.toUpperCase()} RISK
                          </div>
                        </div>

                        {/* Passport ID */}
                        <div className="bg-background rounded-lg p-4 border border-border">
                          <p className="text-xs text-muted-foreground mb-2">PASSPORT ID</p>
                          <p className="font-mono text-sm font-semibold break-all">{passport.id}</p>
                        </div>

                        {/* Owner & Status */}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                              <Eye className="w-3 h-3" /> OWNER
                            </p>
                            <p className="font-semibold">{passport.owner}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                              <Lock className="w-3 h-3" /> APPROVAL
                            </p>
                            <p className="font-semibold text-green-600">APPROVED</p>
                          </div>
                        </div>

                        {/* Capabilities */}
                        <div>
                          <p className="text-xs text-muted-foreground mb-3">CAPABILITIES</p>
                          <div className="flex flex-wrap gap-2">
                            {passport.capabilities.map((cap) => (
                              <span key={cap} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                                {cap}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Data Access */}
                        <div>
                          <p className="text-xs text-muted-foreground mb-3">DATA ACCESS</p>
                          <div className="flex flex-wrap gap-2">
                            {passport.dataAccess.map((access) => (
                              <span key={access} className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium">
                                {access}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Cost & Metrics */}
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                          <div>
                            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                              <TrendingDown className="w-3 h-3" /> MONTHLY COST
                            </p>
                            <p className="text-2xl font-bold text-primary">${passport.costPerMonth}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground mb-2">CREATED</p>
                            <p className="font-semibold">{passport.createdAt}</p>
                          </div>
                        </div>

                        {/* Immutability Notice */}
                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                          <p className="text-xs text-amber-700">
                            <span className="font-semibold">🔐 Immutable Record:</span> This passport is cryptographically signed and cannot be altered retroactively. All changes are tracked in an audit log.
                          </p>
                        </div>

                        {/* Simulate Change Button */}
                        <Button onClick={handleSimulateChange} variant="outline" className="w-full">
                          Simulate a Change
                        </Button>
                      </div>
                    </Card>
                  </TabsContent>

                  {/* Audit Log Tab */}
                  <TabsContent value="audit" className="space-y-4">
                    <AuditLogViewer logs={auditLogs} agentName={passport.name} />
                  </TabsContent>
                </Tabs>
              </>
            ) : (
              <Card className="p-8 border-2 border-dashed border-border bg-card/50 flex items-center justify-center min-h-96">
                <div className="text-center space-y-4">
                  <div className="text-5xl">🛂</div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Your Passport Will Appear Here</h4>
                    <p className="text-muted-foreground text-sm">
                      Fill out the form on the left and click "Create Passport" to generate an immutable agent record.
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="grid md:grid-cols-3 gap-6 pt-8">
          {[
            {
              title: "Immutable Identity",
              desc: "Each agent gets a cryptographically signed ID that cannot be altered retroactively.",
              icon: "🔐",
            },
            {
              title: "Complete Ownership",
              desc: "Clear assignment of responsibility with audit trails for all approvals.",
              icon: "👤",
            },
            {
              title: "Financial Transparency",
              desc: "Track costs across all LLM providers and measure true ROI per agent.",
              icon: "💰",
            },
          ].map((item, i) => (
            <Card key={i} className="p-6 border border-border hover:border-primary/50 transition-colors">
              <div className="text-3xl mb-3">{item.icon}</div>
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
