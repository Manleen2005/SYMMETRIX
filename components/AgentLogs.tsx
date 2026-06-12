// src/components/AgentLogs.tsx
import React from 'react';
import { Cpu } from 'lucide-react';
import { AgentDecision } from '../types';

interface AgentLogsProps {
  logs: { decision: AgentDecision, timestamp: number }[];
}

export const AgentLogs: React.FC<AgentLogsProps> = ({ logs }) => {
  return (
    <div className="w-96 bg-slate-900 border-l border-slate-800 p-6 flex flex-col shrink-0">
      <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-indigo-400">
        <Cpu className="w-5 h-5" /> Agent Decisions
      </h2>
      
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {logs.length === 0 ? (
          <div className="text-slate-500 font-mono text-sm pt-4">
            {'>'} Waiting for analysis...
          </div>
        ) : (
          logs.slice().reverse().map((log, index) => {
            // SAFETY NET: Provide a default string if 'action' is missing
            const actionText = log.decision?.action || 'SYSTEM_EVENT';
            
            return (
              <div key={log.timestamp || index} className="bg-slate-800 p-3 rounded-lg border border-slate-700 font-mono text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className={`font-semibold ${actionText === 'switch_strategy' ? 'text-emerald-400' : 'text-indigo-400'}`}>
                    {/* Safely display the action in uppercase */}
                    {actionText.toUpperCase().replace('_', ' ')}
                  </span>
                  <span className="text-slate-500 text-[10px]">
                    {log.timestamp ? new Date(log.timestamp).toLocaleTimeString() : '--:--:--'}
                  </span>
                </div>
                
                <p className="text-slate-300 mb-1">{log.decision?.message || 'No details provided.'}</p>
                
                {log.decision?.strategy && (
                  <div className="text-slate-400 text-[10px] mt-1">
                    Strategy: <span className="text-white font-bold">{log.decision.strategy}</span>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};