import React, { useState } from "react";
import { Wrench, CheckCircle, HelpCircle, AlertTriangle, Play } from "lucide-react";
import { ToolItem } from "../types";

interface ToolEcosystemProps {
  tools: ToolItem[];
  onToggleTool: (id: string) => void;
  onRefreshPings: () => void;
}

export default function ToolEcosystem({
  tools,
  onToggleTool,
  onRefreshPings,
}: ToolEcosystemProps) {
  const [pinging, setPinging] = useState(false);

  const handlePingAll = () => {
    setPinging(true);
    onRefreshPings();
    setTimeout(() => {
      setPinging(false);
    }, 1200);
  };

  const statusIcons = {
    connected: <CheckCircle className="w-4 h-4 text-emerald-400" />,
    configured: <CheckCircle className="w-4 h-4 text-sky-400" />,
    idle: <HelpCircle className="w-4 h-4 text-zinc-500" />,
    disconnected: <AlertTriangle className="w-4 h-4 text-rose-500" />,
  };

  const categories = {
    vcs: { badge: "VCS Core", color: "text-amber-400 border-amber-500/20 bg-amber-500/10" },
    automation: { badge: "UI Agent", color: "text-purple-400 border-purple-500/20 bg-purple-500/10" },
    database: { badge: "Database", color: "text-blue-400 border-blue-500/20 bg-blue-500/10" },
    infra: { badge: "Infrastructure", color: "text-emerald-400 border-emerald-500/20 bg-emerald-500/10" },
    api: { badge: "Third Party", color: "text-rose-400 border-rose-500/20 bg-rose-500/10" },
  };

  return (
    <div className="flex flex-col h-full bg-zinc-950 text-zinc-350 font-sans border-r border-zinc-800" id="tool-ecosystem-container">
      {/* Header Panel */}
      <div className="p-3 border-b border-zinc-800 flex items-center justify-between" id="te-header">
        <div className="flex items-center gap-2">
          <Wrench className="w-4 h-4 text-indigo-400" id="te-title-icon" />
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-sans">Tool Ecosystem Runtime</span>
        </div>
        <button
          onClick={handlePingAll}
          disabled={pinging}
          className="flex items-center gap-1.5 px-2 py-1 cursor-pointer bg-zinc-900 hover:bg-zinc-800 rounded border border-zinc-850 hover:border-zinc-700 text-[10px] text-zinc-300 transition-all font-mono"
          id="btn-ping-tools"
        >
          <Play className={`w-3 h-3 text-indigo-400 ${pinging ? "animate-spin" : ""}`} />
          {pinging ? "PINGING..." : "DIAGNOSE"}
        </button>
      </div>

      {/* Grid of tools */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5" id="tools-list-grid">
        {tools.map((tool) => {
          const catInfo = categories[tool.category];
          return (
            <div
              key={tool.id}
              onClick={() => onToggleTool(tool.id)}
              className={`p-3 bg-zinc-900/30 border rounded-lg flex flex-col gap-2 transition-all cursor-pointer leading-relaxed ${
                tool.status === "connected" || tool.status === "configured"
                  ? "border-zinc-850 hover:border-zinc-700"
                  : "border-zinc-950 hover:border-zinc-900 opacity-60"
              }`}
              id={`tool-card-${tool.id}`}
            >
              <div className="flex items-center justify-between" id={`tool-row-top-${tool.id}`}>
                <div className="flex items-center gap-2 min-w-0" id={`tool-brand-${tool.id}`}>
                  <span className="font-semibold text-xs text-zinc-200 truncate">{tool.name}</span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0" id={`tool-status-${tool.id}`}>
                  {tool.pingMs !== undefined && (tool.status === "connected" || tool.status === "configured") && (
                    <span className="text-[9px] font-mono text-zinc-500 font-bold bg-zinc-900 px-1 py-[1px] border border-zinc-850 rounded">
                      {tool.pingMs}ms
                    </span>
                  )}
                  {statusIcons[tool.status]}
                </div>
              </div>

              <p className="text-[11px] text-zinc-500 font-sans leading-normal break-words" id={`tool-desc-${tool.id}`}>
                {tool.description}
              </p>

              <div className="flex items-center justify-between mt-0.5 text-[10px]" id={`tool-meta-${tool.id}`}>
                <span className={`px-1.5 py-0.5 rounded border text-[9px] font-medium leading-none uppercase tracking-wide inline-block ${catInfo.color}`}>
                  {catInfo.badge}
                </span>

                <div className="flex items-center gap-1.5" id={`tool-action-${tool.id}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${tool.status === "connected" || tool.status === "configured" ? "bg-emerald-500 animate-pulse" : "bg-zinc-600"}`}></span>
                  <span className="text-[10px] text-zinc-500 font-mono">
                    {tool.status === "connected" ? "DEPLOYED" : tool.status === "configured" ? "ENABLED" : tool.status === "idle" ? "STANDBY" : "OFFLINE"}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-3 bg-zinc-950/60 border-t border-zinc-900 text-[10px] text-zinc-600 font-mono flex items-center justify-between" id="te-footer">
        <span>Active Integrations: {tools.filter((t) => t.status === "connected" || t.status === "configured").length}</span>
        <span>Gateway: MCP SOCKETS</span>
      </div>
    </div>
  );
}
