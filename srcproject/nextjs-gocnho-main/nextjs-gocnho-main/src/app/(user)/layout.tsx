import { ClientRoleGuard } from "@/modules/auth/components/client-role-guard";
import { PublicShell } from "@/modules/directory/components/public-shell";

export default function UserLayout({ children }: { children: React.ReactNode }) {
  return (
    <PublicShell>
      <ClientRoleGuard roles={["user", "business"]}>{children}</ClientRoleGuard>
    </PublicShell>
  );
}
