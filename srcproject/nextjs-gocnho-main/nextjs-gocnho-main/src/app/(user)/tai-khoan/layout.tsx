import { AccountShell } from "@/modules/directory/components/account-shell";

export default function TaiKhoanLayout({ children }: { children: React.ReactNode }) {
  return <AccountShell>{children}</AccountShell>;
}
