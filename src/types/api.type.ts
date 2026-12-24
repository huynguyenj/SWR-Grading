/**
 * Response chuẩn của backend.
 * - T: kiểu `data`
 * - E: kiểu từng phần tử trong `errors` (chi tiết lỗi theo từng item, có thể null)
 */
export interface ApiResponseType<T, E = unknown> {
      data: T
      message: string
      status: string
      code: number
      errorCode?: string | null
      errors?: E[] | null
      traceId?: string | null
      timestamp?: string
}

/** Body lỗi backend (useApiCall trả về ở `res.error`): `data` có thể null, `errors` có thể null */
export type ApiErrorResponseType<T = null, E = unknown> = ApiResponseType<T | null, E>

