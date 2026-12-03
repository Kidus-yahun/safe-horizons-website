const API_BASE = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

function getClientId() {
  let id = localStorage.getItem("safeHorizonsClientId");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("safeHorizonsClientId", id);
  }
  return id;
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "X-Client-ID": getClientId(),
      ...options.headers,
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "Could not reach the service. Please try again.");
  }
  return response.status === 204 ? (undefined as T) : response.json();
}

export interface ApiList<T> { results: T[] }
