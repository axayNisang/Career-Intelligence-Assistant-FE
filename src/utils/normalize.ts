import type { ChatResponse, Citation, MatchedJob, UploadResponse, UploadStatus } from '../types';
import { isRecord, toBooleanValue, toNumberValue, toOptionalString, toStringArray, toStringValue } from './typeGuards';

const uploadStatusValues: UploadStatus[] = ['idle', 'uploading', 'uploaded', 'indexed', 'error'];

const normalizeUploadStatus = (value: unknown, indexed: boolean): UploadStatus => {
  if (typeof value === 'string' && uploadStatusValues.includes(value as UploadStatus)) {
    return value as UploadStatus;
  }

  return indexed ? 'indexed' : 'uploaded';
};

export const normalizeUploadResponse = (payload: unknown, fallbackFileName: string): UploadResponse => {
  const record = isRecord(payload) ? payload : {};
  const id =
    toStringValue(record.id) ||
    toStringValue(record.jobId) ||
    toStringValue(record.job_id) ||
    toStringValue(record.resumeId);
  const fileName =
    toStringValue(record.fileName) ||
    toStringValue(record.filename) ||
    toStringValue(record.file_name) ||
    fallbackFileName;
  const indexed = toBooleanValue(record.indexed, true);

  return {
    id: id || fileName,
    fileName,
    indexed,
    status: normalizeUploadStatus(record.status, indexed),
    message: toOptionalString(record.message),
  };
};

const normalizeMatchedJob = (value: unknown): MatchedJob | null => {
  if (!isRecord(value)) {
    return null;
  }

  const jobId = toStringValue(value.jobId) || toStringValue(value.job_id) || toStringValue(value.id);
  if (!jobId) {
    return null;
  }

  return {
    jobId,
    fileName: toStringValue(value.fileName) || toStringValue(value.file_name) || toStringValue(value.filename) || jobId,
    matchScore: toNumberValue(value.matchScore, toNumberValue(value.score)),
    summary: toOptionalString(value.summary),
  };
};

const normalizeCitation = (value: unknown): Citation | null => {
  if (!isRecord(value)) {
    return null;
  }

  const rawSource = toStringValue(value.source, 'System');
  const source = rawSource === 'Resume' || rawSource === 'Job' ? rawSource : 'System';
  const title = toStringValue(value.title) || toStringValue(value.section) || source;

  return {
    source,
    title,
    sections: toStringArray(value.sections).length > 0 ? toStringArray(value.sections) : [title],
    jobId: toOptionalString(value.jobId),
  };
};

export const normalizeChatResponse = (payload: unknown): ChatResponse => {
  const record = isRecord(payload) ? payload : {};
  const matchedJobs = Array.isArray(record.matchedJobs)
    ? record.matchedJobs.map(normalizeMatchedJob).filter((job): job is MatchedJob => job !== null)
    : [];
  const citations = Array.isArray(record.citations)
    ? record.citations.map(normalizeCitation).filter((citation): citation is Citation => citation !== null)
    : [];

  return {
    answer: toStringValue(record.answer) || toStringValue(record.response) || 'No answer was returned.',
    matchedJobs,
    citations,
    confidence: toNumberValue(record.confidence),
    followUpQuestions: toStringArray(record.followUpQuestions),
  };
};
