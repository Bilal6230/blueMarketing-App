export interface LoginRequest {
  email: string;
  password: string;
  project_id?: number;
}

export interface AuthUser {
  id: number;
  name?: string;
  email?: string;
}

export interface AuthProject {
  id: number;
  name: string;
}

export interface LoginResponseData {
  token: string;
  user: AuthUser;
  roles: string[];
  permissions: string[];
  projects: AuthProject[];
  selected_project_id: number | null;
}

export interface MeResponseData {
  user: AuthUser;
  roles: string[];
  permissions: string[];
  projects: AuthProject[];
  selected_project_id: number | null;
}

export type Project = AuthProject;
