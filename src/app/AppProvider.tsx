import { ReactNode, useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { queryClient } from './queryClient';
import { setLogoutHandler, setProjectIdResolver } from '../core/api/httpClient';
import { useAuthStore } from '../store/authStore';
import { useProjectStore } from '../store/projectStore';

interface AppProviderProps {
  children: ReactNode;
}

function AppBootstrap() {
  const bootstrapAuth = useAuthStore((state) => state.bootstrapAuth);
  const logoutLocally = useAuthStore((state) => state.logoutLocally);

  useEffect(() => {
    setProjectIdResolver(() => useProjectStore.getState().selectedProjectId ?? undefined);
    setLogoutHandler(() => logoutLocally());
    void bootstrapAuth();
  }, [bootstrapAuth, logoutLocally]);

  return null;
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar style="dark" />
          <AppBootstrap />
          {children}
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
