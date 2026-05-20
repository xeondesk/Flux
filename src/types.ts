export interface VirtualFile {
  path: string;
  content: string;
  language: string;
}

export interface PlanItem {
  id: string;
  label: string;
  status: "pending" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
}

export interface ToolItem {
  id: string;
  name: string;
  category: "vcs" | "automation" | "database" | "infra" | "api";
  status: "connected" | "idle" | "configured" | "disconnected";
  icon: string;
  description: string;
  pingMs?: number;
}

export interface MemoryVector {
  id: string;
  topic: string;
  content: string;
  similarity: number;
}

export interface AgentOperation {
  type: "search_memory" | "read_file" | "write_file" | "run_terminal" | "git_commit" | "save_memory";
  label: string;
  filepath?: string;
  code?: string;
  command?: string;
  output: string;
}

export interface ExecutionEvent {
  timestamp: string;
  level: "info" | "success" | "warn" | "error" | "agent";
  message: string;
  source: string;
}

export interface ChatMessage {
  id: string;
  sender: "human" | "agent";
  text: string;
  timestamp: string;
  thoughts?: string;
  operations?: AgentOperation[];
}

export interface AgentPermission {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string; // Icon name as string or color tag
  fileSystemAccess: boolean;
  terminalAccess: boolean;
  externalAPIAccess: boolean;
}

export interface AgentCredential {
  id: string;
  agentId: string;
  agentName: string;
  serviceName: string;
  tokenValue: string;
  status: "active" | "revoked";
  lastVerified: string;
}


