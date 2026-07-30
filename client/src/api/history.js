const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

async function parseApiResponse(response) {
  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || "The request failed");
  }

  return payload.data;
}

export async function fetchHistorySnapshots() {
  const response = await fetch(`${API_BASE_URL}/api/history`);
  return parseApiResponse(response);
}

export async function createHistorySnapshot(snapshot) {
  const response = await fetch(`${API_BASE_URL}/api/history`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(snapshot)
  });

  return parseApiResponse(response);
}

export async function deleteHistorySnapshot(snapshotId) {
  const response = await fetch(`${API_BASE_URL}/api/history/${snapshotId}`, {
    method: "DELETE"
  });

  return parseApiResponse(response);
}
