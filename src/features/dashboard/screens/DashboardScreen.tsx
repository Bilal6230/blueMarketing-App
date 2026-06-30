import { useQuery } from '@tanstack/react-query';
import { RefreshControl, StyleSheet, Text, View } from 'react-native';

import { dashboardApi } from '../api/dashboardApi';
import { DashboardCard } from '../components/DashboardCard';
import { DashboardSection } from '../components/DashboardSection';
import { permissions } from '../../../config/permissions';
import { AppSkeleton } from '../../../shared/components/AppSkeleton';
import { ErrorState } from '../../../shared/components/ErrorState';
import { Screen } from '../../../shared/components/Screen';
import { usePermissions } from '../../../shared/hooks/usePermissions';
import { getFriendlyErrorMessage } from '../../../core/api/errorHandler';
import { useAuthStore } from '../../../store/authStore';
import { useProjectStore } from '../../../store/projectStore';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { colors } from '../../../shared/theme/colors';

function hasSectionData(value: unknown): boolean {
  return value !== null && value !== undefined;
}

export function DashboardScreen() {
  const user = useAuthStore((state) => state.user);
  const selectedProject = useProjectStore((state) => state.getSelectedProject());
  const selectedProjectId = useProjectStore((state) => state.selectedProjectId);
  const { hasPermission } = usePermissions();

  const dashboardQuery = useQuery({
    queryKey: ['dashboard', selectedProjectId],
    queryFn: () => dashboardApi.getDashboard(),
    enabled: !!user,
  });

  const canViewCrm = hasPermission(permissions.readLead);
  const canViewAttendance = true;
  const canViewStock =
    hasPermission(permissions.readStock) || hasPermission(permissions.createStock);
  const canViewApprovals = hasPermission(permissions.directUpdate);

  if (dashboardQuery.isLoading && !dashboardQuery.data) {
    return (
      <Screen title="Home" subtitle="Loading your overview…" includeTopInset={false}>
        <AppSkeleton rows={4} />
      </Screen>
    );
  }

  if (dashboardQuery.isError && !dashboardQuery.data) {
    return (
      <Screen title="Home" includeTopInset={false}>
        <ErrorState
          message={getFriendlyErrorMessage(dashboardQuery.error)}
          onRetry={() => void dashboardQuery.refetch()}
        />
      </Screen>
    );
  }

  const data = dashboardQuery.data;
  const firstName = user?.name?.split(' ')[0] ?? 'there';

  return (
    <Screen
      title={`Welcome, ${firstName}`}
      subtitle={
        selectedProject
          ? `You are viewing ${selectedProject.name}`
          : 'Choose a project to see project-specific summaries'
      }
      includeTopInset={false}
      refreshControl={
        <RefreshControl
          refreshing={dashboardQuery.isRefetching}
          onRefresh={() => void dashboardQuery.refetch()}
        />
      }
    >
      <DashboardSection
        title="Project summary"
        canAccess
        hasData={!!selectedProject}
        emptyMessage="Select a project from the menu when you have more than one."
      >
        <DashboardCard
          title="Current project"
          value={selectedProject?.name ?? 'Not selected'}
          hint={
            selectedProject
              ? 'Your work is linked to this project'
              : 'Project details will appear here'
          }
        />
      </DashboardSection>

      <DashboardSection
        title="Leads"
        canAccess={canViewCrm}
        hasData={hasSectionData(data?.crm)}
        noAccessMessage="Lead summaries are not available for your account."
        emptyMessage="Lead numbers will appear when a project is selected."
      >
        <View style={styles.grid}>
          <View style={styles.gridItem}>
            <DashboardCard title="Total leads" value={data?.crm?.total_leads ?? 0} />
          </View>
          <View style={styles.gridItem}>
            <DashboardCard
              title="Follow-ups today"
              value={data?.crm?.today_followups ?? 0}
              hint="Leads to contact today"
            />
          </View>
        </View>
      </DashboardSection>

      <DashboardSection
        title="Attendance"
        canAccess={canViewAttendance}
        hasData={hasSectionData(data?.attendance)}
        emptyMessage="Attendance updates will show here during the day."
      >
        <DashboardCard title="Today" value="Available" hint="Open Attendance for details" />
      </DashboardSection>

      <DashboardSection
        title="Stock"
        canAccess={canViewStock}
        hasData={hasSectionData(data?.stock)}
        noAccessMessage="Stock summaries are not available for your account."
        emptyMessage="Stock activity will appear here when available."
      >
        <DashboardCard title="Inventory" value="Available" hint="Open Stock for details" />
      </DashboardSection>

      <DashboardSection
        title="Approvals"
        canAccess={canViewApprovals}
        hasData={hasSectionData(data?.approvals)}
        noAccessMessage="Approvals are not available for your account."
        emptyMessage="Pending approvals will appear here when available."
      >
        <DashboardCard title="Pending" value="—" hint="Open Approvals to review items" />
      </DashboardSection>

      {dashboardQuery.isError ? (
        <Text style={styles.retryNote}>
          Some details could not be refreshed. Pull down to try again.
        </Text>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  gridItem: {
    flexGrow: 1,
    flexBasis: '46%',
  },
  retryNote: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
