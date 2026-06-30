import { StyleSheet, Text } from 'react-native';

import { AppCard } from './AppCard';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { Screen } from './Screen';

interface ModulePlaceholderScreenProps {
  title: string;
  message: string;
}

export function ModulePlaceholderScreen({ title, message }: ModulePlaceholderScreenProps) {
  return (
    <Screen title={title} includeTopInset={false}>
      <AppCard style={styles.card}>
        <Text style={styles.message}>{message}</Text>
      </AppCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  message: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
  },
});
