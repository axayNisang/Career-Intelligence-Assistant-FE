import { useState } from 'react';
import { deleteJob, uploadJobs } from '../api/upload.api';
import type { ApiError, UploadedFile } from '../types';

export const useJobUpload = () => {
  const [jobs, setJobs] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [deletingJobId, setDeletingJobId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const upload = async (files: File[]): Promise<UploadedFile[]> => {
    if (files.length === 0) {
      return [];
    }

    setIsUploading(true);
    setError(null);

    try {
      const responses = await uploadJobs(files);
      const uploadedJobs = responses.map<UploadedFile>((response) => ({
        id: response.id,
        fileName: response.fileName,
        status: response.status,
        indexed: response.indexed,
      }));

      setJobs((currentJobs) => [...currentJobs, ...uploadedJobs]);
      return uploadedJobs;
    } catch (error) {
      const apiError = error as ApiError;
      setError(apiError.message);
      return [];
    } finally {
      setIsUploading(false);
    }
  };

  const remove = async (jobId: string) => {
    setDeletingJobId(jobId);
    setError(null);

    try {
      await deleteJob(jobId);
      setJobs((currentJobs) => currentJobs.filter((job) => job.id !== jobId));
      return true;
    } catch (error) {
      const apiError = error as ApiError;
      setError(apiError.message);
      return false;
    } finally {
      setDeletingJobId(null);
    }
  };

  return {
    jobs,
    isUploading,
    deletingJobId,
    error,
    upload,
    remove,
  };
};
