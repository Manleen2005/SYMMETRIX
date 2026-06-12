// src/types.ts

// --- Data Structures for the Simulator ---

export interface ServerMetrics {
    id: number;
    load: number;
    capacity: number;
}

export interface MetricsPayload {
    time: number;
    queue_len: number;
    completed_total: number;
    fairness_std: number;
    current_strategy: string;
    servers: ServerMetrics[];
}

export interface WebSocketMessage {
    run_id: number;
    payload: MetricsPayload;
}

// --- Data Structure for the Gemini Agent Decision (Output) ---

export interface AgentDecision {
    action: "start_run" | "stop_run" | "switch_strategy" | "explain";
    strategy: string | null; // e.g., "consistent_hash"
    params: Record<string, any>;
    message: string;
}