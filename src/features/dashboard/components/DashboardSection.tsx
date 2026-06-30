import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppCard } from '../../../shared/components/AppCard';
import { colors } from '../../../shared/theme/colors';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

interface DashboardSectionProps {
  title: string;
  canAccess: boolean;
  hasData: boolean;
  noAccessMessage?: string;
  emptyMessage?: string;
  children: ReactNode;
}

export function DashboardSection({
  title,
  canAccess,
  hasData,
  noAccessMessage = 'This section is not available for your account.',
  emptyMessage = 'Nothing to show here yet.',
  children,
}: DashboardSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      {!canAccess ? (
        <AppCard style={styles.stateCard}>
          <Text style={styles.stateText}>{noAccessMessage}</Text>
        </AppCard>
      ) : !hasData ? (
        <AppCard style={styles.stateCard}>
          <Text style={styles.stateText}>{emptyMessage}</Text>
        </AppCard>
      ) : (
        children
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.md,
  },
  title: {
    ...typography.h3,
  },
  stateCard: {
    backgroundColor: colors.surface,
  },
  stateText: {
    ...typography.caption,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
