import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getFriendlyErrorMessage } from '../../../core/api/errorHandler';
import { useAuthStore } from '../../../store/authStore';
import { AppButton } from '../../../shared/components/AppButton';
import { AppCard } from '../../../shared/components/AppCard';
import { Screen } from '../../../shared/components/Screen';
import { colors } from '../../../shared/theme/colors';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { AuthProject } from '../types/auth.types';

export function ProjectSelectScreen() {
  const selectProject = useAuthStore((state) => state.selectProject);
  const projects = useAuthStore((state) => state.projects);

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>();

  const handleContinue = async () => {
    if (!selectedId) {
      setError('Please choose a project to continue.');
      return;
    }

    setIsLoading(true);
    setError(undefined);

    try {
      await selectProject(selectedId);
    } catch (err) {
      setError(getFriendlyErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen
      title="Choose your project"
      subtitle="Select the project you want to work on today"
    >
      <View style={styles.list}>
        {projects.map((project: AuthProject) => {
          const isSelected = project.id === selectedId;
          return (
            <Pressable key={project.id} onPress={() => setSelectedId(project.id)}>
              <AppCard style={[styles.projectCard, isSelected && styles.projectCardSelected]}>
                <Text style={styles.projectName}>{project.name}</Text>
                <Text style={styles.projectHint}>
                  {isSelected ? 'Selected' : 'Tap to select'}
                </Text>
              </AppCard>
            </Pressable>
          );
        })}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <AppButton
        label="Continue"
        loading={isLoading}
        onPress={() => void handleContinue()}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  projectCard: {
    gap: spacing.xs,
  },
  projectCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.surface,
  },
  projectName: {
    ...typography.bodyMedium,
  },
  projectHint: {
    ...typography.caption,
  },
  error: {
    ...typography.caption,
    color: colors.error,
    textAlign: 'center',
  },
});
