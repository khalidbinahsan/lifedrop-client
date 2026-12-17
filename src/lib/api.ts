import axios, { AxiosError } from "axios";

// token is null when the user is logged out. That result is kept for a minute so
// public pages do not ask for a token on every request (login/logout reset it).
let cached: { token: string | null; exp: number } | null = null;
let pending: Promise<string | null> | null = null;

function readExp(token: string): number {
  try {
    const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return (payload.exp ?? 0) * 1000;
  } catch {
    return 0;
  }
}

/** Gets a JWT from Better Auth (same origin) and caches it until shortly before it expires. */
export async function getApiToken(): Promise<string | null> {
  if (cached && cached.exp - Date.now() > 60_000) return cached.token;
  pending ??= fetch("/api/auth/token", { credentials: "include" })
    .then(async (res) => {
      if (res.status === 401) {
        cached = { token: null, exp: Date.now() + 120_000 };
        return null;
      }
      if (!res.ok) return null;
      const { token } = (await res.json()) as { token?: string };
      if (!token) return null;
      cached = { token, exp: readExp(token) };
      return token;
    })
    .catch(() => null)
    .finally(() => {
      pending = null;
    });
  return pending;
}

export function clearApiToken() {
  cached = null;
}

export const api = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api`,
  timeout: 30_000,
});

api.interceptors.request.use(async (config) => {
  const token = await getApiToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/** A readable message from an API or network error. */
export function errorMessage(error: unknown, fallback = "Something went wrong"): string {
  if (error instanceof AxiosError) {
    const message = (error.response?.data as { message?: string } | undefined)?.message;
    if (message) return message;
    if (!error.response) return "Cannot reach the server. Please try again.";
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
