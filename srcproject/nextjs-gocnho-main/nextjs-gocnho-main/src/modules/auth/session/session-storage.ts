import type { Role } from "@/modules/directory/types";

export type ClientSession = {
  id: string;
  fullName: string;
  email: string;
  role: Exclude<Role, "guest">;
};

const KEY = "gocnho_client_session";

export function getClientSession(): ClientSession | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ClientSession;
  } catch {
    return null;
  }
}

export function setClientSession(session: ClientSession) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(session));
}

export function clearClientSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}
