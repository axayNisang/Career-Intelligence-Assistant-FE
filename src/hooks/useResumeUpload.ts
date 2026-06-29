import { useState } from 'react';
import { uploadResume } from '../api/upload.api';
import type { ApiError, UploadedFile } from '../types';

export const useResumeUpload = () => {
  const [resume, setResume] = useState<UploadedFile | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async (file: File) => {
    setIsUploading(true);
    setError(null);

    try {
      const response = await uploadResume(file);
      const uploadedResume: UploadedFile = {
        id: response.id,
        fileName: response.fileName,
        status: response.status,
        indexed: response.indexed,
      };

      setResume(uploadedResume);
      return uploadedResume;
    } catch (error) {
      const apiError = error as ApiError;
      setError(apiError.message);
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  return {
    resume,
    isUploading,
    error,
    upload,
  };
};
