import React from "react";

interface Server {
  id: string | number;
  name: string;
  status: "idle" | "processing" | "busy" | "overloaded";
  currentJob?: string;
  loadPercentage: number;
}

interface ServerGridProps {
  servers?: Server[]; // Data passed down from the backend telemetry state
}

export const ServerGrid: React.FC<ServerGridProps> = ({ servers = [] }) => {
  // Fallback sample layout if backend hasn't initialized the server array yet
  const displayServers = servers.length > 0 ? servers : Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    name: `Server-${String.fromCharCode(65 + i)}`,
    status: "idle" as const,
    loadPercentage: 0,
  }));

  // Helper helper to match status to clean styling classes
  const getStatusColor = (status: Server["status"]) => {
    switch (status) {
      case "processing":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/40";
      case "busy":
        return "bg-amber-500/20 text-amber-400 border-amber-500/40";
      case "overloaded":
        return "bg-rose-500/20 text-rose-400 border-rose-500/40";
      default:
        return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
  };

  return (
    <div className="w-100 p-4 rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-md font-semibold text-slate-200">Server Cluster Processing Grid</h3>
        <span className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">
          Active Nodes: {displayServers.filter(s => s.status !== "idle").length} / {displayServers.length}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {displayServers.map((server) => (
          <div
            key={server.id}
            className={`p-3 rounded-lg border flex flex-col gap-2 transition-all duration-300 ${getStatusColor(
              server.status
            )}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium tracking-wide">{server.name}</span>
              <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded border border-current">
                {server.status}
              </span>
            </div>

            {/* Load Capacity Bar */}
            <div className="w-full bg-slate-950/60 rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-current transition-all duration-500"
                style={{ width: `${Math.min(server.loadPercentage || (server.status !== "idle" ? 45 : 0), 100)}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[11px] opacity-80">
              <span>Load Capacity</span>
              <span>{server.loadPercentage || (server.status !== "idle" ? 45 : 0)}%</span>
            </div>
            
            {server.currentJob && (
              <div className="text-[10px] truncate border-t border-dashed border-current/20 pt-1 mt-1 font-mono opacity-70">
                Job: {server.currentJob}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};