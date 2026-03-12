const TOKEN_KEY = "nabdnews_token";
const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

export class AuthenticationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthenticationError";
  }
}

export function handleApiError(error: any, defaultMsg = "Unknown API error") {
  if (error?.status === 401) {
    return new AuthenticationError("Unauthorized - please log in again.");
  }
  if (error?.status >= 400) {
    return new Error(defaultMsg);
  }
  throw defaultMsg;
}

function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export async function apiFetch(
  path: string,
  options: { headers?: Record<string, string> } & RequestInit = {}
) {
  const token = getAuthToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };

  // Attach JWT if available
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      ...options,
      headers,
    });
    
    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    return res.json();
  } catch (err) {
    console.error("API Fetch Error:", err);
    throw err;
  }
}