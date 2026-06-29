import { useRef, type ChangeEvent } from 'react';
import type { UploadedFile } from '../../types';
import { EmptyState } from '../EmptyState/EmptyState';
import { Loader } from '../Loader/Loader';

interface ResumeUploadProps {
  resume: UploadedFile | null;
  isUploading: boolean;
  error: string | null;
  onUpload: (file: File) => void;
}

const supportedTypes = '.pdf,.docx,.txt';

export const ResumeUpload = ({ resume, isUploading, error, onUpload }: ResumeUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUpload(file);
      event.target.value = '';
    }
  };

  return (
    <section className="panel upload-card">
      <div className="section-heading">
        <div>
          <h2>Resume Upload</h2>
          <p>PDF, DOCX, or TXT</p>
        </div>
        <button className="button button--secondary" type="button" onClick={() => inputRef.current?.click()} disabled={isUploading}>
          {resume ? 'Replace Resume' : 'Browse File'}
        </button>
      </div>

      <input ref={inputRef} className="visually-hidden" type="file" accept={supportedTypes} onChange={handleChange} />

      {isUploading ? <Loader label="Uploading..." /> : null}
      {error ? <p className="error-message">{error}</p> : null}

      {resume ? (
        <div className="file-summary">
          <div>
            <p className="file-summary__name">{resume.fileName}</p>
            <p className="file-summary__meta">Upload Status: {resume.status}</p>
          </div>
          <span className={resume.indexed ? 'status-pill status-pill--success' : 'status-pill'}>{resume.indexed ? 'Indexed' : 'Indexing'}</span>
        </div>
      ) : (
        <EmptyState title="Upload your resume to begin." description="The assistant uses it as the baseline for job matching." />
      )}
    </section>
  );
};
