import fallbackProjects from "./data/projects.js";

const BASE = (import.meta.env && import.meta.env.VITE_API_URL) || "";

// Load projects from the Express API; fall back to the local copy if the API is down.
export async function getProjects() {
  try {
    const res = await fetch(`${BASE}/api/projects`);
    if (!res.ok) throw new Error(res.statusText);
    const data = await res.json();
    return Array.isArray(data) && data.length ? data : fallbackProjects;
  } catch {
    return fallbackProjects;
  }
}

// Send the contact form. Throws an Error with a readable message on failure.
export async function sendMessage(payload) {
  let res;
  try {
    res = await fetch(`${BASE}/api/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error("OFFLINE");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "OFFLINE");
  return data;
}
