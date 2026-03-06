import { httpClient } from "@/services/http/client";
import type { AuthResponse, LoginPayload, RegisterPayload } from "./auth.types";

const mockAccounts = [
  {
    id: "u-1",
    fullName: "Hồ Hoàng Phúc",
    email: "user@travinh.vn",
    password: "123456",
    role: "user" as const,
  },
  {
    id: "u-business-1",
    fullName: "Cty TNHH Thương Mại Dịch Vụ Du Lịch Trà Vinh",
    email: "business@travinh.vn",
    password: "123456",
    role: "business" as const,
  },
];

export const authService = {
  async login(payload: LoginPayload) {
    const useMock = process.env.NEXT_PUBLIC_USE_MOCK !== "false";
    if (useMock) {
      const account = mockAccounts.find(
        (it) =>
          it.email.toLowerCase() === payload.identity.toLowerCase() &&
          it.password === payload.password,
      );
      if (!account) throw new Error("Đăng nhập thất bại.");

      return {
        accessToken: "mock-access-token",
        refreshToken: "mock-refresh-token",
        user: {
          id: account.id,
          fullName: account.fullName,
          email: account.email,
          role: account.role,
        },
      } satisfies AuthResponse;
    }

    return httpClient.post<AuthResponse>("/auth/login", payload);
  },
  async register(payload: RegisterPayload) {
    const useMock = process.env.NEXT_PUBLIC_USE_MOCK !== "false";
    if (useMock) {
      return {
        accessToken: "mock-access-token",
        refreshToken: "mock-refresh-token",
        user: {
          id: `u-${Date.now()}`,
          fullName: payload.fullName,
          email: payload.email,
          role: "user",
        },
      } satisfies AuthResponse;
    }

    return httpClient.post<AuthResponse>("/auth/register", payload);
  },
};
