import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios';

import { API_BASE_URL } from '../../config/env';
import { ApiResponse, isApiSuccess } from './apiResponse';
import { ApiRequestError, normalizeAxiosError, throwApiError } from './errorHandler';
import { deleteToken, getToken } from '../storage/secureTokenStorage';

export interface HttpRequestOptions {
  auth?: boolean;
  projectId?: number | null;
  includeProjectId?: boolean;
  params?: Record<string, string | number | boolean | undefined>;
}

type ProjectIdResolver = () => number | null | undefined;
type LogoutHandler = () => Promise<void>;

let resolveProjectId: ProjectIdResolver = () => undefined;
let logoutLocally: LogoutHandler | null = null;

export function setProjectIdResolver(resolver: ProjectIdResolver): void {
  resolveProjectId = resolver;
}

export function setLogoutHandler(handler: LogoutHandler): void {
  logoutLocally = handler;
}

function buildProjectParams(options?: HttpRequestOptions): Record<string, number> | undefined {
  if (options?.includeProjectId === false) {
    return undefined;
  }

  const projectId =
    options?.projectId !== undefined ? options.projectId : resolveProjectId();

  if (projectId === null || projectId === undefined) {
    return undefined;
  }

  return { project_id: projectId };
}

const client: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

client.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const skipAuth = config.headers['X-Skip-Auth'] === 'true';

  if (!skipAuth) {
    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } else {
    delete config.headers['X-Skip-Auth'];
  }

  return config;
});

client.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      const hadToken = await getToken();
      await deleteToken();
      if (hadToken && logoutLocally) {
        await logoutLocally();
      }
    }

    return Promise.reject(normalizeAxiosError(error));
  },
);

async function request<T>(
  method: 'get' | 'post' | 'put' | 'delete',
  url: string,
  data?: unknown,
  options?: HttpRequestOptions,
): Promise<T> {
  const requireAuth = options?.auth !== false;

  try {
    const projectParams = buildProjectParams(options);
    const response = await client.request<ApiResponse<T>>({
      method,
      url,
      data,
      params: {
        ...projectParams,
        ...options?.params,
      },
      headers: requireAuth ? undefined : { 'X-Skip-Auth': 'true' },
    });

    const payload = response.data;

    if (!isApiSuccess(payload)) {
      throwApiError(payload, response.status);
    }

    return payload.data;
  } catch (error) {
    if (error instanceof ApiRequestError) {
      throw error;
    }

    if (axios.isAxiosError(error)) {
      throw normalizeAxiosError(error);
    }

    throw new ApiRequestError(
      'network_error',
      'We could not reach the server. Please check your connection and try again.',
    );
  }
}

export const httpClient = {
  get<T>(url: string, options?: HttpRequestOptions): Promise<T> {
    return request<T>('get', url, undefined, options);
  },

  post<T>(url: string, data?: unknown, options?: HttpRequestOptions): Promise<T> {
    return request<T>('post', url, data, options);
  },

  put<T>(url: string, data?: unknown, options?: HttpRequestOptions): Promise<T> {
    return request<T>('put', url, data, options);
  },

  delete<T>(url: string, options?: HttpRequestOptions): Promise<T> {
    return request<T>('delete', url, undefined, options);
  },
};
