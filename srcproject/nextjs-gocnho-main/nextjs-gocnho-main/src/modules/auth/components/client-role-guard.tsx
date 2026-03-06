"use client";

import { useEffect } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { getClientSession } from "../session/session-storage";

type Props = {
  roles: Array<"user" | "business">;
  children: React.ReactNode;
};

export function ClientRoleGuard({ roles, children }: Props) {
  const router = useRouter();
  const [canAccess, setCanAccess] = useState<boolean | null>(null);

  useEffect(() => {
    const currentRole = getClientSession()?.role;
    setCanAccess(currentRole ? roles.includes(currentRole) : false);
  }, [roles]);

  useEffect(() => {
    if (canAccess === false) router.replace("/dang-nhap");
  }, [canAccess, router]);

  if (canAccess !== true) return null;
  return <>{children}</>;
}
