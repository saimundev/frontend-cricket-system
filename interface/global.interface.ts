interface BaseResponse {
  status: number
  success: boolean
  message?: string
}

interface PaginationOptions {
  currentPage: number
  perPage: number
  total: number
  totalPages: number
}

export interface WithPaginationResponse<T> extends BaseResponse {
  data: T[]
  totalPage?: number,
  totalCount?: number
}

export interface SuccessResponse<T> extends BaseResponse {
  data: T
}

