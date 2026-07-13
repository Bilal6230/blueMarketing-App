import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AppLoader } from '../../shared/components/AppLoader';
import { needsProjectSelection, useAuthStore } from '../../store/authStore';
import { AuthNavigator } from './AuthNavigator';
import { MainDrawerNavigator } from './MainDrawerNavigator';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const isBootstrapping = useAuthStore((state) => state.isBootstrapping);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const projects = useAuthStore((state) => state.projects);
  const selectedProjectId = useAuthStore((state) => state.selectedProjectId);
  const showProjectSelect = needsProjectSelection(isAuthenticated, projects, selectedProjectId);

  if (isBootstrapping) {
    return <AppLoader message="Starting Blue Marketing..." />;
  }

  return (
    <NavigationContainer
      key={!isAuthenticated ? 'guest' : showProjectSelect ? 'project-select' : 'app'}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated || showProjectSelect ? (
          <Stack.Screen name="Auth">
            {() => (
              <AuthNavigator initialRoute={showProjectSelect ? 'ProjectSelect' : 'Login'} />
            )}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Main" component={MainDrawerNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
