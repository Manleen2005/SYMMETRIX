import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from "recharts";

interface MetricsChartsProps {
  history: any[]; // Matches the exact prop name thrown by App.tsx
  currentMetrics: any;
}

export const MetricsCharts: React.FC<MetricsChartsProps> = ({ history, currentMetrics }) => {
  // Wait until data exists before trying to draw the charts
  if (!history || history.length === 0) {
    return (
      <div className="flex justify-center items-center h-64 border border-slate-700 rounded-lg bg-slate-800/50">
        <span className="text-slate-500 font-mono text-sm animate-pulse">Waiting for telemetry stream...</span>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px", width: "100%" }}>
      
      {/* Live System Throughput Timeline */}
      <div className="bg-slate-900" style={{ padding: "15px", border: "1px solid #334155", borderRadius: "8px" }}>
        <h3 style={{ marginBottom: "10px", fontWeight: "bold", color: "#e2e8f0" }}>System Throughput & Arrival Rate</h3>
        <ResponsiveContainer width="100%" height={250}>
          {/* We feed the 'history' array into the chart */}
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }} />
            <Legend />
            {/* isAnimationActive={false} prevents lag during high-speed data streams */}
            <Line type="monotone" dataKey="throughput" stroke="#818cf8" dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="arrival_rate" stroke="#34d399" dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Queue Depth Contention Chart */}
      <div className="bg-slate-900" style={{ padding: "15px", border: "1px solid #334155", borderRadius: "8px" }}>
        <h3 style={{ marginBottom: "10px", fontWeight: "bold", color: "#e2e8f0" }}>Queue Length & Active Servers</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={history}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis dataKey="time" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }} />
            <Legend />
            <Bar dataKey="queue_len" fill="#f87171" isAnimationActive={false} />
            <Bar dataKey="active_servers" fill="#fbbf24" isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};