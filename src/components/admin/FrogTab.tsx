"use client";

import FrogChatPanel from "./FrogChatPanel";
import AutomationPanel from "./AutomationPanel";

interface FrogTabProps {
  apiCall: (url: string, options?: RequestInit) => Promise<unknown>;
}

export default function FrogTab({ apiCall }: FrogTabProps) {
  return (
    <div className="flex gap-4 h-[calc(100vh-180px)]">
      {/* Chat Panel — 70% */}
      <div className="flex-[7] min-w-0">
        <FrogChatPanel apiCall={apiCall} />
      </div>

      {/* Automation Panel — 30% */}
      <div className="flex-[3] min-w-0">
        <AutomationPanel apiCall={apiCall} />
      </div>
    </div>
  );
}
