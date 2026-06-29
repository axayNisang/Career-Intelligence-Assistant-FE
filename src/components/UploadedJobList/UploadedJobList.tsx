import type { UploadedFile } from '../../types';
import { EmptyState } from '../EmptyState/EmptyState';

interface UploadedJobListProps {
  jobs: UploadedFile[];
  deletingJobId: string | null;
  onDelete: (jobId: string) => void;
}

export const UploadedJobList = ({ jobs, deletingJobId, onDelete }: UploadedJobListProps) => (
  <section className="panel">
    <div className="section-heading">
      <div>
        <h2>Uploaded Jobs</h2>
        <p>Job IDs returned by the backend are shown below.</p>
      </div>
      <span className="count-badge">{jobs.length}</span>
    </div>

    {jobs.length === 0 ? (
      <EmptyState title="No jobs uploaded yet." description="Upload job descriptions to start comparing roles." />
    ) : (
      <div className="job-list">
        {jobs.map((job) => (
          <article className="job-list__item" key={job.id}>
            <div>
              <p className="job-list__label">Job ID :{job.id}</p>
              <p className="job-list__label job-list__label--spaced">Job Description</p>
              <p className="job-list__name">{job.fileName}</p>
            </div>
            <div className="job-list__actions">
              <span className={job.indexed ? 'status-pill status-pill--success' : 'status-pill'}>{job.indexed ? 'Indexed' : 'Indexing'}</span>
              <button className="button button--ghost" type="button" onClick={() => onDelete(job.id)} disabled={deletingJobId === job.id}>
                {deletingJobId === job.id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </article>
        ))}
      </div>
    )}
  </section>
);
