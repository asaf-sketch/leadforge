"use client";

import { useState, useEffect } from "react";
import {
  Settings,
  Save,
  Users,
  Mail,
  Shield,
  AlertTriangle,
  Repeat,
} from "lucide-react";
import type { AdminSettings, Stats } from "./AdminShell";

interface Props {
  settings: AdminSettings;
  stats: Stats;
  apiCall: (url: string, options?: RequestInit) => Promise<unknown>;
  onRefresh: () => Promise<void>;
}

export function SettingsTab({ settings, stats, apiCall, onRefresh }: Props) {
  const [form, setForm] = useState<AdminSettings>({ ...settings });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Sync form with prop changes (e.g. after refresh)
  useEffect(() => {
    setForm({ ...settings });
  }, [settings]);

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    try {
      await apiCall("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      await onRefresh();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error("Save settings error:", err);
    }
    setSaving(false);
  }

  const hasChanges =
    form.maxClients !== settings.maxClients ||
    form.autoApproveEmails !== settings.autoApproveEmails ||
    form.dailyEmailLimitPerClient !== settings.dailyEmailLimitPerClient ||
    form.globalPaused !== settings.globalPaused ||
    form.followUpEnabled !== settings.followUpEnabled ||
    JSON.stringify(form.followUpDelays) !== JSON.stringify(settings.followUpDelays);

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Settings</h1>
        <p className="text-[13px] text-gray-400 mt-1">Configure LeadForge system behavior</p>
      </div>

      <div className="max-w-2xl space-y-6">
        {/* Global Pause */}
        <div className={`rounded-2xl border p-6 ${form.globalPaused ? "border-red-200 bg-red-50/50" : "border-gray-100 bg-white"} shadow-sm`}>
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${form.globalPaused ? "bg-red-100" : "bg-gray-100"}`}>
                <AlertTriangle className={`w-5 h-5 ${form.globalPaused ? "text-red-600" : "text-gray-400"}`} />
              </div>
              <div>
                <h3 className="text-[15px] font-semibold text-gray-900">Global Pause</h3>
                <p className="text-[13px] text-gray-500 mt-0.5">
                  {form.globalPaused ? "System is PAUSED. No campaigns will run." : "System is running normally."}
                </p>
              </div>
            </div>
            <button
              onClick={() => setForm({ ...form, globalPaused: !form.globalPaused })}
              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ${
                form.globalPaused ? "bg-red-500" : "bg-gray-200"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transform transition-transform duration-200 ${
                  form.globalPaused ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Client Capacity */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-3 mb-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-gray-900">Client Capacity</h3>
              <p className="text-[13px] text-gray-500 mt-0.5">
                Maximum number of clients. Currently {stats.totalClients}/{form.maxClients} slots used.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="text-[13px] text-gray-600 font-medium w-32">MAX_CLIENTS</label>
            <input
              type="number"
              min={1}
              max={1000}
              value={form.maxClients}
              onChange={(e) => setForm({ ...form, maxClients: parseInt(e.target.value) || 1 })}
              className="w-24 px-3 py-2 text-[14px] bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 text-center font-medium"
            />
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  stats.totalClients >= form.maxClients ? "bg-red-500" : stats.totalClients >= form.maxClients * 0.8 ? "bg-amber-500" : "bg-emerald-500"
                }`}
                style={{ width: `${Math.min((stats.totalClients / form.maxClients) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Email Settings */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-3 mb-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50">
              <Mail className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-gray-900">Email Settings</h3>
              <p className="text-[13px] text-gray-500 mt-0.5">Control email generation and approval behavior</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Auto-approve toggle */}
            <div className="flex items-center justify-between py-2">
              <div>
                <div className="text-[13px] font-medium text-gray-700">Auto-Approve Emails</div>
                <div className="text-[12px] text-gray-400 mt-0.5">
                  {form.autoApproveEmails ? "Emails are sent automatically without review" : "All emails require manual approval before sending"}
                </div>
              </div>
              <button
                onClick={() => setForm({ ...form, autoApproveEmails: !form.autoApproveEmails })}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ${
                  form.autoApproveEmails ? "bg-emerald-500" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transform transition-transform duration-200 ${
                    form.autoApproveEmails ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Daily limit */}
            <div className="flex items-center justify-between py-2 border-t border-gray-100">
              <div>
                <div className="text-[13px] font-medium text-gray-700">Daily Email Limit per Client</div>
                <div className="text-[12px] text-gray-400 mt-0.5">Maximum emails generated per client per day</div>
              </div>
              <input
                type="number"
                min={1}
                max={200}
                value={form.dailyEmailLimitPerClient}
                onChange={(e) => setForm({ ...form, dailyEmailLimitPerClient: parseInt(e.target.value) || 1 })}
                className="w-20 px-3 py-2 text-[14px] bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 text-center font-medium"
              />
            </div>
          </div>
        </div>

        {/* Follow-Up Sequences */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-3 mb-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50">
              <Repeat className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-gray-900">Follow-Up Sequences</h3>
              <p className="text-[13px] text-gray-500 mt-0.5">
                Automatically send follow-up emails to leads who don&apos;t reply
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Enable toggle */}
            <div className="flex items-center justify-between py-2">
              <div>
                <div className="text-[13px] font-medium text-gray-700">Enable Follow-Ups</div>
                <div className="text-[12px] text-gray-400 mt-0.5">
                  {form.followUpEnabled
                    ? "4-email sequence: initial → follow-up #1 → follow-up #2 → break-up"
                    : "Only initial outreach emails will be sent (1 email per lead)"}
                </div>
              </div>
              <button
                onClick={() => setForm({ ...form, followUpEnabled: !form.followUpEnabled })}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ${
                  form.followUpEnabled ? "bg-emerald-500" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transform transition-transform duration-200 ${
                    form.followUpEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Delay settings */}
            {form.followUpEnabled && (
              <div className="border-t border-gray-100 pt-4 space-y-3">
                <div className="text-[12px] text-gray-400 font-medium uppercase tracking-wider mb-2">
                  Days between emails
                </div>
                {[
                  { label: "Follow-up #1", desc: "Different angle / quick insight", idx: 0 },
                  { label: "Follow-up #2", desc: "Social proof / easy question", idx: 1 },
                  { label: "Break-up email", desc: "Closing the loop", idx: 2 },
                ].map((item) => (
                  <div key={item.idx} className="flex items-center justify-between">
                    <div>
                      <div className="text-[13px] font-medium text-gray-700">{item.label}</div>
                      <div className="text-[11px] text-gray-400">{item.desc}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] text-gray-400">Day</span>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={form.followUpDelays[item.idx]}
                        onChange={(e) => {
                          const delays = [...form.followUpDelays] as [number, number, number];
                          delays[item.idx] = parseInt(e.target.value) || 1;
                          setForm({ ...form, followUpDelays: delays });
                        }}
                        className="w-16 px-2 py-1.5 text-[13px] bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 text-center font-medium"
                      />
                    </div>
                  </div>
                ))}
                <div className="rounded-lg bg-gray-50 p-3 mt-2">
                  <p className="text-[12px] text-gray-500">
                    <strong>Sequence timeline:</strong> Day 0 → Day {form.followUpDelays[0]} → Day {form.followUpDelays[1]} → Day {form.followUpDelays[2]}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Security info */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
              <Shield className="w-5 h-5 text-gray-500" />
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-gray-900">Security</h3>
              <p className="text-[13px] text-gray-500 mt-0.5">
                Admin password is configured via ADMIN_PASSWORD environment variable.
                All API endpoints are password-protected.
              </p>
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={handleSave}
            disabled={saving || !hasChanges}
            className={`flex items-center gap-2 px-6 py-3 text-[14px] font-semibold rounded-xl transition-all duration-300 ${
              hasChanges
                ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/20"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            {saving ? (
              <Settings className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saving ? "Saving..." : "Save Settings"}
          </button>
          {saved && (
            <span className="text-[13px] text-emerald-600 font-medium">Settings saved!</span>
          )}
        </div>
      </div>
    </>
  );
}
