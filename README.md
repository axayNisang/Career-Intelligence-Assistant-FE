# Career Intelligence Assistant - Frontend

React + Vite frontend for uploading a resume, uploading one or more job descriptions, and asking an AI assistant job-fit, skill-gap, and interview-prep questions against that uploaded context.

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | React 19 |
| Build tool | Vite 6 |
| Language | TypeScript |
| HTTP client | Axios |
| Forms | react-hook-form |
| Markdown rendering | react-markdown |
| Linting | ESLint 9 + typescript-eslint |

## Prerequisites

- Node.js 20 or newer recommended
- npm
- Career Intelligence Assistant backend running locally on `http://127.0.0.1:8000`, or another backend URL exposed through `VITE_API_BASE_URL`

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file if you want API requests to go directly to a backend host:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

For local development, this value can be omitted because `vite.config.ts` proxies `/api` and `/resume` requests to `http://127.0.0.1:8000`.

Start the development server:

```bash
npm run dev
```

Vite serves the app at `http://localhost:5173` by default.

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Available Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vite` | Start the local development server |
| `build` | `tsc -b && vite build` | Type-check and create a production build |
| `preview` | `vite preview` | Serve the production build locally |
| `lint` | `eslint .` | Run ESLint across the project |

## User Flow

1. Upload a resume from the Resume Upload panel.
2. Add one or more job description files to the job queue.
3. Upload the queued job files.
4. Ask questions in the Career Intelligence Chat panel.
5. Review the assistant answer, matched jobs, citations, confidence, and follow-up questions returned by the backend.

The chat input stays disabled until a resume and at least one job description have been uploaded.

## Project Structure

| Path | Responsibility |
| --- | --- |
| `src/pages/` | Page-level orchestration, currently `Dashboard.tsx` |
| `src/components/` | Upload panels, chat UI, messages, citations, matched jobs, loaders, and empty states |
| `src/hooks/` | Stateful upload and chat workflows |
| `src/api/` | Axios client plus resume, job, and chat API calls |
| `src/types/` | Shared frontend TypeScript types |
| `src/utils/` | Runtime guards and normalizers for loose API response shapes |
| `src/styles/` | Plain CSS files for app styling |

## Architecture

`Dashboard.tsx` owns the main screen composition. It wires together:

- `useResumeUpload` for resume upload state
- `useJobUpload` for job upload, deletion, and queue state
- `useChat` for chat messages, loading state, and chat errors

```mermaid
flowchart TB
  User[Browser]
  subgraph FE[React + Vite frontend]
    Dashboard[Dashboard]
    Hooks[Upload and chat hooks]
    Components[Upload, chat, message, citation components]
    Api[Axios API layer]
    Normalize[Response normalizers]
    Dashboard --> Hooks
    Dashboard --> Components
    Hooks --> Api
    Api --> Normalize
  end
  Backend[Backend API]
  User --> Dashboard
  Api -->|VITE_API_BASE_URL or Vite proxy| Backend
```

## API Integration

The frontend calls these backend endpoints:

| Method | Path | Used by | Purpose |
| --- | --- | --- | --- |
| `POST` | `/resume/upload` | `src/api/upload.api.ts` | Upload and index a resume |
| `POST` | `/api/v2/jobs/upload` | `src/api/upload.api.ts` | Upload and index one or more job descriptions |
| `DELETE` | `/api/v2/jobs/{jobId}` | `src/api/upload.api.ts` | Remove an uploaded job description |
| `POST` | `/api/v2/chat` | `src/api/chat.api.ts` | Ask a question against the uploaded resume/job context |

Chat requests send:

```ts
{
  session_id: string;
  question: string;
}
```

The current UI uses the uploaded resume id as `session_id`. It does not send full chat history with each request.

## API Response Handling

API responses are normalized in `src/utils/normalize.ts` before they reach components. This keeps the UI resilient to small backend shape differences such as:

- `fileName`, `file_name`, or `filename`
- `jobId`, `job_id`, or `id`
- `answer` or `response`
- collection wrappers such as `jobs`, `uploaded_jobs`, `results`, `files`, or `items`

Axios is configured in `src/api/axios.ts` with a 30-second timeout and friendly error messages for network failures, `400`, `404`, and `5xx` responses.

## UI States

- Resume upload shows uploading, error, uploaded, and indexed states.
- Job upload supports drag-and-drop, multiple file selection, queued files, queue clearing, upload progress, and deletion of uploaded jobs.
- Chat shows suggested starter questions, markdown-rendered assistant answers, matched jobs, citations, follow-up question chips, and a loading state while the backend is generating.
- Refreshing the page clears all in-memory upload and chat state.

## Security Notes

- Browser-exposed configuration must use the `VITE_` prefix.
- Do not put backend secrets, LLM keys, vector database keys, or private tokens in this repo or in Vite environment variables.
- Assistant answers are rendered with `react-markdown`; raw HTML is not enabled by the current implementation.

## Current Limitations

- No automated tests are configured yet.
- No auth or user account flow is implemented.
- Uploaded resume, jobs, and chat history are stored only in React state.
- Frontend types are maintained manually rather than generated from an OpenAPI schema.
- Deployment configuration is not included; the app is a static Vite build and can be hosted on services such as Vercel, Netlify, Cloudflare Pages, or S3/CloudFront.

## Verification

Run these checks before submitting changes:

```bash
npm run lint
npm run build
```

For a manual smoke test, start the backend, run `npm run dev`, upload a resume, upload at least one job description, ask a job-fit question, and confirm that the assistant response renders without errors.
