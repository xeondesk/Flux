import React, { useState } from "react";
import { Folder, File, Plus, Trash, Code, Search, X } from "lucide-react";
import { VirtualFile } from "../types";

interface FileExplorerProps {
  files: VirtualFile[];
  activePath: string;
  onSelectFile: (path: string) => void;
  onCreateFile: (path: string) => void;
  onDeleteFile: (path: string) => void;
}

export default function FileExplorer({
  files,
  activePath,
  onSelectFile,
  onCreateFile,
  onDeleteFile,
}: FileExplorerProps) {
  const [newFileName, setNewFileName] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;
    
    // Normalize path
    let normalizedPath = newFileName.trim();
    if (normalizedPath.startsWith("/")) {
      normalizedPath = normalizedPath.substring(1);
    }
    
    onCreateFile(normalizedPath);
    setNewFileName("");
    setIsAdding(false);
  };

  const getFileIcon = (path: string) => {
    if (path.endsWith(".md")) return <Code className="w-4 h-4 text-emerald-400" id={`icon-md-${path}`} />;
    if (path.endsWith(".json")) return <Code className="w-4 h-4 text-amber-400" id={`icon-jsn-${path}`} />;
    return <Code className="w-4 h-4 text-sky-400" id={`icon-js-${path}`} />;
  };

  const filteredFiles = files.filter((file) =>
    file.path.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-zinc-950 text-zinc-300 font-sans border-r border-zinc-800" id="file-explorer-container">
      {/* Search Header */}
      <div className="p-3 border-b border-zinc-800 flex items-center justify-between" id="fe-header">
        <div className="flex items-center gap-2">
          <Folder className="w-4 h-4 text-zinc-400 fill-zinc-400/20" id="fe-folder-icon" />
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Workspace Files</span>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="p-1 hover:bg-zinc-900 rounded text-zinc-400 hover:text-zinc-100 transition-colors"
          title="Add File"
          id="btn-add-file-trigger"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="px-3 py-2 border-b border-zinc-900 bg-zinc-950/40 relative flex items-center gap-1.5" id="file-search-bar">
        <div className="relative flex-1 flex items-center">
          <Search className="absolute left-2.5 w-3.5 h-3.5 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter files or paths..."
            className="w-full bg-zinc-900 placeholder-zinc-500 text-xs text-zinc-200 border border-zinc-850 rounded pl-8 pr-7 py-1 focus:outline-none focus:border-zinc-700 transition"
            id="fe-search-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2 p-0.5 hover:bg-zinc-800 rounded text-zinc-500 hover:text-zinc-200 transition"
              id="fe-search-clear"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Add File Minimalist Form */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="p-2 border-b border-zinc-900 bg-zinc-900/40 flex items-center gap-1" id="file-add-form">
          <input
            type="text"
            value={newFileName}
            onChange={(e) => setNewFileName(e.target.value)}
            placeholder="src/utils.js..."
            className="flex-1 bg-zinc-950 border border-zinc-800 rounded px-2 py-1 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-700"
            autoFocus
            id="input-new-filename"
          />
          <button
            type="submit"
            className="px-2 py-1 bg-zinc-800 hover:bg-zinc-700 rounded text-[10px] uppercase font-bold text-zinc-200 transition-all"
            id="btn-confirm-file-add"
          >
            Create
          </button>
        </form>
      )}

      {/* File Tree List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-[2px]" id="file-list-region">
        {filteredFiles.length === 0 ? (
          <div className="text-center text-zinc-650 text-xs py-10 px-4" id="empty-files-indicator">
            {files.length === 0 ? (
              <span>No files in workspace.</span>
            ) : (
              <span className="leading-relaxed block">
                No matching files found for "<strong className="text-zinc-400 break-all">{searchQuery}</strong>".
              </span>
            )}
          </div>
        ) : (
          filteredFiles.map((file) => {
            const isActive = file.path === activePath;
            return (
              <div
                key={file.path}
                className={`group flex items-center justify-between rounded px-2 py-1 text-xs cursor-pointer transition-colors relative ${
                  isActive
                    ? "bg-zinc-800 text-zinc-100 border-l-2 border-indigo-500 font-medium"
                    : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
                }`}
                onClick={() => onSelectFile(file.path)}
                id={`file-row-${file.path.replace(/[^a-zA-Z0-9]/g, "-")}`}
              >
                <div className="flex items-center gap-2 truncate pr-2">
                  {getFileIcon(file.path)}
                  <span className="truncate" title={file.path}>
                    {file.path}
                  </span>
                </div>
                
                {/* Delete button (hidden by default, shown on group hover) */}
                {files.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteFile(file.path);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-zinc-700 rounded text-zinc-500 hover:text-rose-400 transition-all"
                    title="Delete File"
                    id={`btn-del-${file.path.replace(/[^a-zA-Z0-9]/g, "-")}`}
                  >
                    <Trash className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="p-3 bg-zinc-950/60 border-t border-zinc-900 text-[10px] text-zinc-600 font-mono flex items-center justify-between" id="fe-footer">
        <span>Files: {filteredFiles.length} of {files.length}</span>
        <span>Storage: MEMORY</span>
      </div>
    </div>
  );
}
