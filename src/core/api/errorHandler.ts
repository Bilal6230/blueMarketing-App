import { AxiosError } from 'axios';

import { ApiErrorResponse } from './apiResponse';

export type ApiErrorCode =
  | 'validation_error'
  | 'unauthenticated'
  | 'forbidden'
  | 'not_found'
  | 'server_error'
  | 'conflict'
  | 'network_error'
  | 'rate_limited';

const FRIENDLY_MESSAGES: Record<ApiErrorCode, string> = {
  validation_error: 'Please check the highlighted fields and try again.',
  unauthenticated: 'Your session has expired. Please sign in again.',
  forbidden: 'You do not have permission to do this.',
  not_found: 'The requested item could not be found.',
  server_error: 'Something went wrong. Please try again later.',
  conflict: 'This action could not be completed because of a conflict.',
  network_error: 'We could not reach the server. Please check your connection and try again.',
  rate_limited: 'Too many attempts. Please try again later.',
};

export class ApiRequestError extends Error {
  readonly code: ApiErrorCode;
  readonly backendKey?: string;
  readonly fieldErrors?: Record<string, string[]>;
  readonly statusCode?: number;

  constructor(
    code: ApiErrorCode,
    message: string,
    fieldErrors?: Record<string, string[]>,
    statusCode?: number,
    backendKey?: string,
  ) {
    super(message);
    this.name = 'ApiRequestError';
    this.code = code;
    this.backendKey = backendKey;
    this.fieldErrors = fieldErrors;
    this.statusCode = statusCode;
  }
}

interface RawApiErrorPayload {
  status?: false;
  error?: string;
  error_key?: string;
  message?: string;
  errors?: Record<string, string[]>;
}

function mapBackendKeyToCode(errorKey: string | undefined, statusCode?: number): ApiErrorCode {
  const key = (errorKey ?? '').toLowerCase();

  if (key === 'invalid_credentials' || key === 'unauthenticated') {
    return 'unauthenticated';
  }
  if (key === 'forbidden') {
    return 'forbidden';
  }
  if (key === 'too_many_attempts' || key === 'rate_limited') {
    return 'rate_limited';
  }
  if (key === 'not_found') {
    return 'not_found';
  }
  if (key === 'conflict') {
    return 'conflict';
  }
  if (key === 'validation_error' || key === 'validation') {
    return 'validation_error';
  }

  if (statusCode === 401) {
    return 'unauthenticated';
  }
  if (statusCode === 403) {
    return 'forbidden';
  }
  if (statusCode === 404) {
    return 'not_found';
  }
  if (statusCode === 409) {
    return 'conflict';
  }
  if (statusCode === 422) {
    return 'validation_error';
  }
  if (statusCode === 429) {
    return 'rate_limited';
  }
  if (statusCode && statusCode >= 500) {
    return 'server_error';
  }

  return 'server_error';
}

export function normalizeApiError(
  payload: RawApiErrorPayload,
  statusCode?: number,
): ApiErrorResponse {
  const backendKey = payload.error ?? payload.error_key;
  const code = mapBackendKeyToCode(backendKey, statusCode);

  return {
    status: false,
    error: code,
    message: FRIENDLY_MESSAGES[code],
    errors: payload.errors,
  };
}

export function normalizeAxiosError(error: AxiosError): ApiRequestError {
  if (!error.response) {
    return new ApiRequestError(
      'network_error',
      FRIENDLY_MESSAGES.network_error,
      undefined,
      undefined,
    );
  }

  const payload = error.response.data as RawApiErrorPayload | undefined;

  if (payload?.status === false || payload?.message || payload?.error || payload?.error_key) {
    const normalized = normalizeApiError(payload ?? {}, error.response.status);
    const backendKey = payload?.error ?? payload?.error_key;
    return new ApiRequestError(
      normalized.error as ApiErrorCode,
      normalized.message,
      normalized.errors,
      error.response.status,
      backendKey,
    );
  }

  const code = mapBackendKeyToCode(undefined, error.response.status);

  return new ApiRequestError(
    code,
    FRIENDLY_MESSAGES[code],
    undefined,
    error.response.status,
  );
}

export function getFriendlyErrorMessage(error: unknown): string {
  if (error instanceof ApiRequestError) {
    return error.message;
  }

  return FRIENDLY_MESSAGES.server_error;
}

export function getFieldErrors(error: unknown): Record<string, string[]> | undefined {
  if (error instanceof ApiRequestError) {
    return error.fieldErrors;
  }

  return undefined;
}

export function throwApiError(
  payload: RawApiErrorPayload,
  statusCode?: number,
): never {
  const normalized = normalizeApiError(payload, statusCode);
  const backendKey = payload.error ?? payload.error_key;
  throw new ApiRequestError(
    normalized.error as ApiErrorCode,
    normalized.message,
    normalized.errors,
    statusCode,
    backendKey,
  );
}

export function getLoginErrorMessage(error: unknown): string {
  if (!(error instanceof ApiRequestError)) {
    return FRIENDLY_MESSAGES.server_error;
  }

  if (error.code === 'network_error') {
    return 'No internet connection. Please check your connection and try again.';
  }

  if (error.code === 'rate_limited' || error.statusCode === 429) {
    return 'Too many attempts. Please try again later.';
  }

  if (error.backendKey === 'invalid_credentials') {
    return 'The email or password you entered is incorrect.';
  }

  if (error.backendKey === 'forbidden' || error.code === 'forbidden') {
    return 'Your account is inactive. Please contact your administrator.';
  }

  if (error.code === 'validation_error') {
    return 'Please check the highlighted fields and try again.';
  }

  return error.message;
}

export function mapFieldErrorsToForm<T extends Record<string, string | undefined>>(
  fieldErrors: Record<string, string[]> | undefined,
  fields: (keyof T)[],
): Partial<T> {
  if (!fieldErrors) {
    return {};
  }

  const mapped: Partial<T> = {};

  for (const field of fields) {
    const message = fieldErrors[String(field)]?.[0];
    if (message) {
      mapped[field] = message as T[keyof T];
    }
  }

  return mapped;
}
