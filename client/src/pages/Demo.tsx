import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, CheckCircle, Shield, DollarSign, Activity, ArrowRight } from "lucide-react";
import { toast } from "sonner";

interface Agent {
  id: string;
  name: string;
  owner: string;
  description: string;
  framework: string;
  status: string;
  riskScore: number;
  passportHash: string;
  createdAt: string;
  capabilities: string[];
  dataAccess: string[];
}

interface ApprovalRequest {
  id: string;
  agentId: string;
  requestType: string;
  riskLevel: string;
  status: string;
  requestData: Record<string, any>;
  requiredApprovals: number;
  currentApprovals: number;
  createdAt: string;
  updatedAt: string;
}

interface AuditLog {
  id: string;
  agentId: string;
  action: string;
  actor: string;
  details: Record<string, any>;
  hash: string;
  previousHash: string;
  createdAt: string;
}

interface Stats {
  totalAgents: number;
  activeAgents: number;
  pendingApprovalCount: number;
  totalCost: string;
  avgRiskScore: string;
  totalAuditLogs: number;
  chainIntegrity: boolean;
}

function StatCard({ label, value, icon, color = "cyan" }: any) {
  const bgColors: Record<string, string> = {
    cyan: "bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30",
    green: "bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30",
    amber: "bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/30",
    red: "bg-gradient-to-br from-red-500/10 to-pink-500/10 border-red-500/30"
  };

  return (
    <div className={`p-3 rounded-lg border ${bgColors[color]}`}>
      <div className="flex items-center gap-2">
        {icon && <span className="text-slate-400">{icon}</span>}
        <div>
          <p className="text-xs text-slate-400">{label}</p>
          <p className="text-lg font-bold text-white">{value}</p>
        </div>
      </div>
    </div>
  );
}

export default function Demo() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [pendingApprovals, setPendingApprovals] = useState<ApprovalRequest[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [activeTab, setActiveTab] = useState<"register" | "approve" | "audit" | "costs">("register");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Form state
  const [agentName, setAgentName] = useState("");
  const [agentOwner, setAgentOwner] = useState("");
  const [agentDescription, setAgentDescription] = useState("");
  const [agentFramework, setAgentFramework] = useState("langchain");

  useEffect(() => {
    refreshData();
  }, []);

  async function refreshData() {
    try {
      const [agentsRes, pendingRes, auditRes, statsRes] = await Promise.all([
        fetch("/api/agents"),
        fetch("/api/approvals/requests/pending"),
        fetch("/api/audit?limit=20"),
        fetch("/api/stats"),
      ]);
      if (agentsRes.ok) setAgents(await agentsRes.json());
      if (pendingRes.ok) setPendingApprovals(await pendingRes.json());
      if (auditRes.ok) setAuditLogs(await auditRes.json());
      if (statsRes.ok) setStats(await statsRes.json());
    } catch (err) {
      console.error("Failed to fetch data:", err);
    }
  }

  async function registerAgent(e: React.FormEvent) {
    e.preventDefault();
    if (!agentName || !agentOwner) {
      toast.error("Please fill in agent name and owner");
      return;
    }
    setLoading(true);
    try {
      const agentRes = await fetch("/api/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: agentName,
          owner: agentOwner,
          description: agentDescription,
          framework: agentFramework,
          capabilities: ["read", "write", "execute"],
          dataAccess: ["customer_data", "financial_records"],
        }),
      });
      const agent = await agentRes.json();

      await fetch("/api/approvals/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentId: agent.id,
          requestType: "agent_creation",
          riskLevel: agent.riskScore > 50 ? "high" : "medium",
          requestData: { agentName: agent.name, owner: agent.owner, framework: agent.framework },
          requiredApprovals: 1,
        }),
      });

      await fetch("/api/costs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentId: agent.id,
          provider: "openai",
          costAmount: Math.random() * 50 + 5,
          tokensUsed: Math.floor(Math.random() * 100000) + 10000,
        }),
      });

      toast.success(`Agent "${agent.name}" registered! Passport: ${agent.passportHash.slice(0, 16)}...`);
      setMessage(`Agent "${agent.name}" registered with passport hash: ${agent.passportHash.slice(0, 16)}...`);
      setAgentName("");
      setAgentOwner("");
      setAgentDescription("");
      await refreshData();
    } catch (err) {
      toast.error("Error registering agent: " + String(err));
    }
    setLoading(false);
  }

  async function approveRequest(requestId: string) {
    setLoading(true);
    try {
      await fetch("/api/approvals/decisions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId,
          approver: "admin@company.com",
          decision: "approved",
          reason: "Meets compliance requirements",
        }),
      });
      toast.success("Request approved!");
      await refreshData();
    } catch (err) {
      toast.error("Error approving: " + String(err));
    }
    setLoading(false);
  }

  async function rejectRequest(requestId: string) {
    setLoading(true);
    try {
      await fetch("/api/approvals/decisions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId,
          approver: "admin@company.com",
          decision: "rejected",
          reason: "Insufficient justification for data access",
        }),
      });
      toast.success("Request rejected.");
      await refreshData();
    } catch (err) {
      toast.error("Error rejecting: " + String(err));
    }
    setLoading(false);
  }

  async function verifyAuditChain() {
    try {
      const res = await fetch("/api/audit/verify");
      const result = await res.json();
      if (result.valid) {
        toast.success(`Audit chain verified! ${result.totalLogs} logs, integrity intact.`);
        setMessage(`✅ Audit chain verified! ${result.totalLogs} logs, integrity intact.`);
      } else {
        toast.error("Audit chain integrity BROKEN! Tampering detected.");
        setMessage("❌ Audit chain integrity BROKEN! Tampering detected.");
      }
    } catch (err) {
      toast.error("Error verifying chain: " + String(err));
    }
  }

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
      <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Interactive Demo</h1>
            <p className="text-slate-400">Experience AgentVault's governance capabilities in real-time</p>
          </div>
          <Button 
            onClick={refreshData}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
          >
            Refresh Data <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Stats Bar */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
            <StatCard label="Total Agents" value={stats.totalAgents} icon={<Shield className="h-4 w-4" />} color="cyan" />
            <StatCard label="Active" value={stats.activeAgents} icon={<CheckCircle className="h-4 w-4" />} color="green" />
            <StatCard label="Pending" value={stats.pendingApprovalCount} icon={<Activity className="h-4 w-4" />} color="amber" />
            <StatCard label="Total Cost" value={`$${stats.totalCost}`} icon={<DollarSign className="h-4 w-4" />} color="cyan" />
            <StatCard label="Avg Risk" value={stats.avgRiskScore} color="red" />
            <StatCard label="Audit Logs" value={stats.totalAuditLogs} color="cyan" />
            <StatCard label="Chain OK" value={stats.chainIntegrity ? "✅" : "❌"} color="green" />
          </div>
        )}

        {/* Message */}
        {message && (
          <div className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-lg text-cyan-300 text-sm">
            {message}
          </div>
        )}
      </section>

      {/* Tabs */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex gap-2 mb-8 border-b border-slate-800 overflow-x-auto">
          {(["register", "approve", "audit", "costs"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-medium whitespace-nowrap transition-all border-b-2 ${
                activeTab === tab
                  ? "text-white border-b-cyan-500"
                  : "text-slate-400 border-b-transparent hover:text-slate-300"
              }`}
            >
              {tab === "register" ? "Register Agent" : tab === "approve" ? "Approval Queue" : tab === "audit" ? "Audit Trail" : "Cost Tracking"}
            </button>
          ))}
        </div>

        {/* Register Tab */}
        {activeTab === "register" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="bg-slate-800/30 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Register New Agent</CardTitle>
                <CardDescription className="text-slate-400">Create a new agent identity and submit for approval</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={registerAgent} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Agent Name</label>
                    <input
                      type="text"
                      value={agentName}
                      onChange={(e) => setAgentName(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      placeholder="e.g., Customer Support Bot"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Owner</label>
                    <input
                      type="text"
                      value={agentOwner}
                      onChange={(e) => setAgentOwner(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      placeholder="e.g., engineering@company.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                    <textarea
                      value={agentDescription}
                      onChange={(e) => setAgentDescription(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      placeholder="What does this agent do?"
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Framework</label>
                    <select
                      value={agentFramework}
                      onChange={(e) => setAgentFramework(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                      <option value="langchain">LangChain</option>
                      <option value="crewai">CrewAI</option>
                      <option value="autogen">AutoGen</option>
                      <option value="openai">OpenAI SDK</option>
                      <option value="anthropic">Anthropic SDK</option>
                      <option value="manus">Manus</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>
                  <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white">
                    {loading ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Registering...</>
                    ) : (
                      <>Register Agent & Request Approval <ArrowRight className="ml-2 w-4 h-4" /></>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Agent List */}
            <Card className="bg-slate-800/30 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Registered Agents ({agents.length})</CardTitle>
                <CardDescription className="text-slate-400">All agents with their passport status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {agents.length === 0 ? (
                    <p className="text-slate-500 text-center py-8">No agents registered yet.</p>
                  ) : (
                    agents.map((agent) => (
                      <div key={agent.id} className="p-3 border border-slate-700 rounded-lg bg-slate-900/50">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-white">{agent.name}</h4>
                            <p className="text-xs text-slate-400">{agent.owner} • {agent.framework}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              agent.status === "active" ? "bg-green-500/20 text-green-300" :
                              agent.status === "rejected" ? "bg-red-500/20 text-red-300" :
                              "bg-amber-500/20 text-amber-300"
                            }`}>
                              {agent.status}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              agent.riskScore > 50 ? "bg-red-500/20 text-red-300" :
                              agent.riskScore > 30 ? "bg-amber-500/20 text-amber-300" :
                              "bg-green-500/20 text-green-300"
                            }`}>
                              Risk: {agent.riskScore}
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-slate-500 font-mono truncate">
                          Passport: {agent.passportHash}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Approve Tab */}
        {activeTab === "approve" && (
          <Card className="bg-slate-800/30 border-slate-800 mb-8">
            <CardHeader>
              <CardTitle className="text-white">Pending Approval Queue ({pendingApprovals.length})</CardTitle>
              <CardDescription className="text-slate-400">Review and approve/reject agent requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">No pending approvals.</p>
                ) : (
                  pendingApprovals.map((req) => (
                    <div key={req.id} className="p-4 border border-slate-700 rounded-lg bg-slate-900/50">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-white">{req.requestType}</h4>
                          <p className="text-sm text-slate-400">Risk Level: {req.riskLevel}</p>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-300">
                          Pending
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => approveRequest(req.id)}
                          disabled={loading}
                          className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                        >
                          Approve
                        </Button>
                        <Button
                          onClick={() => rejectRequest(req.id)}
                          disabled={loading}
                          className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white"
                        >
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Audit Tab */}
        {activeTab === "audit" && (
          <Card className="bg-slate-800/30 border-slate-800 mb-8">
            <CardHeader>
              <CardTitle className="text-white">Audit Trail</CardTitle>
              <CardDescription className="text-slate-400">Immutable record of all actions ({auditLogs.length} entries)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {auditLogs.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">No audit logs yet.</p>
                ) : (
                  <>
                    {auditLogs.map((log) => (
                      <div key={log.id} className="p-4 border border-slate-700 rounded-lg bg-slate-900/50">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-white">{log.action}</p>
                            <p className="text-sm text-slate-400">{log.actor} • {log.createdAt}</p>
                            <p className="text-xs text-slate-500 mt-2 font-mono">Hash: {log.hash.slice(0, 16)}...</p>
                          </div>
                          <Shield className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                        </div>
                      </div>
                    ))}
                    <Button
                      onClick={verifyAuditChain}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white border border-slate-700"
                    >
                      Verify Chain Integrity
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Costs Tab */}
        {activeTab === "costs" && (
          <Card className="bg-slate-800/30 border-slate-800 mb-8">
            <CardHeader>
              <CardTitle className="text-white">Cost Tracking</CardTitle>
              <CardDescription className="text-slate-400">Monitor AI spending in real-time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {agents.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">No agents to track costs for.</p>
                ) : (
                  agents.map((agent) => (
                    <div key={agent.id} className="p-4 border border-slate-700 rounded-lg bg-slate-900/50 flex items-center justify-between">
                      <div>
                        <p className="font-medium text-white">{agent.name}</p>
                        <p className="text-sm text-slate-400">Current cost: ${(Math.random() * 100).toFixed(2)}</p>
                      </div>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white"
                      >
                        Simulate Cost
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto text-center text-sm text-slate-400">
          <p>&copy; 2026 AgentVault. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
