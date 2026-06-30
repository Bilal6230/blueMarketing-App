import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { LoginScreen } from '../../features/auth/screens/LoginScreen';
import { ProjectSelectScreen } from '../../features/auth/screens/ProjectSelectScreen';

export type AuthStackParamList = {
  Login: undefined;
  ProjectSelect: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

interface AuthNavigatorProps {
  initialRoute: keyof AuthStackParamList;
}

export function AuthNavigator({ initialRoute }: AuthNavigatorProps) {
  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ProjectSelect" component={ProjectSelectScreen} />
    </Stack.Navigator>
  );
}
