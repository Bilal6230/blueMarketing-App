export interface ApiSuccessResponse<
  T,
  M extends Record<string, unknown> = Record<string, unknown>,
> {
  status: true;
  message: string;
  data: T;
  meta?: M;
}

export interface ApiErrorResponse {
  status: false;
  error: string;
  error_key?: string;
  message: string;
  errors?: Record<string, string[]>;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export function isApiSuccess<T>(
  response: ApiResponse<T>,
): response is ApiSuccessResponse<T> {
  return response.status === true;
}

export function isApiError<T>(
  response: ApiResponse<T>,
): response is ApiErrorResponse {
  return response.status === false;
}
