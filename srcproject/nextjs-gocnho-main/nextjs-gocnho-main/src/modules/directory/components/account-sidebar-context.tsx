"use client";

import { createContext, useContext } from "react";

type AccountSidebarContextValue = {
  isAccountRoute: boolean;
  accountSidebarOpen: boolean;
  setAccountSidebarOpen: (open: boolean) => void;
};

export const AccountSidebarContext = createContext<AccountSidebarContextValue | null>(null);

export function useAccountSidebar() {
  return useContext(AccountSidebarContext);
}
