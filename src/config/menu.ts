export type MenuKey =
  | 'dashboard'
  | 'crm'
  | 'attendance'
  | 'stock'
  | 'reports'
  | 'approvals'
  | 'profile'
  | 'settings';

export type DrawerScreenName =
  | 'Dashboard'
  | 'Crm'
  | 'Attendance'
  | 'Stock'
  | 'Reports'
  | 'Approvals'
  | 'Profile'
  | 'Settings';

export interface MenuItemConfig {
  key: MenuKey;
  label: string;
  description: string;
  screen: DrawerScreenName;
  enabledInSprint1: boolean;
}

export const menuItems: MenuItemConfig[] = [
  {
    key: 'dashboard',
    label: 'Home',
    description: 'Your daily overview',
    screen: 'Dashboard',
    enabledInSprint1: true,
  },
  {
    key: 'crm',
    label: 'Leads',
    description: 'Manage customer leads',
    screen: 'Crm',
    enabledInSprint1: false,
  },
  {
    key: 'attendance',
    label: 'Attendance',
    description: 'Staff and labour attendance',
    screen: 'Attendance',
    enabledInSprint1: false,
  },
  {
    key: 'stock',
    label: 'Stock',
    description: 'Inventory and stock entries',
    screen: 'Stock',
    enabledInSprint1: false,
  },
  {
    key: 'reports',
    label: 'Reports',
    description: 'Project and business reports',
    screen: 'Reports',
    enabledInSprint1: false,
  },
  {
    key: 'approvals',
    label: 'Approvals',
    description: 'Review pending approvals',
    screen: 'Approvals',
    enabledInSprint1: true,
  },
  {
    key: 'profile',
    label: 'Profile',
    description: 'Your account details',
    screen: 'Profile',
    enabledInSprint1: true,
  },
  {
    key: 'settings',
    label: 'Settings',
    description: 'App preferences',
    screen: 'Settings',
    enabledInSprint1: true,
  },
];

export function getMenuItem(key: MenuKey): MenuItemConfig | undefined {
  return menuItems.find((item) => item.key === key);
}
