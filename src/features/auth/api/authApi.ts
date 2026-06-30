import { httpClient } from '../../../core/api/httpClient';
import {
  LoginRequest,
  LoginResponseData,
  MeResponseData,
} from '../types/auth.types';

interface RawAuthUser {
  id: number;
  name?: string;
  email?: string;
  avatar?: string | null;
}

interface RawAuthPayload {
  user: RawAuthUser;
  roles?: string[];
  role_names?: string[];
  permissions: string[];
  projects: Array<{ id: number; name: string }>;
  selected_project_id: number | null;
}

interface RawLoginResponse extends RawAuthPayload {
  token: string;
}

function normalizeAuthPayload(raw: RawAuthPayload): Omit<LoginResponseData, 'token'> {
  return {
    user: {
      id: raw.user.id,
      name: raw.user.name,
      email: raw.user.email,
    },
    roles: raw.roles ?? raw.role_names ?? [],
    permissions: raw.permissions,
    projects: raw.projects,
    selected_project_id: raw.selected_project_id,
  };
}

export const authApi = {
  login(payload: LoginRequest): Promise<LoginResponseData> {
    return httpClient
      .post<RawLoginResponse>('auth/login', payload, {
        auth: false,
        includeProjectId: false,
      })
      .then((raw) => ({
        token: raw.token,
        ...normalizeAuthPayload(raw),
      }));
  },

  me(): Promise<MeResponseData> {
    return httpClient
      .get<RawAuthPayload>('auth/me', { includeProjectId: true })
      .then(normalizeAuthPayload);
  },

  meWithProject(projectId: number): Promise<MeResponseData> {
    return httpClient
      .get<RawAuthPayload>('auth/me', {
        projectId,
        includeProjectId: true,
      })
      .then(normalizeAuthPayload);
  },

  logout(): Promise<unknown> {
    return httpClient.post('auth/logout', {}, { includeProjectId: false });
  },
};
