import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, CheckCircle, Shield, DollarSign, Activity } from "lucide-react";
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">AgentVault POC Dashboard</h1>
            <p className="text-slate-600 mt-1">Proof of Concept: AI Agent Governance Platform</p>
          </div>
          <Button onClick={refreshData} variant="outline">Refresh Data</Button>
        </div>

        {/* Stats Bar */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mt-6">
            <StatCard label="Total Agents" value={stats.totalAgents} icon={<Shield className="h-4 w-4" />} />
            <StatCard label="Active" value={stats.activeAgents} color="green" icon={<CheckCircle className="h-4 w-4" />} />
            <StatCard label="Pending" value={stats.pendingApprovalCount} color="amber" icon={<Activity className="h-4 w-4" />} />
            <StatCard label="Total Cost" value={`$${stats.totalCost}`} icon={<DollarSign className="h-4 w-4" />} />
            <StatCard label="Avg Risk" value={stats.avgRiskScore} color="red" />
            <StatCard label="Audit Logs" value={stats.totalAuditLogs} />
            <StatCard label="Chain OK" value={stats.chainIntegrity ? "✅" : "❌"} color="green" />
          </div>
        )}

        {/* Message */}
        {message && (
          <div className="mt-4 p-3 bg-teal-50 border border-teal-200 rounded-lg text-teal-800 text-sm">
            {message}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto">
        <div className="flex gap-2 mb-6 flex-wrap">
          {(["register", "approve", "audit", "costs"] as const).map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? "default" : "outline"}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "register" ? "Register Agent" : tab === "approve" ? "Approval Queue" : tab === "audit" ? "Audit Trail" : "Cost Tracking"}
            </Button>
          ))}
        </div>

        {/* Register Tab */}
        {activeTab === "register" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Register New Agent</CardTitle>
                <CardDescription>Create a new agent identity and submit for approval</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={registerAgent} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Agent Name</label>
                    <input
                      type="text"
                      value={agentName}
                      onChange={(e) => setAgentName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="e.g., Customer Support Bot"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Owner</label>
                    <input
                      type="text"
                      value={agentOwner}
                      onChange={(e) => setAgentOwner(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="e.g., engineering@company.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                    <textarea
                      value={agentDescription}
                      onChange={(e) => setAgentDescription(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      placeholder="What does this agent do?"
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Framework</label>
                    <select
                      value={agentFramework}
                      onChange={(e) => setAgentFramework(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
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
                  <Button type="submit" disabled={loading} className="w-full bg-teal-600 hover:bg-teal-700">
                    {loading ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Registering...</>
                    ) : (
                      "Register Agent & Request Approval"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Agent List */}
            <Card>
              <CardHeader>
                <CardTitle>Registered Agents ({agents.length})</CardTitle>
                <CardDescription>All agents with their passport status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {agents.length === 0 ? (
                    <p className="text-slate-500 text-center py-8">No agents registered yet.</p>
                  ) : (
                    agents.map((agent) => (
                      <div key={agent.id} className="p-3 border border-slate-200 rounded-lg bg-white">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-slate-900">{agent.name}</h4>
                            <p className="text-xs text-slate-500">{agent.owner} &bull; {agent.framework}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              agent.status === "active" ? "bg-green-100 text-green-700" :
                              agent.status === "rejected" ? "bg-red-100 text-red-700" :
                              "bg-amber-100 text-amber-700"
                            }`}>
                              {agent.status}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              agent.riskScore > 50 ? "bg-red-100 text-red-700" :
                              agent.riskScore > 30 ? "bg-amber-100 text-amber-700" :
                              "bg-green-100 text-green-700"
                            }`}>
                              Risk: {agent.riskScore}
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-slate-400 font-mono truncate">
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
          <Card>
            <CardHeader>
              <CardTitle>Pending Approval Queue ({pendingApprovals.length})</CardTitle>
              <CardDescription>Review and approve/reject agent requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApprovals.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">No pending approvals. All clear!</p>
                ) : (
                  pendingApprovals.map((request) => {
                    const agent = agents.find((a) => a.id === request.agentId);
                    return (
                      <div key={request.id} className="p-4 border border-amber-200 rounded-lg bg-amber-50">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                          <div>
                            <h4 className="font-medium text-slate-900">
                              {request.requestType.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                            </h4>
                            <p className="text-sm text-slate-600">
                              Agent: {agent?.name || request.agentId} &bull; Risk: <span className="font-semibold">{request.riskLevel}</span>
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                              Requested: {new Date(request.createdAt).toLocaleString()}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => approveRequest(request.id)}
                              disabled={loading}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => rejectRequest(request.id)}
                              disabled={loading}
                            >
                              Reject
                            </Button>
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-slate-500 font-mono bg-white p-2 rounded overflow-x-auto">
                          {JSON.stringify(request.requestData, null, 2)}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Audit Tab */}
        {activeTab === "audit" && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Immutable Audit Trail</CardTitle>
                  <CardDescription>Cryptographically linked chain of all agent actions</CardDescription>
                </div>
                <Button onClick={verifyAuditChain} variant="outline" size="sm">
                  Verify Chain Integrity
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {auditLogs.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">No audit logs yet. Register an agent to start.</p>
                ) : (
                  auditLogs.map((log, index) => (
                    <div key={log.id} className="p-3 border border-slate-200 rounded-lg bg-white">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${
                            log.action.includes("created") ? "bg-blue-500" :
                            log.action.includes("approved") ? "bg-green-500" :
                            log.action.includes("rejected") ? "bg-red-500" :
                            "bg-slate-400"
                          }`} />
                          <span className="font-medium text-sm text-slate-900">
                            {log.action.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                          </span>
                        </div>
                        <span className="text-xs text-slate-500">
                          {new Date(log.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-slate-600">
                        Actor: <span className="font-medium">{log.actor}</span>
                      </div>
                      <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-1 text-xs font-mono text-slate-400">
                        <div className="truncate">Hash: {log.hash.slice(0, 32)}...</div>
                        <div className="truncate">Prev: {log.previousHash.slice(0, 32)}...</div>
                      </div>
                      {index < auditLogs.length - 1 && (
                        <div className="flex justify-center mt-2">
                          <span className="text-slate-300 text-xs">&#x2B07; chain link &#x2B07;</span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Costs Tab */}
        {activeTab === "costs" && (
          <Card>
            <CardHeader>
              <CardTitle>Cost Tracking (FinOps)</CardTitle>
              <CardDescription>Track and manage AI agent operational costs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {agents.length === 0 ? (
                  <p className="text-slate-500 text-center py-8">No agents registered yet.</p>
                ) : (
                  agents.map((agent) => (
                    <div key={agent.id} className="p-4 border border-slate-200 rounded-lg bg-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-slate-900">{agent.name}</h4>
                          <p className="text-sm text-slate-500">{agent.framework} &bull; {agent.owner}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={async () => {
                            await fetch("/api/costs", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                agentId: agent.id,
                                provider: "openai",
                                costAmount: Math.random() * 25 + 2,
                                tokensUsed: Math.floor(Math.random() * 50000) + 5000,
                              }),
                            });
                            toast.success(`Cost tracked for ${agent.name}`);
                            await refreshData();
                          }}
                        >
                          + Simulate Cost
                        </Button>
                      </div>
                    </div>
                  ))
                )}
                {stats && (
                  <div className="mt-4 p-4 bg-teal-50 border border-teal-200 rounded-lg">
                    <h4 className="font-medium text-teal-900">Total Platform Cost</h4>
                    <p className="text-2xl font-bold text-teal-700">${stats.totalCost}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color = "slate", icon }: { label: string; value: string | number; color?: string; icon?: React.ReactNode }) {
  const colorClasses: Record<string, string> = {
    slate: "bg-white border-slate-200",
    green: "bg-green-50 border-green-200",
    amber: "bg-amber-50 border-amber-200",
    red: "bg-red-50 border-red-200",
  };
  return (
    <div className={`p-3 rounded-lg border ${colorClasses[color] || colorClasses.slate}`}>
      <div className="flex items-center gap-1 mb-1">
        {icon && <span className="text-slate-500">{icon}</span>}
        <p className="text-xs text-slate-500">{label}</p>
      </div>
      <p className="text-lg font-bold text-slate-900">{value}</p>
    </div>
  );
}
