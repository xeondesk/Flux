import React, { useState } from "react";
import { CheckSquare, Square, Plus, Play, AlertCircle, Clock } from "lucide-react";
import { PlanItem } from "../types";

interface PlanningEngineProps {
  plan: PlanItem[];
  onToggleStatus: (id: string) => void;
  onAddTask: (label: string, priority: "low" | "medium" | "high") => void;
  onDeleteTask: (id: string) => void;
}

export default function PlanningEngine({
  plan,
  onToggleStatus,
  onAddTask,
  onDeleteTask,
}: PlanningEngineProps) {
  const [newLabel, setNewLabel] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    onAddTask(newLabel.trim(), priority);
    setNewLabel("");
    setIsAdding(false);
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case "high":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      case "medium":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      default:
        return "bg-sky-500/10 text-sky-400 border-sky-500/20";
    }
  };

  const getStatusIcon = (status: "pending" | "in-progress" | "done") => {
    switch (status) {
      case "done":
        return <CheckSquare className="w-4 h-4 text-emerald-400 flex-shrink-0" />;
      case "in-progress":
        return <Clock className="w-4 h-4 text-amber-400 animate-pulse flex-shrink-0" />;
      default:
        return <Square className="w-4 h-4 text-zinc-500 hover:text-zinc-300 flex-shrink-0" />;
    }
  };

  const completedCount = plan.filter((t) => t.status === "done").length;
  const inProgressCount = plan.filter((t) => t.status === "in-progress").length;
  const pendingCount = plan.filter((t) => t.status === "pending").length;

  return (
    <div className="flex flex-col h-full bg-zinc-950 text-zinc-350 font-sans border-r border-zinc-800" id="planning-engine-container">
      {/* Header Indicators */}
      <div className="p-3 border-b border-zinc-800 flex items-center justify-between" id="pe-header">
        <div className="flex items-center gap-2">
          <CheckSquare className="w-4 h-4 text-amber-500" id="pe-badge-icon" />
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Planning & Todo Engine</span>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="p-1 hover:bg-zinc-900 rounded text-amber-500"
          title="Add Action Task"
          id="btn-add-task-trigger"
        >
          <Plus className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* Stats Summary Bento Block */}
      <div className="grid grid-cols-3 border-b border-zinc-900 bg-zinc-950 text-center font-mono text-[10px]" id="pe-stats-grid">
        <div className="py-2 border-r border-zinc-900 flex flex-col justify-center">
          <span className="text-zinc-500 text-[9px] uppercase">PENDING</span>
          <span className="text-zinc-300 font-bold text-sm mt-0.5">{pendingCount}</span>
        </div>
        <div className="py-2 border-r border-zinc-900 flex flex-col justify-center bg-amber-950/10">
          <span className="text-amber-500/80 text-[9px] uppercase">IN WORK</span>
          <span className="text-amber-400 font-bold text-sm mt-0.5">{inProgressCount}</span>
        </div>
        <div className="py-2 flex flex-col justify-center bg-emerald-950/10">
          <span className="text-emerald-500/80 text-[9px] uppercase">RESOLVED</span>
          <span className="text-emerald-400 font-bold text-sm mt-0.5">{completedCount}</span>
        </div>
      </div>

      {/* Quick form */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="p-3 bg-zinc-900/50 border-b border-zinc-900 flex flex-col gap-2" id="task-addition-form">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="Implement TLS validation routes..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-indigo-600"
            autoFocus
            id="input-task-label"
          />
          <div className="flex justify-between items-center bg-zinc-950/50 p-1.5 border border-zinc-900 rounded">
            <span className="text-[10px] text-zinc-500 uppercase">Priority:</span>
            <div className="flex gap-1.5" id="priority-options">
              {(["low", "medium", "high"] as const).map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`px-2 py-0.5 rounded text-[10px] capitalize border cursor-pointer transition-all ${
                    priority === p
                      ? "bg-indigo-600 border-indigo-500 text-white font-medium"
                      : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                  }`}
                  id={`btn-priority-${p}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-1.5 bg-zinc-800 hover:bg-zinc-700 hover:text-white rounded text-xs py-1 text-zinc-200 uppercase tracking-wide font-bold transition-all"
            id="btn-confirm-task-add"
          >
            Deploy New Task
          </button>
        </form>
      )}

      {/* List items */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2" id="task-list-region">
        {plan.length === 0 ? (
          <div className="text-center text-zinc-600 text-xs py-10" id="empty-plan-indicator">
            The Planning Deck is empty. User-agent tasks will populate here when requested.
          </div>
        ) : (
          plan.map((item) => (
            <div
              key={item.id}
              className="group flex gap-2.5 items-start p-2.5 bg-zinc-900/30 border border-zinc-900 rounded-lg hover:border-zinc-800 transition-all cursor-pointer select-none"
              onClick={() => onToggleStatus(item.id)}
              id={`task-row-${item.id}`}
            >
              {getStatusIcon(item.status)}
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <p className={`text-xs leading-relaxed transition-all break-words ${
                  item.status === "done" ? "line-through text-zinc-600" : "text-zinc-300"
                }`}>
                  {item.label}
                </p>
                <div className="flex items-center gap-1.5" id={`task-meta-${item.id}`}>
                  <span className={`px-1.5 py-0.5 rounded-[4px] text-[9px] uppercase border font-semibold ${getPriorityColor(item.priority)}`}>
                    {item.priority}
                  </span>
                  {item.status === "in-progress" && (
                    <span className="text-[10px] text-amber-500 font-mono animate-pulse flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Processing...
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-3 bg-zinc-950/60 border-t border-zinc-900 text-[10px] text-zinc-600 font-mono flex items-center justify-between" id="pe-footer">
        <span>Completion: {plan.length ? Math.round((completedCount / plan.length) * 100) : 0}%</span>
        <span>Engine: ON-THE-FLY</span>
      </div>
    </div>
  );
}
