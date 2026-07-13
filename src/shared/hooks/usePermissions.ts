import { useCallback, useMemo } from 'react';

import { MenuKey } from '../../config/menu';
import { permissions } from '../../config/permissions';
import { useAuthStore } from '../../store/authStore';

const ADMIN_ROLES = new Set(['admin', 'superadmin', 'super-admin', 'super admin']);

function normalizeRole(role: string): string {
  return role.trim().toLowerCase();
}

function isAdminRole(role: string): boolean {
  const normalized = normalizeRole(role);
  return ADMIN_ROLES.has(normalized) || normalized.replace(/[\s-]/g, '') === 'superadmin';
}

export function usePermissions() {
  const userPermissions = useAuthStore((state) => state.permissions);
  const userRoles = useAuthStore((state) => state.roles);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const hasPermission = useCallback(
    (permission: string) => userPermissions.includes(permission),
    [userPermissions],
  );

  const hasAnyPermission = useCallback(
    (required: string[]) => required.some((permission) => userPermissions.includes(permission)),
    [userPermissions],
  );

  const hasRole = useCallback(
    (role: string) => userRoles.some((userRole) => normalizeRole(userRole) === normalizeRole(role)),
    [userRoles],
  );

  const hasAnyRole = useCallback(
    (required: string[]) =>
      required.some((role) => userRoles.some((userRole) => normalizeRole(userRole) === normalizeRole(role))),
    [userRoles],
  );

  const hasAdminAccess = useMemo(
    () => userRoles.some((role) => isAdminRole(role)),
    [userRoles],
  );

  const canViewMenu = useCallback(
    (menuKey: MenuKey): boolean => {
      if (!isAuthenticated && menuKey !== 'dashboard') {
        return false;
      }

      switch (menuKey) {
        case 'dashboard':
        case 'profile':
        case 'settings':
          return true;
        case 'crm':
          return hasPermission(permissions.readLead);
        case 'attendance':
          return (
            hasAnyPermission([
              permissions.readAttendance,
              permissions.createAttendance,
              permissions.updateAttendance,
              permissions.readLabour,
              permissions.createLabour,
              permissions.updateLabour,
            ]) || hasAdminAccess
          );
        case 'stock':
          return (
            hasAnyPermission([permissions.readStock, permissions.createStock]) || hasAdminAccess
          );
        case 'reports':
          return hasAnyPermission([
            permissions.viewInventory,
            permissions.viewProjectReport,
            permissions.viewBookingReport,
          ]);
        case 'approvals':
          return hasPermission(permissions.directUpdate) || hasAdminAccess;
        default:
          return false;
      }
    },
    [hasAdminAccess, hasAnyPermission, hasPermission, isAuthenticated],
  );

  return {
    hasPermission,
    hasAnyPermission,
    hasRole,
    hasAnyRole,
    canViewMenu,
    permissions: userPermissions,
    roles: userRoles,
  };
}
