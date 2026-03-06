import { ClientRoleGuard } from "@/modules/auth/components/client-role-guard";
import { PublicShell } from "@/modules/directory/components/public-shell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <PublicShell>
      <ClientRoleGuard roles={["business"]}>{children}</ClientRoleGuard>
    </PublicShell>
  );
}
