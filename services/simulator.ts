import { API_BASE_URL, WEBSOCKET_URL } from "../constants";

// We need to keep track of the run ID so the backend knows which simulation to stop
let currentRunId: number | null = null;

export const startSimulation = async (strategy: string) => {
  const response = await fetch(`${API_BASE_URL}/api/runs/start`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    // The Python backend is looking for a JSON object with 'strategy'
    body: JSON.stringify({ strategy: strategy }),
  });

  if (!response.ok) {
    throw new Error("Failed to start simulation");
  }
  
  const data = await response.json();
  currentRunId = data.run_id; // Save the ID assigned by the database
  return data;
};

export const stopSimulation = async () => {
  if (currentRunId === null) return;

  const response = await fetch(`${API_BASE_URL}/api/runs/stop`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    // The Python backend needs the specific run_id to stop it
    body: JSON.stringify({ run_id: currentRunId }),
  });

  if (!response.ok) {
    throw new Error("Failed to stop simulation");
  }
  
  currentRunId = null;
  return response.json();
};

export const connectWebSocket = (onMessage: (data: any) => void) => {
  // Notice the /api/ws prefix matches your main.py router inclusion!
  const ws = new WebSocket("ws://localhost:8001/api/ws");

  ws.onopen = () => {
    console.log("Connected to SYMMETRIX Backend Kernel WebSocket Engine");
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      onMessage(data);
    } catch (err) {
      console.error("Error parsing telemetry frame:", err);
    }
  };

  ws.onerror = (error) => {
    console.error("WebSocket network contention error:", error);
  };

  return ws;
};