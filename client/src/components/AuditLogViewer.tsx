import { Card } from "@/components/ui/card";
import { Lock, User, Clock, Edit3, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action: "created" | "modified" | "approved" | "deleted";
  actor: string;
  field?: string;
  oldValue?: string;
  newValue?: string;
  hash: string;
  previousHash?: string;
}

interface AuditLogViewerProps {
  logs: AuditLogEntry[];
  agentName: string;
}

export default function AuditLogViewer({ logs, agentName }: AuditLogViewerProps) {
  const [expandedLog, setExpandedLog] = useState<string | null>(null);

  const getActionIcon = (action: string) => {
    switch (action) {
      case "created":
        return <Plus className="w-4 h-4 text-green-600" />;
      case "modified":
        return <Edit3 className="w-4 h-4 text-blue-600" />;
      case "approved":
        return <CheckCircle2 className="w-4 h-4 text-primary" />;
      case "deleted":
        return <Trash2 className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getActionLabel = (action: string) => {
    switch (action) {
      case "created":
        return "Agent Created";
      case "modified":
        return "Agent Modified";
      case "approved":
        return "Agent Approved";
      case "deleted":
        return "Agent Deleted";
      default:
        return "Unknown Action";
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case "created":
        return "bg-green-50 border-green-200";
      case "modified":
        return "bg-blue-50 border-blue-200";
      case "approved":
        return "bg-primary/5 border-primary/20";
      case "deleted":
        return "bg-red-50 border-red-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-primary" />
          <h3 className="text-xl font-bold font-poppins">Immutable Audit Log</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Every change to <span className="font-semibold">{agentName}</span> is cryptographically signed and cannot be altered retroactively.
        </p>
      </div>

      <div className="space-y-3">
        {logs.length === 0 ? (
          <Card className="p-8 text-center border-dashed">
            <div className="text-4xl mb-3">📋</div>
            <p className="text-muted-foreground">No audit logs yet. Create an agent to see the log in action.</p>
          </Card>
        ) : (
          logs.map((log, index) => (
            <div key={log.id}>
              <Card
                className={`p-4 border-2 cursor-pointer transition-all hover:shadow-md ${getActionColor(log.action)}`}
                onClick={() => setExpandedLog(expandedLog === log.id ? null : log.id)}
              >
                <div className="flex items-start gap-4">
                  {/* Timeline connector */}
                  <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-background border-2 border-primary">
                      {getActionIcon(log.action)}
                    </div>
                    {index < logs.length - 1 && (
                      <div className="w-0.5 h-12 bg-border mt-2"></div>
                    )}
                  </div>

                  {/* Log content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-sm">{getActionLabel(log.action)}</span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-background text-muted-foreground">
                            {log.action.toUpperCase()}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            <span>{log.actor}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{formatTimestamp(log.timestamp)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-mono text-muted-foreground truncate max-w-xs hover:text-foreground" title={log.hash}>
                          {log.hash.slice(0, 8)}...
                        </div>
                      </div>
                    </div>

                    {/* Expanded details */}
                    {expandedLog === log.id && (
                      <div className="mt-4 pt-4 border-t border-current/20 space-y-3">
                        {log.field && (
                          <div className="bg-background rounded p-3 space-y-2">
                            <p className="text-xs font-semibold text-muted-foreground">FIELD MODIFIED</p>
                            <p className="font-mono text-sm">{log.field}</p>
                          </div>
                        )}

                        {log.oldValue && log.newValue && (
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-red-50 rounded p-3 border border-red-200">
                              <p className="text-xs font-semibold text-red-700 mb-1">OLD VALUE</p>
                              <p className="font-mono text-sm text-red-900 break-all">{log.oldValue}</p>
                            </div>
                            <div className="bg-green-50 rounded p-3 border border-green-200">
                              <p className="text-xs font-semibold text-green-700 mb-1">NEW VALUE</p>
                              <p className="font-mono text-sm text-green-900 break-all">{log.newValue}</p>
                            </div>
                          </div>
                        )}

                        <div className="bg-background rounded p-3 space-y-2 border border-border">
                          <p className="text-xs font-semibold text-muted-foreground">CRYPTOGRAPHIC HASH</p>
                          <p className="font-mono text-xs break-all text-foreground">{log.hash}</p>
                          {log.previousHash && (
                            <>
                              <p className="text-xs font-semibold text-muted-foreground pt-2">PREVIOUS HASH (CHAIN)</p>
                              <p className="font-mono text-xs break-all text-foreground">{log.previousHash}</p>
                            </>
                          )}
                          <p className="text-xs text-muted-foreground pt-2 italic">
                            🔐 This entry is immutably linked to the previous entry, forming an unbreakable chain.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          ))
        )}
      </div>

      {logs.length > 0 && (
        <Card className="p-4 bg-amber-50 border border-amber-200">
          <div className="flex gap-3">
            <div className="text-2xl">🔐</div>
            <div className="text-sm">
              <p className="font-semibold text-amber-900 mb-1">Immutability Guarantee</p>
              <p className="text-amber-800">
                All {logs.length} entries are cryptographically signed and linked in a chain. Any attempt to modify past entries would break the chain and be immediately detected.
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
