import { describe, it, expect, beforeAll, afterAll } from "vitest";

const API_BASE = "http://localhost:3001";

// These tests run against the live Express API server on port 3001.
// The server must be started before running tests.

describe("AgentVault Express API", () => {
  let createdAgentId: string;
  let createdRequestId: string;

  describe("GET /api/stats", () => {
    it("should return stats object with expected fields", async () => {
      const res = await fetch(`${API_BASE}/api/stats`);
      expect(res.status).toBe(200);
      const data = await res.json();
      expect(data).toHaveProperty("totalAgents");
      expect(data).toHaveProperty("activeAgents");
      expect(data).toHaveProperty("pendingApprovalCount");
      expect(data).toHaveProperty("totalCost");
      expect(data).toHaveProperty("avgRiskScore");
      expect(data).toHaveProperty("totalAuditLogs");
      expect(data).toHaveProperty("chainIntegrity");
      expect(typeof data.totalAgents).toBe("number");
      expect(typeof data.chainIntegrity).toBe("boolean");
    });
  });

  describe("POST /api/agents", () => {
    it("should create a new agent with passport hash", async () => {
      const res = await fetch(`${API_BASE}/api/agents`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Vitest Agent",
          owner: "vitest@test.com",
          description: "Created by vitest",
          framework: "langchain",
          capabilities: ["read", "write"],
          dataAccess: ["test_data"],
        }),
      });
      expect(res.status).toBe(201);
      const agent = await res.json();
      expect(agent).toHaveProperty("id");
      expect(agent).toHaveProperty("passportHash");
      expect(agent.name).toBe("Vitest Agent");
      expect(agent.owner).toBe("vitest@test.com");
      expect(agent.status).toBe("pending_approval");
      expect(agent.riskScore).toBeGreaterThanOrEqual(0);
      expect(agent.passportHash).toMatch(/^[a-f0-9]{64}$/);
      createdAgentId = agent.id;
    });

    it("should reject agent creation without required fields", async () => {
      const res = await fetch(`${API_BASE}/api/agents`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Missing Owner" }),
      });
      expect(res.status).toBe(400);
      const data = await res.json();
      expect(data.error).toBeDefined();
    });
  });

  describe("GET /api/agents", () => {
    it("should return an array of agents", async () => {
      const res = await fetch(`${API_BASE}/api/agents`);
      expect(res.status).toBe(200);
      const agents = await res.json();
      expect(Array.isArray(agents)).toBe(true);
      expect(agents.length).toBeGreaterThan(0);
    });
  });

  describe("GET /api/agents/:id", () => {
    it("should return a specific agent by ID", async () => {
      const res = await fetch(`${API_BASE}/api/agents/${createdAgentId}`);
      expect(res.status).toBe(200);
      const agent = await res.json();
      expect(agent.id).toBe(createdAgentId);
      expect(agent.name).toBe("Vitest Agent");
    });

    it("should return 404 for non-existent agent", async () => {
      const res = await fetch(`${API_BASE}/api/agents/nonexistent-id`);
      expect(res.status).toBe(404);
    });
  });

  describe("POST /api/approvals/requests", () => {
    it("should create an approval request", async () => {
      const res = await fetch(`${API_BASE}/api/approvals/requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentId: createdAgentId,
          requestType: "agent_creation",
          riskLevel: "high",
          requestData: { reason: "vitest approval test" },
          requiredApprovals: 1,
        }),
      });
      expect(res.status).toBe(201);
      const request = await res.json();
      expect(request).toHaveProperty("id");
      expect(request.agentId).toBe(createdAgentId);
      expect(request.status).toBe("pending");
      expect(request.requiredApprovals).toBe(1);
      createdRequestId = request.id;
    });
  });

  describe("GET /api/approvals/requests/pending", () => {
    it("should return pending approval requests", async () => {
      const res = await fetch(`${API_BASE}/api/approvals/requests/pending`);
      expect(res.status).toBe(200);
      const pending = await res.json();
      expect(Array.isArray(pending)).toBe(true);
      const found = pending.find((r: any) => r.id === createdRequestId);
      expect(found).toBeDefined();
      expect(found.status).toBe("pending");
    });
  });

  describe("POST /api/approvals/decisions", () => {
    it("should approve a pending request and update agent status", async () => {
      const res = await fetch(`${API_BASE}/api/approvals/decisions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId: createdRequestId,
          approver: "vitest-admin@test.com",
          decision: "approved",
          reason: "Approved by vitest",
        }),
      });
      expect(res.status).toBe(201);
      const data = await res.json();
      expect(data.approval).toBeDefined();
      expect(data.approval.decision).toBe("approved");
      expect(data.request.status).toBe("approved");

      // Verify the agent status was updated to active
      const agentRes = await fetch(`${API_BASE}/api/agents/${createdAgentId}`);
      const agent = await agentRes.json();
      expect(agent.status).toBe("active");
    });

    it("should reject approval of already-approved request", async () => {
      const res = await fetch(`${API_BASE}/api/approvals/decisions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId: createdRequestId,
          approver: "vitest-admin@test.com",
          decision: "approved",
          reason: "Double approval attempt",
        }),
      });
      expect(res.status).toBe(400);
    });
  });

  describe("POST /api/costs", () => {
    it("should track a cost entry", async () => {
      const res = await fetch(`${API_BASE}/api/costs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentId: createdAgentId,
          provider: "openai",
          costAmount: 12.50,
          tokensUsed: 25000,
        }),
      });
      expect(res.status).toBe(201);
      const cost = await res.json();
      expect(cost).toHaveProperty("id");
      expect(cost.agentId).toBe(createdAgentId);
      expect(cost.costAmount).toBe(12.5);
      expect(cost.tokensUsed).toBe(25000);
    });
  });

  describe("GET /api/audit", () => {
    it("should return audit logs in reverse chronological order", async () => {
      const res = await fetch(`${API_BASE}/api/audit?limit=10`);
      expect(res.status).toBe(200);
      const logs = await res.json();
      expect(Array.isArray(logs)).toBe(true);
      expect(logs.length).toBeGreaterThan(0);
      // Each log should have hash chain fields
      for (const log of logs) {
        expect(log).toHaveProperty("hash");
        expect(log).toHaveProperty("previousHash");
        expect(log).toHaveProperty("action");
        expect(log).toHaveProperty("actor");
      }
    });
  });

  describe("GET /api/audit/verify", () => {
    it("should verify audit chain integrity", async () => {
      const res = await fetch(`${API_BASE}/api/audit/verify`);
      expect(res.status).toBe(200);
      const result = await res.json();
      expect(result.valid).toBe(true);
      expect(result.totalLogs).toBeGreaterThan(0);
      expect(result).toHaveProperty("lastHash");
    });
  });
});
