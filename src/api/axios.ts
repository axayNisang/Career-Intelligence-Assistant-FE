import axios, { AxiosError } from 'axios';
import type { ApiError } from '../types';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? '';

export const apiClient = axios.create({
  baseURL,
  timeout: 30000,
  headers: {
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use((config) => config);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; detail?: string }>) => {
    const status = error.response?.status;
    const serverMessage = error.response?.data?.message ?? error.response?.data?.detail;

    const apiError: ApiError = {
      status,
      message: serverMessage ?? getFriendlyErrorMessage(status, error.message),
    };

    return Promise.reject(apiError);
  },
);

const getFriendlyErrorMessage = (status: number | undefined, fallback: string): string => {
  if (!status) {
    return 'Unable to reach the server. Check your connection or API URL.';
  }

  if (status === 400) {
    return 'The request could not be processed. Please check the file or question and try again.';
  }

  if (status === 404) {
    return 'The requested resource was not found.';
  }

  if (status >= 500) {
    return 'The AI service is temporarily unavailable. Please try again shortly.';
  }

  return fallback || 'Something went wrong. Please try again.';
};
