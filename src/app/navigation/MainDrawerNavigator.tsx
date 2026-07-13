import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItem,
  createDrawerNavigator,
} from '@react-navigation/drawer';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { DrawerScreenName, menuItems } from '../../config/menu';
import { ApprovalsScreen } from '../../features/approvals/screens/ApprovalsScreen';
import { AttendanceScreen } from '../../features/attendance/screens/AttendanceScreen';
import { CrmScreen } from '../../features/crm/screens/CrmScreen';
import { DashboardScreen } from '../../features/dashboard/screens/DashboardScreen';
import { ProfileScreen } from '../../features/profile/screens/ProfileScreen';
import { ReportsScreen } from '../../features/reports/screens/ReportsScreen';
import { SettingsScreen } from '../../features/settings/screens/SettingsScreen';
import { StockScreen } from '../../features/stock/screens/StockScreen';
import { useAuthStore } from '../../store/authStore';
import { useProjectStore } from '../../store/projectStore';
import { AppButton } from '../../shared/components/AppButton';
import { usePermissions } from '../../shared/hooks/usePermissions';
import { colors } from '../../shared/theme/colors';
import { spacing } from '../../shared/theme/spacing';
import { typography } from '../../shared/theme/typography';

export type MainDrawerParamList = {
  Dashboard: undefined;
  Crm: undefined;
  Attendance: undefined;
  Stock: undefined;
  Reports: undefined;
  Approvals: undefined;
  Profile: undefined;
  Settings: undefined;
};

const Drawer = createDrawerNavigator<MainDrawerParamList>();

const screenComponents: Record<DrawerScreenName, React.ComponentType> = {
  Dashboard: DashboardScreen,
  Crm: CrmScreen,
  Attendance: AttendanceScreen,
  Stock: StockScreen,
  Reports: ReportsScreen,
  Approvals: ApprovalsScreen,
  Profile: ProfileScreen,
  Settings: SettingsScreen,
};

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const selectedProject = useProjectStore((state) => state.getSelectedProject());
  const { canViewMenu } = usePermissions();

  const visibleItems = menuItems.filter(
    (item) => item.enabledInSprint1 && canViewMenu(item.key),
  );

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContent}>
      <View style={styles.header}>
        <Text style={styles.userName}>{user?.name ?? 'Welcome'}</Text>
        <Text style={styles.userEmail}>{user?.email ?? ''}</Text>
        {selectedProject ? (
          <Text style={styles.projectName}>Project: {selectedProject.name}</Text>
        ) : null}
      </View>

      {visibleItems.map((item) => (
        <DrawerItem
          key={item.key}
          label={item.label}
          onPress={() => props.navigation.navigate(item.screen)}
          labelStyle={styles.drawerLabel}
          inactiveTintColor={colors.text}
        />
      ))}

      <View style={styles.footer}>
        <AppButton label="Sign out" variant="secondary" onPress={() => void logout()} />
      </View>
    </DrawerContentScrollView>
  );
}

export function MainDrawerNavigator() {
  const { canViewMenu } = usePermissions();

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      initialRouteName="Dashboard"
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.textOnPrimary,
        headerTitleStyle: { ...typography.bodyMedium, color: colors.textOnPrimary },
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.textSecondary,
      }}
    >
      {menuItems
        .filter((item) => item.enabledInSprint1 && canViewMenu(item.key))
        .map((item) => {
          const Component = screenComponents[item.screen];

          return (
            <Drawer.Screen
              key={item.key}
              name={item.screen}
              component={Component}
              options={{ title: item.label }}
            />
          );
        })}
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
    paddingTop: spacing.lg,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    gap: spacing.xs,
  },
  userName: {
    ...typography.h3,
  },
  userEmail: {
    ...typography.caption,
  },
  projectName: {
    ...typography.caption,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  drawerLabel: {
    ...typography.body,
  },
  footer: {
    marginTop: 'auto',
    padding: spacing.lg,
  },
});
