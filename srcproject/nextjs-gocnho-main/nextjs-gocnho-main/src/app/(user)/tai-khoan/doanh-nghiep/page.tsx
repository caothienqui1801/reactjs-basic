import { BusinessProfilePanel } from "@/modules/directory/components/account-panels";
import { ClientRoleGuard } from "@/modules/auth/components/client-role-guard";

export default function TaiKhoanDoanhNghiepPage() {
  return (
    <ClientRoleGuard roles={["business"]}>
      <BusinessProfilePanel />
    </ClientRoleGuard>
  );
}
