import { StyleSheet, View } from 'react-native';

import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

interface AppSkeletonProps {
  rows?: number;
}

export function AppSkeleton({ rows = 3 }: AppSkeletonProps) {
  return (
    <View style={styles.container}>
      {Array.from({ length: rows }).map((_, index) => (
        <View key={index} style={styles.row} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  row: {
    height: 96,
    borderRadius: 18,
    backgroundColor: colors.borderLight,
  },
});
