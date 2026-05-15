import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Menu, X, Plus, Search, Filter, MoreHorizontal, CheckCircle, AlertCircle, Clock } from "lucide-react";

interface Agent {
  id: string;
  name: string;
  owner: string;
  status: "active" | "pending" | "inactive";
  riskScore: number;
  cost: number;
  lastActivity: string;
}

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchAgents();
  }, []);

  async function fetchAgents() {
    try {
      const res = await fetch("/api/agents");
      const data = await res.json();
      setAgents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch agents:", err);
      setAgents([]);
    } finally {
      setLoading(false);
    }
  }

  const filteredAgents = agents.filter(agent =>
    agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.owner.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalCost = agents.reduce((sum, a) => sum + (a.cost || 0), 0);
  const activeCount = agents.filter(a => a.status === "active").length;
  const pendingCount = agents.filter(a => a.status === "pending").length;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case "pending":
        return <Clock className="w-4 h-4 text-amber-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      active: "bg-green-100 text-green-800",
      pending: "bg-amber-100 text-amber-800",
      inactive: "bg-slate-100 text-slate-800"
    };
    return styles[status] || styles.inactive;
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white border-r border-slate-200 transition-all duration-300 flex flex-col`}>
        <div className="h-16 border-b border-slate-200 flex items-center justify-between px-4">
          {sidebarOpen && <span className="font-bold text-slate-900">AgentVault</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-600 hover:text-slate-900">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {[
            { label: "Dashboard", icon: "📊", active: true },
            { label: "Agents", icon: "🤖", active: false },
            { label: "Approvals", icon: "✓", active: false },
            { label: "Audit Trail", icon: "📋", active: false },
            { label: "Settings", icon: "⚙️", active: false }
          ].map((item, i) => (
            <button
              key={i}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                item.active
                  ? 'bg-teal-50 text-teal-700'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        {sidebarOpen && (
          <div className="p-4 border-t border-slate-200">
            <div className="text-xs text-slate-600 mb-3">Logged in as</div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                A
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-900 truncate">Admin User</div>
                <div className="text-xs text-slate-600 truncate">admin@company.com</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <Button className="bg-teal-600 hover:bg-teal-700">
            <Plus className="w-4 h-4 mr-2" />
            New Agent
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-8">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-blue-50 border-0">
              <CardContent className="pt-6">
                <div className="text-sm text-slate-600 mb-1">Total Agents</div>
                <div className="text-3xl font-bold text-slate-900">{agents.length}</div>
              </CardContent>
            </Card>
            <Card className="bg-green-50 border-0">
              <CardContent className="pt-6">
                <div className="text-sm text-slate-600 mb-1">Active</div>
                <div className="text-3xl font-bold text-slate-900">{activeCount}</div>
              </CardContent>
            </Card>
            <Card className="bg-amber-50 border-0">
              <CardContent className="pt-6">
                <div className="text-sm text-slate-600 mb-1">Pending Approval</div>
                <div className="text-3xl font-bold text-slate-900">{pendingCount}</div>
              </CardContent>
            </Card>
            <Card className="bg-purple-50 border-0">
              <CardContent className="pt-6">
                <div className="text-sm text-slate-600 mb-1">Total Cost (MTD)</div>
                <div className="text-3xl font-bold text-slate-900">${totalCost.toFixed(2)}</div>
              </CardContent>
            </Card>
          </div>

          {/* Agents Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Agents</CardTitle>
                  <p className="text-sm text-slate-600 mt-1">Manage and monitor all AI agents</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search agents..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8 text-slate-600">Loading agents...</div>
              ) : filteredAgents.length === 0 ? (
                <div className="text-center py-8 text-slate-600">No agents found</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Name</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Owner</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Risk Score</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Cost</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Last Activity</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-slate-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAgents.map((agent) => (
                        <tr key={agent.id} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="py-3 px-4 text-sm text-slate-900 font-medium">{agent.name}</td>
                          <td className="py-3 px-4 text-sm text-slate-600">{agent.owner}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-2">
                              {getStatusIcon(agent.status)}
                              <span className={`text-xs font-medium px-2 py-1 rounded ${getStatusBadge(agent.status)}`}>
                                {agent.status}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-slate-600">{agent.riskScore}</td>
                          <td className="py-3 px-4 text-sm text-slate-600">${(agent.cost || 0).toFixed(2)}</td>
                          <td className="py-3 px-4 text-sm text-slate-600">{agent.lastActivity}</td>
                          <td className="py-3 px-4 text-right">
                            <button className="text-slate-400 hover:text-slate-600">
                              <MoreHorizontal className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
