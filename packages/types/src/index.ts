export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface HelloResponse {
  message: string;
  timestamp: string;
}
