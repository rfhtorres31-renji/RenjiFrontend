export interface ApiResponse<T> {
  message: string;
  success: boolean;
  details: T;
}