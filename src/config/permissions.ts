export const permissions = {
  readLead: 'read lead',
  createLead: 'create lead',
  updateLead: 'update lead',
  readAttendance: 'read attendance',
  createAttendance: 'create attendance',
  updateAttendance: 'update attendance',
  readLabour: 'read labour',
  createLabour: 'create labour',
  updateLabour: 'update labour',
  readStock: 'read stock',
  createStock: 'create stock',
  viewInventory: 'view inventory',
  viewProjectReport: 'view project report',
  readProject: 'read project',
  readPlot: 'read plot',
  viewBookingReport: 'view booking report',
  directUpdate: 'direct-update',
} as const;

export type PermissionName = (typeof permissions)[keyof typeof permissions];

export const roles = {
  superadmin: 'superadmin',
  admin: 'admin',
  staff: 'staff',
} as const;

export type RoleName = (typeof roles)[keyof typeof roles];

export function hasAnyPermission(
  userPermissions: string[],
  required: PermissionName | PermissionName[],
): boolean {
  const requiredList = Array.isArray(required) ? required : [required];
  return requiredList.some((permission) => userPermissions.includes(permission));
}

export function hasAnyRole(userRoles: string[], required: RoleName | RoleName[]): boolean {
  const requiredList = Array.isArray(required) ? required : [required];
  return requiredList.some((role) => userRoles.includes(role));
}
