import { Chat } from '../components/Chat/Chat';
import { Header } from '../components/Header/Header';
import { JobUpload } from '../components/JobUpload/JobUpload';
import { ResumeUpload } from '../components/ResumeUpload/ResumeUpload';
import { UploadedJobList } from '../components/UploadedJobList/UploadedJobList';
import { useChat } from '../hooks/useChat';
import { useJobUpload } from '../hooks/useJobUpload';
import { useResumeUpload } from '../hooks/useResumeUpload';

export const Dashboard = () => {
  const resumeUpload = useResumeUpload();
  const jobUpload = useJobUpload();
  const chat = useChat(resumeUpload.resume);
  const canAsk = Boolean(resumeUpload.resume && jobUpload.jobs.length > 0);

  return (
    <div className="app-shell">
      <Header />

      <main className="dashboard">
        <div className="dashboard__stack">
          <ResumeUpload
            resume={resumeUpload.resume}
            isUploading={resumeUpload.isUploading}
            error={resumeUpload.error}
            onUpload={resumeUpload.upload}
          />
          <JobUpload isUploading={jobUpload.isUploading} error={jobUpload.error} onUpload={jobUpload.upload} />
          <UploadedJobList jobs={jobUpload.jobs} deletingJobId={jobUpload.deletingJobId} onDelete={jobUpload.remove} />
          <Chat messages={chat.messages} isGenerating={chat.isGenerating} error={chat.error} canAsk={canAsk} onAsk={chat.ask} />
        </div>
      </main>
    </div>
  );
};
