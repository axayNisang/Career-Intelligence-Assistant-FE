import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import type { ChatMessage } from '../../types';
import { EmptyState } from '../EmptyState/EmptyState';
import { Loader } from '../Loader/Loader';
import { Message } from '../Message/Message';

const suggestedQuestions = [
  'Which uploaded job best matches my profile?',
  'Does JOB-002 match my profile?',
  'What skills am I missing?',
  'Generate interview questions for JOB-001.',
];

interface ChatFormValues {
  question: string;
}

interface ChatProps {
  messages: ChatMessage[];
  isGenerating: boolean;
  error: string | null;
  canAsk: boolean;
  onAsk: (question: string) => void;
}

export const Chat = ({ messages, isGenerating, error, canAsk, onAsk }: ChatProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { register, handleSubmit, setValue, reset, watch } = useForm<ChatFormValues>({
    defaultValues: { question: '' },
  });
  const question = watch('question');

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isGenerating]);

  const submitQuestion = ({ question }: ChatFormValues) => {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      return;
    }

    onAsk(trimmedQuestion);
    reset();
  };

  const handleSuggestionClick = (suggestion: string) => {
    setValue('question', suggestion, { shouldDirty: true, shouldTouch: true });
  };

  return (
    <section className="panel chat-panel">
      <div className="section-heading">
        <div>
          <h2>Career Intelligence Chat</h2>
          <p>Ask targeted questions about your resume and uploaded jobs.</p>
        </div>
      </div>

      <div className="suggestions">
        <p>Try asking</p>
        <div className="suggestion-list">
          {suggestedQuestions.map((suggestion) => (
            <button className="suggestion-chip" type="button" key={suggestion} onClick={() => handleSuggestionClick(suggestion)}>
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <div className="chat-thread">
        {messages.length === 0 ? (
          <EmptyState title="Start with a job-fit question." description="The assistant can compare roles, identify skill gaps, and generate interview prep." />
        ) : (
          messages.map((message) => <Message message={message} key={message.id} onSuggestionClick={handleSuggestionClick} />)
        )}
        {isGenerating ? (
          <div className="chat-message chat-message--assistant">
            <div className="chat-message__bubble">
              <Loader label="Thinking..." />
            </div>
          </div>
        ) : null}
        <div ref={scrollRef} />
      </div>

      {error ? <p className="error-message">{error}</p> : null}

      <form className="chat-input" onSubmit={handleSubmit(submitQuestion)}>
        <textarea
          {...register('question')}
          aria-label="Ask a career intelligence question"
          placeholder={canAsk ? 'Ask about job fit, gaps, or interview prep...' : 'Upload a resume and at least one job to begin.'}
          disabled={!canAsk || isGenerating}
          rows={3}
        />
        <button className="button button--primary" type="submit" disabled={!canAsk || isGenerating || !question.trim()}>
          {isGenerating ? 'Generating Response...' : 'Send'}
        </button>
      </form>
    </section>
  );
};
