import { PublicShell } from "@/modules/directory/components/public-shell";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <PublicShell>{children}</PublicShell>;
}
