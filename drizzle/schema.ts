import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, json, boolean, decimal } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Agent Registry - System of record for all agents
 */
export const agents = mysqlTable("agents", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  owner: varchar("owner", { length: 255 }).notNull(),
  description: text("description"),
  framework: varchar("framework", { length: 64 }), // LangChain, CrewAI, AutoGen, etc.
  status: mysqlEnum("status", ["active", "suspended", "archived"]).default("active").notNull(),
  riskScore: int("riskScore").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Agent = typeof agents.$inferSelect;
export type InsertAgent = typeof agents.$inferInsert;

/**
 * Agent Passport - Immutable identity record for each agent
 */
export const agentPassports = mysqlTable("agentPassports", {
  id: varchar("id", { length: 64 }).primaryKey(),
  agentId: varchar("agentId", { length: 64 }).notNull(),
  passportHash: varchar("passportHash", { length: 256 }).notNull(), // SHA-256 hash
  capabilities: json("capabilities").notNull(), // JSON array of capabilities
  dataAccess: json("dataAccess").notNull(), // JSON array of data sources agent can access
  approvedBy: varchar("approvedBy", { length: 255 }),
  approvalDate: timestamp("approvalDate"),
  immutable: boolean("immutable").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AgentPassport = typeof agentPassports.$inferSelect;
export type InsertAgentPassport = typeof agentPassports.$inferInsert;

/**
 * Approval Requests - Track all approval workflows
 */
export const approvalRequests = mysqlTable("approvalRequests", {
  id: varchar("id", { length: 64 }).primaryKey(),
  agentId: varchar("agentId", { length: 64 }).notNull(),
  requestType: mysqlEnum("requestType", ["agent_creation", "permission_change", "action_execution", "data_access"]).notNull(),
  status: mysqlEnum("status", ["pending", "approved", "rejected", "escalated"]).default("pending").notNull(),
  requestData: json("requestData").notNull(), // JSON payload with request details
  riskLevel: mysqlEnum("riskLevel", ["low", "medium", "high", "critical"]).default("medium"),
  requiredApprovals: int("requiredApprovals").default(1),
  currentApprovals: int("currentApprovals").default(0),
  slaDueDate: timestamp("slaDueDate"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ApprovalRequest = typeof approvalRequests.$inferSelect;
export type InsertApprovalRequest = typeof approvalRequests.$inferInsert;

/**
 * Approvals - Individual approval decisions
 */
export const approvals = mysqlTable("approvals", {
  id: varchar("id", { length: 64 }).primaryKey(),
  requestId: varchar("requestId", { length: 64 }).notNull(),
  approver: varchar("approver", { length: 255 }).notNull(),
  decision: mysqlEnum("decision", ["approved", "rejected", "pending"]).default("pending").notNull(),
  reason: text("reason"),
  approvedAt: timestamp("approvedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Approval = typeof approvals.$inferSelect;
export type InsertApproval = typeof approvals.$inferInsert;

/**
 * Approval Rules - Define when approvals are required
 */
export const approvalRules = mysqlTable("approvalRules", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  conditions: json("conditions").notNull(), // JSON object with rule conditions
  requiredApprovals: int("requiredApprovals").default(1),
  approverRole: varchar("approverRole", { length: 64 }),
  active: boolean("active").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ApprovalRule = typeof approvalRules.$inferSelect;
export type InsertApprovalRule = typeof approvalRules.$inferInsert;

/**
 * Approval Policies - Define agent behavior policies
 */
export const approvalPolicies = mysqlTable("approvalPolicies", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  policyRules: json("policyRules").notNull(), // JSON array of policy rules
  enforcement: mysqlEnum("enforcement", ["block", "alert", "require_approval"]).default("require_approval"),
  active: boolean("active").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ApprovalPolicy = typeof approvalPolicies.$inferSelect;
export type InsertApprovalPolicy = typeof approvalPolicies.$inferInsert;

/**
 * Policy Violations - Track policy breaches
 */
export const policyViolations = mysqlTable("policyViolations", {
  id: varchar("id", { length: 64 }).primaryKey(),
  agentId: varchar("agentId", { length: 64 }).notNull(),
  policyId: varchar("policyId", { length: 64 }).notNull(),
  violationType: varchar("violationType", { length: 255 }).notNull(),
  severity: mysqlEnum("severity", ["low", "medium", "high", "critical"]).default("medium"),
  details: json("details"),
  resolved: boolean("resolved").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PolicyViolation = typeof policyViolations.$inferSelect;
export type InsertPolicyViolation = typeof policyViolations.$inferInsert;

/**
 * Escalation Paths - Define escalation hierarchies
 */
export const escalationPaths = mysqlTable("escalationPaths", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  levels: json("levels").notNull(), // JSON array of escalation levels with approvers
  active: boolean("active").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type EscalationPath = typeof escalationPaths.$inferSelect;
export type InsertEscalationPath = typeof escalationPaths.$inferInsert;

/**
 * Escalations - Track escalation events
 */
export const escalations = mysqlTable("escalations", {
  id: varchar("id", { length: 64 }).primaryKey(),
  requestId: varchar("requestId", { length: 64 }).notNull(),
  escalationPathId: varchar("escalationPathId", { length: 64 }).notNull(),
  currentLevel: int("currentLevel").default(0),
  escalatedTo: varchar("escalatedTo", { length: 255 }).notNull(),
  reason: text("reason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Escalation = typeof escalations.$inferSelect;
export type InsertEscalation = typeof escalations.$inferInsert;

/**
 * Audit Log - Immutable record of all changes
 */
export const auditLogs = mysqlTable("auditLogs", {
  id: varchar("id", { length: 64 }).primaryKey(),
  agentId: varchar("agentId", { length: 64 }),
  requestId: varchar("requestId", { length: 64 }),
  actor: varchar("actor", { length: 255 }).notNull(),
  action: varchar("action", { length: 255 }).notNull(),
  oldValues: json("oldValues"),
  newValues: json("newValues"),
  previousHash: varchar("previousHash", { length: 256 }), // Hash chain for immutability
  currentHash: varchar("currentHash", { length: 256 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AuditLog = typeof auditLogs.$inferSelect;
export type InsertAuditLog = typeof auditLogs.$inferInsert;

/**
 * Cost Tracking - Track agent costs and ROI
 */
export const costTracking = mysqlTable("costTracking", {
  id: varchar("id", { length: 64 }).primaryKey(),
  agentId: varchar("agentId", { length: 64 }).notNull(),
  provider: varchar("provider", { length: 64 }), // OpenAI, Anthropic, etc.
  costAmount: decimal("costAmount", { precision: 10, scale: 4 }).notNull(),
  tokensUsed: int("tokensUsed"),
  executionsCount: int("executionsCount").default(1),
  month: varchar("month", { length: 7 }), // YYYY-MM format
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CostTracking = typeof costTracking.$inferSelect;
export type InsertCostTracking = typeof costTracking.$inferInsert;

/**
 * Webhooks - Store webhook configurations for agent integration
 */
export const webhooks = mysqlTable("webhooks", {
  id: varchar("id", { length: 64 }).primaryKey(),
  agentId: varchar("agentId", { length: 64 }).notNull(),
  url: varchar("url", { length: 512 }).notNull(),
  events: json("events").notNull(), // JSON array of events to trigger on
  active: boolean("active").default(true),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Webhook = typeof webhooks.$inferSelect;
export type InsertWebhook = typeof webhooks.$inferInsert;

/**
 * Webhook Logs - Track webhook invocations
 */
export const webhookLogs = mysqlTable("webhookLogs", {
  id: varchar("id", { length: 64 }).primaryKey(),
  webhookId: varchar("webhookId", { length: 64 }).notNull(),
  event: varchar("event", { length: 255 }).notNull(),
  payload: json("payload"),
  response: json("response"),
  status: int("status"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type WebhookLog = typeof webhookLogs.$inferSelect;
export type InsertWebhookLog = typeof webhookLogs.$inferInsert;
