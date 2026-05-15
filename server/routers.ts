import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  createAgent,
  getAgent,
  listAgents,
  createApprovalRequest,
  getApprovalRequest,
  listPendingApprovals,
  submitApproval,
  getAuditLogs,
  trackCost,
  getAgentCosts,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============== AGENT ENDPOINTS ==============
  agents: router({
    create: publicProcedure
      .input(
        z.object({
          name: z.string(),
          owner: z.string(),
          description: z.string().optional(),
          framework: z.string().optional(),
        })
      )
      .mutation(async ({ input: { name, owner, description, framework } }) => {
        return await createAgent({ name, owner, description, framework });
      }),

    get: publicProcedure
      .input(z.object({ agentId: z.string() }))
      .query(async ({ input: { agentId } }) => {
        return await getAgent(agentId);
      }),

    list: publicProcedure.query(async () => {
      return await listAgents();
    }),
  }),

  // ============== APPROVAL REQUEST ENDPOINTS ==============
  approvals: router({
    createRequest: publicProcedure
      .input(
        z.object({
          agentId: z.string(),
          requestType: z.enum(['agent_creation', 'permission_change', 'action_execution', 'data_access']),
          riskLevel: z.enum(['low', 'medium', 'high', 'critical']),
          requestData: z.record(z.any()),
          requiredApprovals: z.number().optional(),
        })
      )
      .mutation(async ({ input: { agentId, requestType, riskLevel, requestData, requiredApprovals } }) => {
        return await createApprovalRequest({ agentId, requestType, riskLevel, requestData, requiredApprovals });
      }),

    getRequest: publicProcedure
      .input(z.object({ requestId: z.string() }))
      .query(async ({ input: { requestId } }) => {
        return await getApprovalRequest(requestId);
      }),

    listPending: publicProcedure.query(async () => {
      return await listPendingApprovals();
    }),

    submitDecision: publicProcedure
      .input(
        z.object({
          requestId: z.string(),
          approver: z.string(),
          decision: z.enum(['approved', 'rejected']),
          reason: z.string().optional(),
        })
      )
      .mutation(async ({ input: { requestId, approver, decision, reason } }: any) => {
        return await submitApproval(requestId, {
          approver,
          decision,
          reason,
        });
      }),
  }),

  // ============== AUDIT LOG ENDPOINTS ==============
  audit: router({
    getLogs: publicProcedure
      .input(
        z.object({
          agentId: z.string().optional(),
          limit: z.number().default(50),
        })
      )
      .query(async ({ input: { agentId, limit } }: any) => {
        return await getAuditLogs(agentId, limit);
      }),
  }),

  // ============== COST TRACKING ENDPOINTS ==============
  costs: router({
    track: publicProcedure
      .input(
        z.object({
          agentId: z.string(),
          provider: z.string(),
          costAmount: z.number(),
          tokensUsed: z.number().optional(),
          month: z.string().optional(),
        })
      )
      .mutation(async ({ input: { agentId, provider, costAmount, tokensUsed, month } }: any) => {
        return await trackCost({ agentId, provider, costAmount, tokensUsed, month });
      }),

    getAgentCosts: publicProcedure
      .input(
        z.object({
          agentId: z.string(),
          month: z.string().optional(),
        })
      )
      .query(async ({ input: { agentId, month } }: any) => {
        return await getAgentCosts(agentId, month);
      }),
  }),
});

export type AppRouter = typeof appRouter;
