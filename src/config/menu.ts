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
}

export const menuItems: MenuItemConfig[] = [
  {
    key: 'dashboard',
    label: 'Home',
    description: 'Your daily overview',
    screen: 'Dashboard',
  },
  {
    key: 'crm',
    label: 'Leads',
    description: 'Manage customer leads',
    screen: 'Crm',
  },
  {
    key: 'attendance',
    label: 'Attendance',
    description: 'Staff and labour attendance',
    screen: 'Attendance',
  },
  {
    key: 'stock',
    label: 'Stock',
    description: 'Inventory and stock entries',
    screen: 'Stock',
  },
  {
    key: 'reports',
    label: 'Reports',
    description: 'Project and business reports',
    screen: 'Reports',
  },
  {
    key: 'approvals',
    label: 'Approvals',
    description: 'Review pending approvals',
    screen: 'Approvals',
  },
  {
    key: 'profile',
    label: 'Profile',
    description: 'Your account details',
    screen: 'Profile',
  },
  {
    key: 'settings',
    label: 'Settings',
    description: 'App preferences',
    screen: 'Settings',
  },
];

export function getMenuItem(key: MenuKey): MenuItemConfig | undefined {
  return menuItems.find((item) => item.key === key);
}
