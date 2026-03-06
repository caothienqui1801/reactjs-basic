import { BusinessPostsPanel } from "@/modules/directory/components/account-panels";
import { ClientRoleGuard } from "@/modules/auth/components/client-role-guard";

export default function TaiKhoanDoanhNghiepBaiDangPage() {
  return (
    <ClientRoleGuard roles={["business"]}>
      <BusinessPostsPanel />
    </ClientRoleGuard>
  );
}
