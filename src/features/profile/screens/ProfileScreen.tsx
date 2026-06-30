import { StyleSheet, Text } from 'react-native';

import { AppCard } from '../../../shared/components/AppCard';
import { Screen } from '../../../shared/components/Screen';
import { useAuthStore } from '../../../store/authStore';
import { colors } from '../../../shared/theme/colors';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';

export function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const roles = useAuthStore((state) => state.roles);

  return (
    <Screen title="Profile" includeTopInset={false}>
      <AppCard style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{user?.name ?? 'Not available'}</Text>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email ?? 'Not available'}</Text>
        <Text style={styles.label}>Role</Text>
        <Text style={styles.value}>
          {roles.length > 0 ? roles.join(', ') : 'Staff'}
        </Text>
      </AppCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  value: {
    ...typography.bodyMedium,
  },
});
