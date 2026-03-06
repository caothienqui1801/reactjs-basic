import { BusinessAdsPanel } from "@/modules/directory/components/account-panels";
import { ClientRoleGuard } from "@/modules/auth/components/client-role-guard";

export default function TaiKhoanDoanhNghiepGoiQuangCaoPage() {
  return (
    <ClientRoleGuard roles={["business"]}>
      <BusinessAdsPanel />
    </ClientRoleGuard>
  );
}
