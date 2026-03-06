"use client";

import { useState, useEffect, useCallback } from "react";
import { Play, Pause, Clock, CheckCircle, XCircle, Loader2, RefreshCw, Zap, Send } from "lucide-react";

interface AutomationRun {
  id: string;
  type: "daily_pipeline" | "send_approved" | "follow_up";
  status: "running" | "completed" | "failed";
  startedAt: string;
  completedAt: string | null;
  summary: string;
  triggeredBy: "cron" | "frog" | "admin";
}

interface AutomationSchedule {
  dailyPipelineEnabled: boolean;
  dailyPipelineTime: string;
  sendApprovedEnabled: boolean;
  sendApprovedInterval: number;
}

interface AutomationPanelProps {
  apiCall: (url: string, options?: RequestInit) => Promise<unknown>;
}

export default function AutomationPanel({ apiCall }: AutomationPanelProps) {
  const [schedule, setSchedule] = useState<AutomationSchedule>({
    dailyPipelineEnabled: false,
    dailyPipelineTime: "09:00",
    sendApprovedEnabled: false,
    sendApprovedInterval: 30,
  });
  const [runs, setRuns] = useState<AutomationRun[]>([]);
  const [apiKeys, setApiKeys] = useState({ anthropic: false, apollo: false, instantly: false });
  const [loading, setLoading] = useState(false);
  const [runningType, setRunningType] = useState<string | null>(null);

  const loadStatus = useCallback(async () => {
    try {
      const data = await apiCall("/api/automation/status") as {
        schedule: AutomationSchedule;
        recentRuns: AutomationRun[];
        apiKeys: { anthropic: boolean; apollo: boolean; instantly: boolean };
      };
      setSchedule(data.schedule);
      setRuns(data.recentRuns || []);
      setApiKeys(data.apiKeys);
    } catch { /* ignore */ }
  }, [apiCall]);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const triggerRun = async (type: "daily_pipeline" | "send_approved") => {
    setRunningType(type);
    try {
      await apiCall("/api/automation/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type }),
      });
      await loadStatus();
    } catch { /* ignore */ }
    setRunningType(null);
  };

  const toggleSchedule = async (field: "dailyPipelineEnabled" | "sendApprovedEnabled") => {
    setLoading(true);
    try {
      const update = { [field]: !schedule[field] };
      await apiCall("/api/automation/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(update),
      });
      setSchedule((prev) => ({ ...prev, ...update }));
    } catch { /* ignore */ }
    setLoading(false);
  };

  const statusIcon = (status: string) => {
    if (status === "completed") return <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />;
    if (status === "failed") return <XCircle className="w-3.5 h-3.5 text-red-500" />;
    return <Loader2 className="w-3.5 h-3.5 text-blue-500 animate-spin" />;
  };

  const typeLabel = (type: string) => {
    if (type === "daily_pipeline") return "Pipeline";
    if (type === "send_approved") return "Send";
    return "Follow-up";
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-500" />
          <h3 className="text-[13px] font-semibold text-gray-900">Automation</h3>
        </div>
        <button onClick={loadStatus} className="text-gray-400 hover:text-gray-600 transition-colors">
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {/* API Keys Status */}
        <div className="bg-gray-50 rounded-lg p-2.5">
          <div className="text-[10px] font-medium text-gray-400 uppercase tracking-wider mb-1.5">API Keys</div>
          <div className="space-y-1">
            {[
              { key: "anthropic", label: "Claude AI", configured: apiKeys.anthropic },
              { key: "apollo", label: "Apollo.io", configured: apiKeys.apollo },
              { key: "instantly", label: "Instantly", configured: apiKeys.instantly },
            ].map(({ key, label, configured }) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-[11px] text-gray-600">{label}</span>
                <span className={`text-[10px] font-medium ${configured ? "text-emerald-600" : "text-gray-400"}`}>
                  {configured ? "Connected" : "Not set"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Pipeline */}
        <div className="border border-gray-100 rounded-lg p-2.5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-[12px] font-semibold text-gray-800">Daily Pipeline</span>
            </div>
            <button
              onClick={() => toggleSchedule("dailyPipelineEnabled")}
              disabled={loading}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                schedule.dailyPipelineEnabled ? "bg-emerald-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
                  schedule.dailyPipelineEnabled ? "translate-x-4.5" : "translate-x-0.5"
                }`}
                style={{ transform: schedule.dailyPipelineEnabled ? "translateX(18px)" : "translateX(2px)" }}
              />
            </button>
          </div>
          <p className="text-[10px] text-gray-400 mb-2">
            Finds leads + generates emails for all active clients daily at {schedule.dailyPipelineTime}
          </p>
          <button
            onClick={() => triggerRun("daily_pipeline")}
            disabled={runningType === "daily_pipeline"}
            className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5 transition-colors w-full justify-center"
          >
            {runningType === "daily_pipeline" ? (
              <><Loader2 className="w-3 h-3 animate-spin" /> Running...</>
            ) : (
              <><Play className="w-3 h-3" /> Run Now</>
            )}
          </button>
        </div>

        {/* Send Approved */}
        <div className="border border-gray-100 rounded-lg p-2.5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Send className="w-3.5 h-3.5 text-violet-500" />
              <span className="text-[12px] font-semibold text-gray-800">Send Approved</span>
            </div>
            <button
              onClick={() => toggleSchedule("sendApprovedEnabled")}
              disabled={loading}
              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                schedule.sendApprovedEnabled ? "bg-emerald-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform`}
                style={{ transform: schedule.sendApprovedEnabled ? "translateX(18px)" : "translateX(2px)" }}
              />
            </button>
          </div>
          <p className="text-[10px] text-gray-400 mb-2">
            Sends approved emails via Instantly every {schedule.sendApprovedInterval} min
          </p>
          <button
            onClick={() => triggerRun("send_approved")}
            disabled={runningType === "send_approved" || !apiKeys.instantly}
            className="flex items-center gap-1.5 text-[11px] font-medium text-violet-600 hover:text-violet-700 bg-violet-50 border border-violet-200 rounded-lg px-2.5 py-1.5 transition-colors w-full justify-center disabled:opacity-50"
          >
            {runningType === "send_approved" ? (
              <><Loader2 className="w-3 h-3 animate-spin" /> Running...</>
            ) : !apiKeys.instantly ? (
              <><Pause className="w-3 h-3" /> No API Key</>
            ) : (
              <><Play className="w-3 h-3" /> Run Now</>
            )}
          </button>
        </div>

        {/* Recent Runs */}
        <div>
          <div className="text-[10px] font-medium text-gray-400 uppercase tracking-wider mb-2">Recent Runs</div>
          {runs.length === 0 ? (
            <p className="text-[11px] text-gray-400 text-center py-3">No runs yet</p>
          ) : (
            <div className="space-y-1.5">
              {runs.slice(0, 8).map((run) => (
                <div key={run.id} className="flex items-start gap-2 bg-gray-50 rounded-lg p-2">
                  {statusIcon(run.status)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-medium text-gray-800">{typeLabel(run.type)}</span>
                      <span className="text-[9px] text-gray-400 bg-gray-100 rounded px-1 py-0.5">{run.triggeredBy}</span>
                    </div>
                    <p className="text-[10px] text-gray-500 truncate">{run.summary}</p>
                    <p className="text-[9px] text-gray-400">
                      {new Date(run.startedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

