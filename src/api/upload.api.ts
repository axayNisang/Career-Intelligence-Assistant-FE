import { apiClient } from './axios';
import type { UploadResponse } from '../types';
import { normalizeUploadResponse } from '../utils/normalize';

export const uploadResume = async (file: File): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append('file', file);

  const { data } = await apiClient.post<unknown>('/resume/upload', formData);

  return normalizeUploadResponse(data, file.name);
};

const extractUploadItems = (data: unknown): unknown[] | null => {
  if (Array.isArray(data)) {
    return data;
  }

  if (typeof data === 'object' && data !== null) {
    const record = data as Record<string, unknown>;
    const collectionKeys = ['jobs', 'uploaded_jobs', 'results', 'files', 'items'] as const;

    for (const key of collectionKeys) {
      if (Array.isArray(record[key])) {
        return record[key];
      }
    }
  }

  return null;
};

export const uploadJobs = async (files: File[]): Promise<UploadResponse[]> => {
  const formData = new FormData();
  files.forEach((file) => formData.append('files', file));

  const { data } = await apiClient.post<unknown>('/api/v2/jobs/upload', formData);

  const items = extractUploadItems(data);
  if (items) {
    return items.map((item, index) => normalizeUploadResponse(item, files[index]?.name ?? `Job ${index + 1}`));
  }

  return files.map((file) => normalizeUploadResponse(data, file.name));
};

export const deleteJob = async (jobId: string): Promise<void> => {
  await apiClient.delete(`/api/v2/jobs/${jobId}`);
};
