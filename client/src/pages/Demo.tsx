import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

export default function Demo() {
  const [agentName, setAgentName] = useState('DataProcessor-001');
  const [agentOwner, setAgentOwner] = useState('finance-team');
  const [selectedAgentId, setSelectedAgentId] = useState('');
  const [approverName, setApproverName] = useState('john.doe@company.com');
  const [approvalReason, setApprovalReason] = useState('Approved for production use');

  // Queries
  const { data: agents, isLoading: agentsLoading } = trpc.agents.list.useQuery();
  const { data: pendingApprovals, isLoading: approvalsLoading } = trpc.approvals.listPending.useQuery();
  const { data: auditLogs } = trpc.audit.getLogs.useQuery({ limit: 20 });

  // Mutations
  const createAgentMutation = trpc.agents.create.useMutation({
    onSuccess: () => {
      toast.success('Agent created successfully!');
      setAgentName('');
      setAgentOwner('');
    },
    onError: (error) => {
      toast.error(`Failed to create agent: ${error.message}`);
    },
  });

  const createApprovalMutation = trpc.approvals.createRequest.useMutation({
    onSuccess: () => {
      toast.success('Approval request created!');
    },
    onError: (error) => {
      toast.error(`Failed to create approval: ${error.message}`);
    },
  });

  const submitDecisionMutation = trpc.approvals.submitDecision.useMutation({
    onSuccess: () => {
      toast.success('Decision submitted!');
    },
    onError: (error) => {
      toast.error(`Failed to submit decision: ${error.message}`);
    },
  });

  const handleCreateAgent = async () => {
    if (!agentName || !agentOwner) {
      toast.error('Please fill in all fields');
      return;
    }
    await createAgentMutation.mutateAsync({
      name: agentName,
      owner: agentOwner,
      framework: 'LangChain',
      description: 'Demo agent for testing approval workflows',
    });
  };

  const handleCreateApproval = async () => {
    if (!selectedAgentId) {
      toast.error('Please select an agent');
      return;
    }
    await createApprovalMutation.mutateAsync({
      agentId: selectedAgentId,
      requestType: 'agent_creation',
      riskLevel: 'high',
      requestData: {
        capabilities: ['read_data', 'write_data'],
        dataAccess: ['customer_db', 'transactions'],
      },
    });
  };

  const handleApproveRequest = async (requestId: string) => {
    await submitDecisionMutation.mutateAsync({
      requestId,
      approver: approverName,
      decision: 'approved',
      reason: approvalReason,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-blue-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AgentVault Demo</h1>
          <p className="text-lg text-gray-600">Test the approval workflow system</p>
        </div>

        <Tabs defaultValue="agents" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="agents">Agents</TabsTrigger>
            <TabsTrigger value="approvals">Approvals</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="audit">Audit Log</TabsTrigger>
          </TabsList>

          {/* AGENTS TAB */}
          <TabsContent value="agents" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Create Agent</CardTitle>
                <CardDescription>Register a new AI agent in the system</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="agent-name">Agent Name</Label>
                  <Input
                    id="agent-name"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    placeholder="e.g., DataProcessor-001"
                  />
                </div>
                <div>
                  <Label htmlFor="agent-owner">Owner</Label>
                  <Input
                    id="agent-owner"
                    value={agentOwner}
                    onChange={(e) => setAgentOwner(e.target.value)}
                    placeholder="e.g., finance-team"
                  />
                </div>
                <Button
                  onClick={handleCreateAgent}
                  disabled={createAgentMutation.isPending}
                  className="w-full"
                >
                  {createAgentMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    'Create Agent'
                  )}
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Registered Agents</CardTitle>
                <CardDescription>All agents in the system</CardDescription>
              </CardHeader>
              <CardContent>
                {agentsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-teal-600" />
                  </div>
                ) : agents && agents.length > 0 ? (
                  <div className="space-y-2">
                    {agents.map((agent) => (
                      <div
                        key={agent.id}
                        onClick={() => setSelectedAgentId(agent.id)}
                        className={`p-4 border rounded-lg cursor-pointer transition ${
                          selectedAgentId === agent.id
                            ? 'border-teal-600 bg-teal-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-semibold text-gray-900">{agent.name}</div>
                        <div className="text-sm text-gray-600">Owner: {agent.owner}</div>
                        <div className="text-sm text-gray-600">Framework: {agent.framework || 'N/A'}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">No agents yet. Create one above.</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* APPROVALS TAB */}
          <TabsContent value="approvals" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Create Approval Request</CardTitle>
                <CardDescription>Request approval for an agent action</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Selected Agent: {selectedAgentId || 'None'}</Label>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedAgentId ? 'Ready to create approval request' : 'Select an agent from the Agents tab first'}
                  </p>
                </div>
                <Button
                  onClick={handleCreateApproval}
                  disabled={!selectedAgentId || createApprovalMutation.isPending}
                  className="w-full"
                >
                  {createApprovalMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    'Create Approval Request'
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* PENDING TAB */}
          <TabsContent value="pending" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Pending Approvals</CardTitle>
                <CardDescription>Requests awaiting approval</CardDescription>
              </CardHeader>
              <CardContent>
                {approvalsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-teal-600" />
                  </div>
                ) : pendingApprovals && pendingApprovals.length > 0 ? (
                  <div className="space-y-4">
                    {pendingApprovals.map((request) => (
                      <Card key={request.id} className="border-l-4 border-l-yellow-500">
                        <CardContent className="pt-6">
                          <div className="space-y-3">
                            <div>
                              <div className="font-semibold text-gray-900">Request ID: {request.id}</div>
                              <div className="text-sm text-gray-600">Agent: {request.agentId}</div>
                              <div className="text-sm text-gray-600">Type: {request.requestType}</div>
                              <div className="text-sm text-gray-600">Risk: {request.riskLevel}</div>
                            </div>
                            <div className="flex gap-2">
                              <Input
                                placeholder="Approver email"
                                value={approverName}
                                onChange={(e) => setApproverName(e.target.value)}
                              />
                              <Button
                                onClick={() => handleApproveRequest(request.id)}
                                disabled={submitDecisionMutation.isPending}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                {submitDecisionMutation.isPending ? (
                                  <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                  'Approve'
                                )}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">No pending approvals</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* AUDIT LOG TAB */}
          <TabsContent value="audit" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Immutable Audit Log</CardTitle>
                <CardDescription>All system actions with cryptographic verification</CardDescription>
              </CardHeader>
              <CardContent>
                {auditLogs && auditLogs.length > 0 ? (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {auditLogs.map((log) => (
                      <div key={log.id} className="p-3 border border-gray-200 rounded-lg bg-gray-50">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-semibold text-gray-900">{log.action}</div>
                            <div className="text-sm text-gray-600">By: {log.actor}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              {new Date(log.createdAt).toLocaleString()}
                            </div>
                          </div>
                          <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        </div>
                        <div className="text-xs text-gray-500 mt-2 font-mono break-all">
                          Hash: {log.currentHash.substring(0, 32)}...
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">No audit logs yet</div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
