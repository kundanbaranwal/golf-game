/* eslint-disable @typescript-eslint/no-explicit-any */
import { getToken } from "@/lib/auth";

const API_BASE =
  ((import.meta as ImportMeta & { env?: Record<string, string> }).env
    ?.VITE_API_URL as string | undefined) || "http://localhost:5000/api";

type RequestOptions = {
  method?: string;
  body?: unknown;
  token?: string;
};

async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const token = options.token ?? getToken();
  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method || "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const isJson = response.headers
    .get("content-type")
    ?.includes("application/json");
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    const message =
      (data as { message?: string } | null)?.message || "Request failed";
    throw new Error(message);
  }

  return data as T;
}

export const api = {
  login: (payload: { email: string; password: string }) =>
    request<{ token: string; user: any }>("/auth/login", {
      method: "POST",
      body: payload,
    }),

  signup: (payload: {
    name: string;
    email: string;
    password: string;
    charity_id?: number | null;
    charity_percentage?: number;
  }) =>
    request<{ message: string; userId: number }>("/auth/signup", {
      method: "POST",
      body: payload,
    }),

  me: () => request<any>("/auth/me"),

  getCharities: () => request<any[]>("/charities"),

  getScores: () => request<any[]>("/scores"),
  addScore: (payload: { score: number; date: string }) =>
    request<{ message: string }>("/scores", { method: "POST", body: payload }),
  updateScore: (id: number, payload: { score: number; date: string }) =>
    request<{ message: string }>(`/scores/${id}`, {
      method: "PUT",
      body: payload,
    }),

  getSubscription: () => request<any>("/subscription/me"),
  createSubscription: (payload: {
    planType: "monthly" | "yearly";
    paymentGateway?: string;
  }) => request<any>("/subscription/create", { method: "POST", body: payload }),
  verifySubscription: (payload: {
    subscriptionId: number;
    paymentId: string;
    razorpayOrderId?: string;
    razorpaySignature?: string;
    status?: "active" | "inactive";
  }) =>
    request<{ message: string }>("/subscription/verify", {
      method: "POST",
      body: payload,
    }),

  getLatestDraw: () => request<any>("/draw/latest"),
  runDraw: (payload?: { mode?: string; simulate?: boolean }) => request<any>("/draw/run", { method: "POST", body: payload || {} }),
  publishDraw: (id: number) => request<any>(`/draw/${id}/publish`, { method: "PUT" }),

  getAllWinners: () => request<any[]>("/winners/all"),
  getMyWinners: () => request<any[]>("/winners/me"),
  getPendingWinners: () => request<any[]>("/winners/pending"),
  updateWinnerStatus: (
    id: number,
    payload: { status: "pending" | "paid"; prize_amount?: number | null },
  ) =>
    request<{ message: string }>(`/winners/${id}/status`, {
      method: "PATCH",
      body: payload,
    }),

  addCharity: (payload: {
    name: string;
    description?: string;
    image_url?: string;
    category?: string;
    upcoming_events?: string;
  }) =>
    request<{ message: string }>("/charities", {
      method: "POST",
      body: payload,
    }),
  updateCharity: (id: number, payload: {
    name: string;
    description?: string;
    image_url?: string;
    category?: string;
    upcoming_events?: string;
  }) =>
    request<{ message: string }>(`/charities/${id}`, {
      method: "PUT",
      body: payload,
    }),
  deleteCharity: (id: number) =>
    request<{ message: string }>(`/charities/${id}`, {
      method: "DELETE",
    }),

  getReports: () => request<any>("/admin/reports"),
  adminUpdateUser: (id: number, payload: { name: string; email: string; charity_percentage: number }) =>
    request<{ message: string }>(`/admin/users/${id}`, {
      method: "PUT",
      body: payload,
    }),
  adminGetScores: (id: number) => request<any[]>(`/admin/users/${id}/scores`),
  adminUpdateScore: (id: number, payload: { score: number; date: string }) =>
    request<{ message: string }>(`/admin/scores/${id}`, {
      method: "PUT",
      body: payload,
    }),

  adminGetUsers: () => request<any[]>("/admin/users"),
  adminSetUserBlocked: (id: number, blocked: boolean) =>
    request<{ message: string }>(`/admin/users/${id}/block`, {
      method: "PATCH",
      body: { blocked },
    }),
  adminSetUserSubscription: (
    id: number,
    payload: { status: "active" | "inactive"; plan: "monthly" | "yearly" },
  ) =>
    request<{ message: string }>(`/admin/users/${id}/subscription`, {
      method: "PATCH",
      body: payload,
    }),
};
