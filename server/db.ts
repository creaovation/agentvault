import { eq, and, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, agents, approvalRequests, approvals, auditLogs, agentPassports, costTracking } from "../drizzle/schema";
// ENV helper not available; use process.env directly
const ENV = { ownerOpenId: process.env.OWNER_OPEN_ID || '' };
import { createHash } from 'crypto';
import { nanoid } from 'nanoid';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============== AGENT FUNCTIONS ==============

export async function createAgent(agentData: {
  name: string;
  owner: string;
  description?: string;
  framework?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const agentId = nanoid();
  const agent = {
    id: agentId,
    name: agentData.name,
    owner: agentData.owner,
    description: agentData.description || null,
    framework: agentData.framework || null,
    status: 'active' as const,
    riskScore: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  await db.insert(agents).values(agent);
  return agent;
}

export async function getAgent(agentId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(agents).where(eq(agents.id, agentId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function listAgents() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select().from(agents);
}

// ============== APPROVAL REQUEST FUNCTIONS ==============

export async function createApprovalRequest(requestData: {
  agentId: string;
  requestType: 'agent_creation' | 'permission_change' | 'action_execution' | 'data_access';
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  requestData: Record<string, any>;
  requiredApprovals?: number;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const requestId = nanoid();
  const slaDueDate = new Date();
  slaDueDate.setHours(slaDueDate.getHours() + 24); // 24-hour SLA

  const request = {
    id: requestId,
    agentId: requestData.agentId,
    requestType: requestData.requestType,
    status: 'pending' as const,
    requestData: requestData.requestData,
    riskLevel: requestData.riskLevel,
    requiredApprovals: requestData.requiredApprovals || 1,
    currentApprovals: 0,
    slaDueDate,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  await db.insert(approvalRequests).values(request);

  // Log the action
  await logAuditAction({
    agentId: requestData.agentId,
    requestId,
    actor: 'system',
    action: 'approval_request_created',
    newValues: request,
  });

  return request;
}

export async function getApprovalRequest(requestId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(approvalRequests).where(eq(approvalRequests.id, requestId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function listPendingApprovals() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.select()
    .from(approvalRequests)
    .where(eq(approvalRequests.status, 'pending'))
    .orderBy(desc(approvalRequests.createdAt));
}

export async function submitApproval(requestId: string, approvalData: {
  approver: string;
  decision: 'approved' | 'rejected';
  reason?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const approvalId = nanoid();
  const approval = {
    id: approvalId,
    requestId,
    approver: approvalData.approver,
    decision: approvalData.decision,
    reason: approvalData.reason || null,
    approvedAt: approvalData.decision === 'approved' ? new Date() : null,
    createdAt: new Date(),
  };

  await db.insert(approvals).values(approval);

  // Update the approval request
  const request = await getApprovalRequest(requestId);
  if (request) {
    const newApprovals = approvalData.decision === 'approved' ? (request.currentApprovals ?? 0) + 1 : (request.currentApprovals ?? 0);
    const newStatus = newApprovals >= (request.requiredApprovals ?? 1) ? 'approved' : 'pending';

    await db.update(approvalRequests)
      .set({
        currentApprovals: newApprovals,
        status: newStatus,
        updatedAt: new Date(),
      })
      .where(eq(approvalRequests.id, requestId));

    // Log the action
    await logAuditAction({
      agentId: request.agentId,
      requestId,
      actor: approvalData.approver,
      action: `approval_${approvalData.decision}`,
      oldValues: { currentApprovals: request.currentApprovals, status: request.status },
      newValues: { currentApprovals: newApprovals, status: newStatus },
    });
  }

  return approval;
}

// ============== AUDIT LOG FUNCTIONS ==============

function generateHash(data: any): string {
  return createHash('sha256').update(JSON.stringify(data)).digest('hex');
}

export async function logAuditAction(data: {
  agentId?: string;
  requestId?: string;
  actor: string;
  action: string;
  oldValues?: Record<string, any>;
  newValues?: Record<string, any>;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const logId = nanoid();
  const currentHash = generateHash({
    agentId: data.agentId,
    requestId: data.requestId,
    actor: data.actor,
    action: data.action,
    newValues: data.newValues,
  });

  // Get the previous hash for chain linking
  const previousLogs = await db.select()
    .from(auditLogs)
    .orderBy(desc(auditLogs.createdAt))
    .limit(1);

  const previousHash = previousLogs.length > 0 ? previousLogs[0].currentHash : null;

  const log = {
    id: logId,
    agentId: data.agentId || null,
    requestId: data.requestId || null,
    actor: data.actor,
    action: data.action,
    oldValues: data.oldValues || null,
    newValues: data.newValues || null,
    previousHash,
    currentHash,
    createdAt: new Date(),
  };

  await db.insert(auditLogs).values(log);
  return log;
}

export async function getAuditLogs(agentId?: string, limit: number = 50) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (agentId) {
    return await db.select().from(auditLogs)
      .where(eq(auditLogs.agentId, agentId))
      .orderBy(desc(auditLogs.createdAt))
      .limit(limit);
  }

  return await db.select().from(auditLogs)
    .orderBy(desc(auditLogs.createdAt))
    .limit(limit);
}

// ============== COST TRACKING FUNCTIONS ==============

export async function trackCost(costData: {
  agentId: string;
  provider: string;
  costAmount: number;
  tokensUsed?: number;
  month?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const costId = nanoid();
  const month = costData.month || new Date().toISOString().slice(0, 7); // YYYY-MM

  const cost = {
    id: costId,
    agentId: costData.agentId,
    provider: costData.provider,
    costAmount: costData.costAmount.toString(),
    tokensUsed: costData.tokensUsed || null,
    executionsCount: 1,
    month,
    createdAt: new Date(),
  };

  await db.insert(costTracking).values(cost);
  return cost;
}

export async function getAgentCosts(agentId: string, month?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (month) {
    return await db.select().from(costTracking)
      .where(and(eq(costTracking.agentId, agentId), eq(costTracking.month, month)));
  }

  return await db.select().from(costTracking)
    .where(eq(costTracking.agentId, agentId));
}
