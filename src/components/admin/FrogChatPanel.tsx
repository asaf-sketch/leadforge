"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Plus, ChevronDown, ChevronRight, Loader2, Bot, User, MessageSquare } from "lucide-react";

interface ToolCall {
  toolName: string;
  input: Record<string, unknown>;
  result: string;
}

interface FrogMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  toolCalls?: ToolCall[];
  timestamp: string;
}

interface Conversation {
  id: string;
  title: string;
  messages: FrogMessage[];
  createdAt: string;
  updatedAt: string;
}

interface FrogChatPanelProps {
  apiCall: (url: string, options?: RequestInit) => Promise<unknown>;
}

// Simple markdown-ish renderer: bold, lists, tables, code
function renderContent(text: string) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let inTable = false;
  let tableRows: string[][] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];

  const flushTable = () => {
    if (tableRows.length === 0) return;
    elements.push(
      <div key={`table-${elements.length}`} className="overflow-x-auto my-3">
        <table className="min-w-full text-[12px] border border-gray-200 rounded">
          <thead>
            <tr className="bg-gray-50">
              {tableRows[0].map((cell, i) => (
                <th key={i} className="px-3 py-1.5 text-left font-semibold text-gray-700 border-b">{cell.trim()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableRows.slice(1).filter(row => !row.every(c => /^[-:]+$/.test(c.trim()))).map((row, ri) => (
              <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
                {row.map((cell, ci) => (
                  <td key={ci} className="px-3 py-1.5 border-b border-gray-100">{cell.trim()}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableRows = [];
  };

  const flushCode = () => {
    if (codeLines.length === 0) return;
    elements.push(
      <pre key={`code-${elements.length}`} className="bg-gray-900 text-gray-100 rounded-lg p-3 my-2 text-[12px] overflow-x-auto">
        <code>{codeLines.join("\n")}</code>
      </pre>
    );
    codeLines = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code blocks
    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        inCodeBlock = false;
        flushCode();
      } else {
        if (inTable) { flushTable(); inTable = false; }
        inCodeBlock = true;
      }
      continue;
    }
    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    // Table rows
    if (line.includes("|") && line.trim().startsWith("|")) {
      if (!inTable) inTable = true;
      const cells = line.split("|").slice(1, -1);
      tableRows.push(cells);
      continue;
    } else if (inTable) {
      flushTable();
      inTable = false;
    }

    // Headings
    if (line.startsWith("### ")) {
      elements.push(<h4 key={i} className="font-bold text-[13px] text-gray-800 mt-3 mb-1">{line.slice(4)}</h4>);
      continue;
    }
    if (line.startsWith("## ")) {
      elements.push(<h3 key={i} className="font-bold text-[14px] text-gray-900 mt-3 mb-1">{line.slice(3)}</h3>);
      continue;
    }

    // Lists
    if (line.match(/^[-*] /)) {
      elements.push(
        <div key={i} className="flex gap-1.5 ml-2">
          <span className="text-gray-400 mt-0.5">•</span>
          <span className="text-[13px]">{formatInline(line.slice(2))}</span>
        </div>
      );
      continue;
    }

    // Numbered lists
    if (line.match(/^\d+\. /)) {
      const num = line.match(/^(\d+)\. /)?.[1];
      elements.push(
        <div key={i} className="flex gap-1.5 ml-2">
          <span className="text-gray-400 font-medium text-[12px] mt-0.5 w-4">{num}.</span>
          <span className="text-[13px]">{formatInline(line.replace(/^\d+\. /, ""))}</span>
        </div>
      );
      continue;
    }

    // Empty lines
    if (line.trim() === "") {
      elements.push(<div key={i} className="h-2" />);
      continue;
    }

    // Regular paragraph
    elements.push(<p key={i} className="text-[13px] leading-relaxed">{formatInline(line)}</p>);
  }

  if (inTable) flushTable();
  if (inCodeBlock) flushCode();

  return elements;
}

function formatInline(text: string): React.ReactNode {
  // Bold: **text**
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={i} className="bg-gray-100 text-emerald-700 px-1.5 py-0.5 rounded text-[12px] font-mono">{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

function ToolCallBadge({ toolCalls }: { toolCalls: ToolCall[] }) {
  const [expanded, setExpanded] = useState(false);

  if (toolCalls.length === 0) return null;

  return (
    <div className="mt-2">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1.5 text-[11px] text-gray-400 hover:text-gray-600 transition-colors"
      >
        {expanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
        <span>Used {toolCalls.length} tool{toolCalls.length > 1 ? "s" : ""}: {toolCalls.map(t => t.toolName).join(", ")}</span>
      </button>
      {expanded && (
        <div className="mt-2 space-y-1.5">
          {toolCalls.map((tc, i) => (
            <div key={i} className="bg-gray-50 border border-gray-100 rounded-lg p-2.5 text-[11px]">
              <div className="font-mono font-semibold text-gray-700">{tc.toolName}</div>
              {Object.keys(tc.input).length > 0 && (
                <div className="text-gray-400 mt-0.5">Input: {JSON.stringify(tc.input)}</div>
              )}
              <details className="mt-1">
                <summary className="text-gray-400 cursor-pointer hover:text-gray-600">Result</summary>
                <pre className="mt-1 text-[10px] text-gray-500 overflow-x-auto max-h-32 overflow-y-auto whitespace-pre-wrap">
                  {(() => {
                    try { return JSON.stringify(JSON.parse(tc.result), null, 2); } catch { return tc.result; }
                  })()}
                </pre>
              </details>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FrogChatPanel({ apiCall }: FrogChatPanelProps) {
  const [messages, setMessages] = useState<FrogMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [showConvList, setShowConvList] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    loadConversations();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const loadConversations = async () => {
    try {
      const data = await apiCall("/api/frog/conversations") as { conversations: Conversation[] };
      setConversations(data.conversations || []);
    } catch { /* ignore */ }
  };

  const loadConversation = async (id: string) => {
    try {
      const data = await apiCall(`/api/frog/conversations/${id}`) as { conversation: Conversation };
      setConversationId(id);
      setMessages(data.conversation.messages || []);
      setShowConvList(false);
    } catch { /* ignore */ }
  };

  const startNewConversation = () => {
    setConversationId(null);
    setMessages([]);
    setShowConvList(false);
    inputRef.current?.focus();
  };

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    setInput("");
    const userMsg: FrogMessage = {
      id: `temp-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const data = await apiCall("/api/frog/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, conversationId }),
      }) as { conversationId: string; message: FrogMessage; toolCalls: ToolCall[] };

      if (!conversationId) {
        setConversationId(data.conversationId);
      }

      setMessages((prev) => [
        ...prev.filter((m) => m.id !== userMsg.id),
        { ...userMsg, id: `user-${Date.now()}` },
        {
          ...data.message,
          toolCalls: data.toolCalls?.length > 0 ? data.toolCalls : undefined,
        },
      ]);

      loadConversations();
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          content: `Error: ${err}. Please try again.`,
          timestamp: new Date().toISOString(),
        },
      ]);
    }

    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
            <Bot className="h-4 w-4 text-emerald-700" />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-gray-900">Frog</h3>
            <p className="text-[11px] text-gray-400">LeadForge Operations Agent</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <button
              onClick={() => setShowConvList(!showConvList)}
              className="flex items-center gap-1.5 text-[12px] text-gray-500 hover:text-gray-700 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              History
              <ChevronDown className="w-3 h-3" />
            </button>
            {showConvList && (
              <div className="absolute right-0 top-full mt-1 w-72 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-80 overflow-y-auto">
                {conversations.length === 0 ? (
                  <div className="p-4 text-center text-[12px] text-gray-400">No conversations yet</div>
                ) : (
                  conversations.map((conv) => (
                    <button
                      key={conv.id}
                      onClick={() => loadConversation(conv.id)}
                      className={`w-full text-left px-3 py-2.5 hover:bg-gray-50 border-b border-gray-50 last:border-0 transition-colors ${
                        conv.id === conversationId ? "bg-emerald-50" : ""
                      }`}
                    >
                      <div className="text-[12px] font-medium text-gray-800 truncate">{conv.title}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">
                        {conv.messages.length} messages · {new Date(conv.updatedAt).toLocaleDateString()}
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
          <button
            onClick={startNewConversation}
            className="flex items-center gap-1.5 text-[12px] text-emerald-600 hover:text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            New
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 mb-4">
              <Bot className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-[15px] font-semibold text-gray-900 mb-1">Hey, I&apos;m Frog</h3>
            <p className="text-[13px] text-gray-400 max-w-sm">
              Your LeadForge operations agent. Ask me anything about your clients, emails, leads, or tell me to run operations.
            </p>
            <div className="flex flex-wrap gap-2 mt-4 max-w-md justify-center">
              {[
                "How many active clients?",
                "Show pending emails",
                "Run health check",
                "Dashboard overview",
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => { setInput(q); inputRef.current?.focus(); }}
                  className="text-[11px] bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 text-gray-600 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
            {msg.role === "assistant" && (
              <div className="flex-shrink-0 h-7 w-7 rounded-lg bg-emerald-100 flex items-center justify-center mt-0.5">
                <Bot className="h-3.5 w-3.5 text-emerald-700" />
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-xl px-4 py-3 ${
                msg.role === "user"
                  ? "bg-emerald-600 text-white"
                  : "bg-gray-50 text-gray-800 border border-gray-100"
              }`}
            >
              {msg.role === "user" ? (
                <p className="text-[13px] leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              ) : (
                <div>{renderContent(msg.content)}</div>
              )}
              {msg.toolCalls && msg.toolCalls.length > 0 && (
                <ToolCallBadge toolCalls={msg.toolCalls} />
              )}
            </div>
            {msg.role === "user" && (
              <div className="flex-shrink-0 h-7 w-7 rounded-lg bg-gray-200 flex items-center justify-center mt-0.5">
                <User className="h-3.5 w-3.5 text-gray-600" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="flex-shrink-0 h-7 w-7 rounded-lg bg-emerald-100 flex items-center justify-center mt-0.5">
              <Bot className="h-3.5 w-3.5 text-emerald-700" />
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
              <div className="flex items-center gap-2 text-[13px] text-gray-500">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Frog is thinking...
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-100 p-3">
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Frog anything..."
            rows={1}
            className="flex-1 resize-none bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-[13px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all"
            style={{ minHeight: "40px", maxHeight: "120px" }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = "40px";
              target.style.height = target.scrollHeight + "px";
            }}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-gray-200 disabled:text-gray-400 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
