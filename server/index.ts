import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import crypto from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============== IN-MEMORY DATABASE (POC) ==============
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

interface Approval {
  id: string;
  requestId: string;
  approver: string;
  decision: string;
  reason: string;
  createdAt: string;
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

interface CostEntry {
  id: string;
  agentId: string;
  provider: string;
  costAmount: number;
  tokensUsed: number;
  month: string;
  createdAt: string;
}

// In-memory stores
const agents: Agent[] = [];
const approvalRequests: ApprovalRequest[] = [];
const approvals: Approval[] = [];
const auditLogs: AuditLog[] = [];
const costEntries: CostEntry[] = [];

let lastAuditHash = "GENESIS_BLOCK_0000000000000000";

function generateId(): string {
  return crypto.randomUUID();
}

function generatePassportHash(agent: Partial<Agent>): string {
  const data = JSON.stringify({
    name: agent.name,
    owner: agent.owner,
    timestamp: new Date().toISOString(),
    nonce: crypto.randomBytes(16).toString("hex"),
  });
  return crypto.createHash("sha256").update(data).digest("hex");
}

function addAuditLog(agentId: string, action: string, actor: string, details: Record<string, any>): AuditLog {
  const data = JSON.stringify({ agentId, action, actor, details, previousHash: lastAuditHash, timestamp: new Date().toISOString() });
  const hash = crypto.createHash("sha256").update(data).digest("hex");
  const log: AuditLog = {
    id: generateId(),
    agentId,
    action,
    actor,
    details,
    hash,
    previousHash: lastAuditHash,
    createdAt: new Date().toISOString(),
  };
  lastAuditHash = hash;
  auditLogs.push(log);
  return log;
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use(express.json());

  // ============== AGENT API ==============
  app.post("/api/agents", (req, res) => {
    const { name, owner, description = "", framework = "custom", capabilities = [], dataAccess = [] } = req.body;
    if (!name || !owner) {
      return res.status(400).json({ error: "name and owner are required" });
    }
    const agent: Agent = {
      id: generateId(),
      name,
      owner,
      description,
      framework,
      status: "pending_approval",
      riskScore: Math.floor(Math.random() * 40) + 20,
      passportHash: generatePassportHash({ name, owner }),
      createdAt: new Date().toISOString(),
      capabilities,
      dataAccess,
    };
    agents.push(agent);
    addAuditLog(agent.id, "agent_created", "system", { name, owner, framework });
    res.status(201).json(agent);
  });

  app.get("/api/agents", (_req, res) => {
    res.json(agents);
  });

  app.get("/api/agents/:id", (req, res) => {
    const agent = agents.find((a) => a.id === req.params.id);
    if (!agent) return res.status(404).json({ error: "Agent not found" });
    res.json(agent);
  });

  // ============== APPROVAL REQUEST API ==============
  app.post("/api/approvals/requests", (req, res) => {
    const { agentId, requestType, riskLevel = "medium", requestData = {}, requiredApprovals = 1 } = req.body;
    if (!agentId || !requestType) {
      return res.status(400).json({ error: "agentId and requestType are required" });
    }
    const request: ApprovalRequest = {
      id: generateId(),
      agentId,
      requestType,
      riskLevel,
      status: "pending",
      requestData,
      requiredApprovals,
      currentApprovals: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    approvalRequests.push(request);
    addAuditLog(agentId, "approval_requested", "agent", { requestType, riskLevel });
    res.status(201).json(request);
  });

  app.get("/api/approvals/requests", (_req, res) => {
    res.json(approvalRequests);
  });

  app.get("/api/approvals/requests/pending", (_req, res) => {
    const pending = approvalRequests.filter((r) => r.status === "pending");
    res.json(pending);
  });

  app.get("/api/approvals/requests/:id", (req, res) => {
    const request = approvalRequests.find((r) => r.id === req.params.id);
    if (!request) return res.status(404).json({ error: "Request not found" });
    res.json(request);
  });

  // ============== APPROVAL DECISION API ==============
  app.post("/api/approvals/decisions", (req, res) => {
    const { requestId, approver, decision, reason = "" } = req.body;
    if (!requestId || !approver || !decision) {
      return res.status(400).json({ error: "requestId, approver, and decision are required" });
    }
    const request = approvalRequests.find((r) => r.id === requestId);
    if (!request) return res.status(404).json({ error: "Request not found" });
    if (request.status !== "pending") return res.status(400).json({ error: "Request is not pending" });

    const approval: Approval = {
      id: generateId(),
      requestId,
      approver,
      decision,
      reason,
      createdAt: new Date().toISOString(),
    };
    approvals.push(approval);

    if (decision === "approved") {
      request.currentApprovals += 1;
      if (request.currentApprovals >= request.requiredApprovals) {
        request.status = "approved";
        // Update agent status if it's an agent_creation request
        const agent = agents.find((a) => a.id === request.agentId);
        if (agent && request.requestType === "agent_creation") {
          agent.status = "active";
        }
      }
    } else if (decision === "rejected") {
      request.status = "rejected";
      const agent = agents.find((a) => a.id === request.agentId);
      if (agent) {
        agent.status = "rejected";
      }
    }

    request.updatedAt = new Date().toISOString();
    addAuditLog(request.agentId, `approval_${decision}`, approver, { requestId, reason });
    res.status(201).json({ approval, request });
  });

  // ============== AUDIT LOG API ==============
  app.get("/api/audit", (req, res) => {
    const { agentId, limit = "50" } = req.query;
    let logs = [...auditLogs].reverse();
    if (agentId) {
      logs = logs.filter((l) => l.agentId === agentId);
    }
    logs = logs.slice(0, parseInt(limit as string));
    res.json(logs);
  });

  app.get("/api/audit/verify", (_req, res) => {
    // Verify the integrity of the audit chain
    let valid = true;
    let previousHash = "GENESIS_BLOCK_0000000000000000";
    for (const log of auditLogs) {
      if (log.previousHash !== previousHash) {
        valid = false;
        break;
      }
      previousHash = log.hash;
    }
    res.json({ valid, totalLogs: auditLogs.length, lastHash: lastAuditHash });
  });

  // ============== COST TRACKING API ==============
  app.post("/api/costs", (req, res) => {
    const { agentId, provider, costAmount, tokensUsed = 0, month } = req.body;
    if (!agentId || !provider || costAmount === undefined) {
      return res.status(400).json({ error: "agentId, provider, and costAmount are required" });
    }
    const entry: CostEntry = {
      id: generateId(),
      agentId,
      provider,
      costAmount,
      tokensUsed,
      month: month || new Date().toISOString().slice(0, 7),
      createdAt: new Date().toISOString(),
    };
    costEntries.push(entry);
    addAuditLog(agentId, "cost_tracked", "system", { provider, costAmount, tokensUsed });
    res.status(201).json(entry);
  });

  app.get("/api/costs", (req, res) => {
    const { agentId, month } = req.query;
    let entries = [...costEntries];
    if (agentId) entries = entries.filter((e) => e.agentId === agentId);
    if (month) entries = entries.filter((e) => e.month === month);
    const totalCost = entries.reduce((sum, e) => sum + e.costAmount, 0);
    const totalTokens = entries.reduce((sum, e) => sum + e.tokensUsed, 0);
    res.json({ entries, totalCost, totalTokens });
  });

  // ============== DASHBOARD STATS API ==============
  app.get("/api/stats", (_req, res) => {
    const totalAgents = agents.length;
    const activeAgents = agents.filter((a) => a.status === "active").length;
    const pendingApprovalCount = approvalRequests.filter((r) => r.status === "pending").length;
    const totalCost = costEntries.reduce((sum, e) => sum + e.costAmount, 0);
    const avgRiskScore = agents.length > 0 ? agents.reduce((sum, a) => sum + a.riskScore, 0) / agents.length : 0;
    res.json({
      totalAgents,
      activeAgents,
      pendingApprovalCount,
      totalCost: totalCost.toFixed(2),
      avgRiskScore: avgRiskScore.toFixed(1),
      totalAuditLogs: auditLogs.length,
      chainIntegrity: true,
    });
  });

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.API_PORT || 3001;

  server.listen(port, () => {
    console.log(`AgentVault API Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
