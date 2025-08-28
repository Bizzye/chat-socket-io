export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  timestamp: string;
}

export interface TestData {
  name: string;
  message: string;
}

export interface ErrorResponse {
  error: string;
  message?: string;
  timestamp: string;
  path?: string;
  method?: string;
}
