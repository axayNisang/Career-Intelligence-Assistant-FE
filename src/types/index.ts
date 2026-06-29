export type UploadStatus = 'idle' | 'uploading' | 'uploaded' | 'indexed' | 'error';

export interface UploadedFile {
  id: string;
  fileName: string;
  status: UploadStatus;
  indexed: boolean;
}

export interface UploadResponse {
  id: string;
  fileName: string;
  status: UploadStatus;
  indexed: boolean;
  message?: string;
}

export interface ChatRequest {
  session_id: string;
  question: string;
}

export interface MatchedJob {
  jobId: string;
  fileName: string;
  matchScore: number;
  summary?: string;
}

export interface Citation {
  source: 'Resume' | 'Job' | 'System';
  title: string;
  sections: string[];
  jobId?: string;
}

export interface ChatResponse {
  answer: string;
  matchedJobs: MatchedJob[];
  citations: Citation[];
  confidence: number;
  followUpQuestions: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  response?: ChatResponse;
}

export interface ApiError {
  message: string;
  status?: number;
}
