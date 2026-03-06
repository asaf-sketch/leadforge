"use client";

import { useState } from "react";
import {
  Mail,
  Check,
  X,
  CheckCheck,
  XCircle,
  Clock,
  Send,
  Ban,
} from "lucide-react";
import type { EmailQueueItem, Client } from "./AdminShell";

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

interface Props {
  emailQueue: EmailQueueItem[];
  clients: Client[];
  apiCall: (url: string, options?: RequestInit) => Promise<unknown>;
  onRefresh: () => Promise<void>;
}

export function EmailQueueTab({ emailQueue, clients, apiCall, onRefresh }: Props) {
  const [filter, setFilter] = useState<string>("pending");
  const [processing, setProcessing] = useState<Set<string>>(new Set());
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = emailQueue.filter((e) => filter === "all" || e.status === filter);
  const pendingCount = emailQueue.filter((e) => e.status === "pending").length;
  const approvedCount = emailQueue.filter((e) => e.status === "approved").length;
  const rejectedCount = emailQueue.filter((e) => e.status === "rejected").length;
  const sentCount = emailQueue.filter((e) => e.status === "sent").length;

  async function reviewEmail(id: string, action: "approve" | "reject") {
    setProcessing((prev) => new Set(prev).add(id));
    try {
      await apiCall("/api/admin/emails/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action }),
      });
      await onRefresh();
    } catch (err) {
      console.error("Review error:", err);
    }
    setProcessing((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }

  async function bulkReview(action: "approve" | "reject") {
    if (selectedIds.size === 0) return;
    const ids = Array.from(selectedIds);
    for (const id of ids) setProcessing((prev) => new Set(prev).add(id));
    try {
      await apiCall("/api/admin/emails/bulk-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids, action }),
      });
      setSelectedIds(new Set());
      await onRefresh();
    } catch (err) {
      console.error("Bulk review error:", err);
    }
    setProcessing(new Set());
  }

  function toggleSelected(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function selectAllPending() {
    const pendingIds = emailQueue.filter((e) => e.status === "pending").map((e) => e.id);
    if (pendingIds.every((id) => selectedIds.has(id))) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(pendingIds));
    }
  }

  const statusIcon: Record<string, React.ReactNode> = {
    pending: <Clock className="w-3.5 h-3.5 text-amber-500" />,
    approved: <Check className="w-3.5 h-3.5 text-emerald-500" />,
    rejected: <Ban className="w-3.5 h-3.5 text-red-500" />,
    sent: <Send className="w-3.5 h-3.5 text-blue-500" />,
  };

  const statusBadge: Record<string, string> = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
    rejected: "bg-red-50 text-red-700 border-red-200",
    sent: "bg-blue-50 text-blue-700 border-blue-200",
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-4">Email Queue</h1>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1.5">
            {[
              { key: "pending", label: `Pending (${pendingCount})` },
              { key: "approved", label: `Approved (${approvedCount})` },
              { key: "rejected", label: `Rejected (${rejectedCount})` },
              { key: "sent", label: `Sent (${sentCount})` },
              { key: "all", label: `All (${emailQueue.length})` },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3 py-1.5 text-[12px] font-medium rounded-lg border transition-all duration-200 ${
                  filter === f.key
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-white border-gray-200 text-gray-500 hover:border-gray-300"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Bulk actions */}
          {filter === "pending" && pendingCount > 0 && (
            <div className="flex items-center gap-2">
              <button
                onClick={selectAllPending}
                className="text-[12px] text-gray-500 hover:text-gray-700 underline"
              >
                {selectedIds.size === pendingCount ? "Deselect all" : "Select all"}
              </button>
              {selectedIds.size > 0 && (
                <>
                  <button
                    onClick={() => bulkReview("approve")}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 transition-colors"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Approve {selectedIds.size}
                  </button>
                  <button
                    onClick={() => bulkReview("reject")}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-lg bg-red-50 border border-red-200 text-red-700 hover:bg-red-100 transition-colors"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Reject {selectedIds.size}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Email Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-gray-100 bg-white px-6 py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 mx-auto mb-5">
            <Mail className="h-6 w-6 text-gray-300" />
          </div>
          <p className="text-[14px] text-gray-500">No emails in this category</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((email) => {
            const client = clients.find((c) => c.id === email.clientId);
            const isExpanded = expandedId === email.id;
            const isPending = email.status === "pending";
            const isProcessing = processing.has(email.id);

            return (
              <div
                key={email.id}
                className={`rounded-2xl border bg-white shadow-sm overflow-hidden transition-all duration-200 ${
                  isPending ? "border-amber-100 hover:border-amber-200" : "border-gray-100"
                }`}
              >
                {/* Email Header */}
                <div
                  className="px-5 py-4 flex items-start gap-4 cursor-pointer hover:bg-gray-50/50 transition-colors"
                  onClick={() => setExpandedId(isExpanded ? null : email.id)}
                >
                  {/* Checkbox for pending */}
                  {isPending && (
                    <div className="pt-0.5" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={selectedIds.has(email.id)}
                        onChange={() => toggleSelected(email.id)}
                        className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                      />
                    </div>
                  )}

                  {/* Status icon */}
                  <div className="pt-0.5 flex-shrink-0">{statusIcon[email.status]}</div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[14px] font-semibold text-gray-900">{email.leadName}</span>
                      <span className="text-[12px] text-gray-400">{email.leadCompany}</span>
                      {(email.sequenceStep || 1) > 1 && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full border bg-violet-50 text-violet-700 border-violet-200">
                          Follow-up #{(email.sequenceStep || 1) - 1}
                        </span>
                      )}
                      <span className={`ml-auto text-[10px] font-medium px-2 py-0.5 rounded-full border ${statusBadge[email.status]}`}>
                        {email.status}
                      </span>
                    </div>
                    <div className="text-[13px] text-gray-700 font-medium">{email.subject}</div>
                    <div className="text-[12px] text-gray-400 mt-1">
                      To: {email.leadEmail} &middot; From: {client?.businessName || "Unknown"} &middot; {timeAgo(email.createdAt)}
                    </div>
                  </div>
                </div>

                {/* Expanded Email Body */}
                {isExpanded && (
                  <div className="border-t border-gray-100 px-5 py-4">
                    {/* macOS mail style */}
                    <div className="rounded-xl bg-gray-50 border border-gray-200 overflow-hidden">
                      <div className="px-4 py-3 bg-gray-100 border-b border-gray-200">
                        <div className="flex items-center gap-1.5 mb-2">
                          <div className="w-3 h-3 rounded-full bg-red-400" />
                          <div className="w-3 h-3 rounded-full bg-amber-400" />
                          <div className="w-3 h-3 rounded-full bg-emerald-400" />
                        </div>
                        <div className="space-y-1 text-[12px]">
                          <div><span className="text-gray-500">To:</span> <span className="text-gray-700">{email.leadName} &lt;{email.leadEmail}&gt;</span></div>
                          <div><span className="text-gray-500">Subject:</span> <span className="text-gray-700 font-medium">{email.subject}</span></div>
                        </div>
                      </div>
                      <div className="px-4 py-4 text-[13px] text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {email.body}
                      </div>
                    </div>

                    {/* Action buttons for pending */}
                    {isPending && (
                      <div className="flex justify-end gap-2 mt-4">
                        <button
                          onClick={() => reviewEmail(email.id, "reject")}
                          disabled={isProcessing}
                          className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 transition-colors disabled:opacity-50"
                        >
                          <X className="w-4 h-4" />
                          Reject
                        </button>
                        <button
                          onClick={() => reviewEmail(email.id, "approve")}
                          disabled={isProcessing}
                          className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors disabled:opacity-50"
                        >
                          <Check className="w-4 h-4" />
                          Approve
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
