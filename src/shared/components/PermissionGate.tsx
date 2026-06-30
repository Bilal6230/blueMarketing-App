import { ReactNode } from 'react';

import { hasAnyPermission, PermissionName } from '../../config/permissions';
import { useAuthStore } from '../../store/authStore';

interface PermissionGateProps {
  permissions?: PermissionName | PermissionName[];
  requireAny?: boolean;
  fallback?: ReactNode;
  children: ReactNode;
}

export function PermissionGate({
  permissions = [],
  requireAny = true,
  fallback = null,
  children,
}: PermissionGateProps) {
  const userPermissions = useAuthStore((state) => state.permissions);
  const required = Array.isArray(permissions) ? permissions : [permissions];

  if (required.length === 0) {
    return <>{children}</>;
  }

  const allowed = requireAny
    ? hasAnyPermission(userPermissions, required)
    : required.every((permission) => userPermissions.includes(permission));

  if (!allowed) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
