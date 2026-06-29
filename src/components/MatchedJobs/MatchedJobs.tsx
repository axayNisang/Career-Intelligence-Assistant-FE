import type { MatchedJob } from '../../types';

interface MatchedJobsProps {
  jobs: MatchedJob[];
}

export const MatchedJobs = ({ jobs }: MatchedJobsProps) => {
  if (jobs.length === 0) {
    return null;
  }

  return (
    <div className="matched-jobs">
      <h3>Matched Jobs</h3>
      <div className="matched-jobs__list">
        {jobs.map((job) => (
          <article className="matched-job-card" key={job.jobId}>
            <div>
              <p className="matched-job-card__id">{job.jobId}</p>
              <p className="matched-job-card__name">{job.fileName}</p>
            </div>
            <div className="matched-job-card__score">
              <span>Match Score</span>
              <strong>{Math.round(job.matchScore)}%</strong>
            </div>
            {job.summary ? <p className="matched-job-card__summary">{job.summary}</p> : null}
          </article>
        ))}
      </div>
    </div>
  );
};
