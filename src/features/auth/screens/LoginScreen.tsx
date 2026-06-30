import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { StyleSheet, Text, View } from 'react-native';

import {
  getFieldErrors,
  getLoginErrorMessage,
  mapFieldErrorsToForm,
} from '../../../core/api/errorHandler';
import { useAuthStore } from '../../../store/authStore';
import { AppButton } from '../../../shared/components/AppButton';
import { AppCard } from '../../../shared/components/AppCard';
import { AppInput } from '../../../shared/components/AppInput';
import { Screen } from '../../../shared/components/Screen';
import { colors } from '../../../shared/theme/colors';
import { spacing } from '../../../shared/theme/spacing';
import { typography } from '../../../shared/theme/typography';
import { LoginFormValues, loginSchema } from '../schemas/login.schema';

export function LoginScreen() {
  const login = useAuthStore((state) => state.login);

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      project_id: '',
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      await login({
        email: values.email.trim(),
        password: values.password,
        project_id: values.project_id ? Number(values.project_id) : undefined,
      });
    } catch (error) {
      const fieldErrors = getFieldErrors(error);
      const mapped = mapFieldErrorsToForm<LoginFormValues>(
        fieldErrors,
        ['email', 'password', 'project_id'],
      );

      if (mapped.email) {
        setError('email', { message: mapped.email });
      }
      if (mapped.password) {
        setError('password', { message: mapped.password });
      }
      if (mapped.project_id) {
        setError('project_id', { message: mapped.project_id });
      }

      if (!mapped.email && !mapped.password && !mapped.project_id) {
        setError('root', { message: getLoginErrorMessage(error) });
      }
    }
  };

  return (
    <Screen
      title="Blue Marketing"
      subtitle="Sign in to continue to your workspace"
      contentStyle={styles.content}
    >
      <AppCard>
        <View style={styles.form}>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput
                label="Email address"
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                placeholder="you@company.com"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.email?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput
                label="Password"
                secureTextEntry
                autoComplete="password"
                placeholder="Enter your password"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.password?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="project_id"
            render={({ field: { onChange, onBlur, value } }) => (
              <AppInput
                label="Project ID (optional)"
                keyboardType="number-pad"
                placeholder="Only if your admin gave you one"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.project_id?.message}
                helperText="Leave blank unless you were asked to enter a project number."
              />
            )}
          />

          {errors.root?.message ? (
            <Text style={styles.formError}>{errors.root.message}</Text>
          ) : null}

          <AppButton
            label="Sign in"
            loading={isSubmitting}
            onPress={handleSubmit(onSubmit)}
          />
        </View>
      </AppCard>

      <Text style={styles.footer}>
        Need help signing in? Contact your administrator.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    justifyContent: 'center',
    flex: 1,
  },
  form: {
    gap: spacing.lg,
  },
  formError: {
    ...typography.caption,
    color: colors.error,
    textAlign: 'center',
  },
  footer: {
    ...typography.caption,
    textAlign: 'center',
  },
});
