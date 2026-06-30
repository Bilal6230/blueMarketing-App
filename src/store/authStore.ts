import { create } from 'zustand';

import { deleteToken, getToken, saveToken } from '../core/storage/secureTokenStorage';
import { authApi } from '../features/auth/api/authApi';
import {
  AuthProject,
  AuthUser,
  LoginRequest,
  LoginResponseData,
  MeResponseData,
} from '../features/auth/types/auth.types';
import { useProjectStore } from './projectStore';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  roles: string[];
  permissions: string[];
  projects: AuthProject[];
  selectedProjectId: number | null;
  isBootstrapping: boolean;
  isAuthenticated: boolean;
  bootstrapAuth: () => Promise<void>;
  login: (payload: LoginRequest) => Promise<void>;
  selectProject: (projectId: number) => Promise<void>;
  logout: () => Promise<void>;
  logoutLocally: () => Promise<void>;
}

function syncProjectStore(projects: AuthProject[], selectedProjectId: number | null): void {
  useProjectStore.getState().setProjects(projects);
  useProjectStore.getState().setSelectedProjectId(selectedProjectId);
}

function applyAuthData(
  set: (state: Partial<AuthState>) => void,
  token: string | null,
  data: LoginResponseData | MeResponseData,
): void {
  syncProjectStore(data.projects, data.selected_project_id);

  set({
    token,
    user: data.user,
    roles: data.roles,
    permissions: data.permissions,
    projects: data.projects,
    selectedProjectId: data.selected_project_id,
    isAuthenticated: true,
  });
}

function clearAuthState(set: (state: Partial<AuthState>) => void): void {
  useProjectStore.getState().reset();
  set({
    token: null,
    user: null,
    roles: [],
    permissions: [],
    projects: [],
    selectedProjectId: null,
    isAuthenticated: false,
  });
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  user: null,
  roles: [],
  permissions: [],
  projects: [],
  selectedProjectId: null,
  isBootstrapping: true,
  isAuthenticated: false,

  async logoutLocally() {
    await deleteToken();
    clearAuthState(set);
  },

  async bootstrapAuth() {
    set({ isBootstrapping: true });

    try {
      const token = await getToken();

      if (!token) {
        clearAuthState(set);
        return;
      }

      const me = await authApi.me();
      applyAuthData(set, token, me);
    } catch {
      await deleteToken();
      clearAuthState(set);
    } finally {
      set({ isBootstrapping: false });
    }
  },

  async login(payload) {
    const data = await authApi.login(payload);
    await saveToken(data.token);
    applyAuthData(set, data.token, data);
  },

  async selectProject(projectId) {
    const token = get().token ?? (await getToken());
    const me = await authApi.meWithProject(projectId);
    applyAuthData(set, token, me);
  },

  async logout() {
    const token = await getToken();

    if (token) {
      try {
        await authApi.logout();
      } catch {
        // Always clear local session even when the API call fails.
      }
    }

    await get().logoutLocally();
  },
}));

export function needsProjectSelection(
  isAuthenticated: boolean,
  projects: AuthProject[],
  selectedProjectId: number | null,
): boolean {
  return isAuthenticated && projects.length > 1 && selectedProjectId === null;
}
