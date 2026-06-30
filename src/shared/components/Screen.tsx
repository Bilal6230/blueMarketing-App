import { ReactNode } from 'react';
import {
  RefreshControl,
  RefreshControlProps,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';

interface ScreenProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  scrollable?: boolean;
  contentStyle?: ViewStyle;
  includeTopInset?: boolean;
  refreshControl?: React.ReactElement<RefreshControlProps>;
}

export function Screen({
  title,
  subtitle,
  children,
  scrollable = true,
  contentStyle,
  includeTopInset = true,
  refreshControl,
}: ScreenProps) {
  const insets = useSafeAreaInsets();
  const topPadding = includeTopInset ? insets.top : 0;

  const content = (
    <View style={[styles.content, contentStyle]}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {children}
    </View>
  );

  return (
    <View style={[styles.container, { paddingTop: topPadding }]}>
      {scrollable ? (
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: insets.bottom + spacing.xxl },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={refreshControl}
        >
          {content}
        </ScrollView>
      ) : (
        <View style={[styles.scrollContent, { paddingBottom: insets.bottom + spacing.xxl }]}>
          {content}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.xl,
    gap: spacing.lg,
  },
  title: {
    ...typography.h1,
  },
  subtitle: {
    ...typography.caption,
    marginTop: -spacing.sm,
  },
});
