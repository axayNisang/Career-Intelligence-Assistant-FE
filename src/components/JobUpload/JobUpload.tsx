import { useRef, useState, type DragEvent } from 'react';
import type { UploadedFile } from '../../types';
import { Loader } from '../Loader/Loader';

interface JobUploadProps {
  isUploading: boolean;
  error: string | null;
  onUpload: (files: File[]) => Promise<UploadedFile[]>;
}

const acceptedTypes = '.pdf,.docx,.txt';

const getFileKey = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

const mergeFiles = (currentFiles: File[], incomingFiles: File[]) => {
  const seen = new Set(currentFiles.map(getFileKey));
  const merged = [...currentFiles];

  incomingFiles.forEach((file) => {
    const key = getFileKey(file);
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(file);
    }
  });

  return merged;
};

export const JobUpload = ({ isUploading, error, onUpload }: JobUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) {
      return;
    }

    setPendingFiles((currentFiles) => mergeFiles(currentFiles, Array.from(fileList)));
  };

  const removePendingFile = (fileKey: string) => {
    setPendingFiles((currentFiles) => currentFiles.filter((file) => getFileKey(file) !== fileKey));
  };

  const clearPendingFiles = () => {
    setPendingFiles([]);
  };

  const handleUpload = async () => {
    if (pendingFiles.length === 0 || isUploading) {
      return;
    }

    const uploadedJobs = await onUpload(pendingFiles);
    if (uploadedJobs.length > 0) {
      setPendingFiles([]);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  };

  return (
    <section className="panel upload-card">
      <div className="section-heading">
        <div>
          <h2>Upload Job Descriptions</h2>
          <p>Select multiple job descriptions, then upload them in one request.</p>
        </div>
        {pendingFiles.length > 0 ? <span className="count-badge">{pendingFiles.length}</span> : null}
      </div>

      <div
        className={`drop-zone ${isDragging ? 'drop-zone--active' : ''}`}
        onDragEnter={() => setIsDragging(true)}
        onDragLeave={() => setIsDragging(false)}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
      >
        <p>Drag and drop job files here, or browse to add them to the queue.</p>
        <div className="drop-zone__actions">
          <button className="button button--secondary" type="button" onClick={() => inputRef.current?.click()} disabled={isUploading}>
            Add Files
          </button>
          {pendingFiles.length > 0 ? (
            <button className="button button--ghost" type="button" onClick={clearPendingFiles} disabled={isUploading}>
              Clear Queue
            </button>
          ) : null}
        </div>
        <input
          ref={inputRef}
          className="visually-hidden"
          type="file"
          multiple
          accept={acceptedTypes}
          onChange={(event) => {
            addFiles(event.target.files);
            event.target.value = '';
          }}
        />
      </div>

      {pendingFiles.length > 0 ? (
        <div className="pending-files">
          <div className="pending-files__heading">
            <p>Ready to upload</p>
            <span>{pendingFiles.length} file{pendingFiles.length === 1 ? '' : 's'} selected</span>
          </div>
          <ul className="pending-files__list">
            {pendingFiles.map((file) => {
              const fileKey = getFileKey(file);

              return (
                <li className="pending-files__item" key={fileKey}>
                  <span className="pending-files__name">{file.name}</span>
                  <button
                    className="button button--ghost"
                    type="button"
                    onClick={() => removePendingFile(fileKey)}
                    disabled={isUploading}
                  >
                    Remove
                  </button>
                </li>
              );
            })}
          </ul>
          <button className="button button--primary pending-files__upload" type="button" onClick={handleUpload} disabled={isUploading}>
            Upload {pendingFiles.length} Job File{pendingFiles.length === 1 ? '' : 's'}
          </button>
        </div>
      ) : null}

      {isUploading ? <Loader label={`Uploading ${pendingFiles.length || 'selected'} job file${pendingFiles.length === 1 ? '' : 's'}...`} /> : null}
      {error ? <p className="error-message">{error}</p> : null}
    </section>
  );
};
