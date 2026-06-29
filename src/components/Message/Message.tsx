import ReactMarkdown from 'react-markdown';
import type { ChatMessage } from '../../types';
import { Citation } from '../Citation/Citation';
import { MatchedJobs } from '../MatchedJobs/MatchedJobs';

interface MessageProps {
  message: ChatMessage;
  onSuggestionClick: (question: string) => void;
}

export const Message = ({ message, onSuggestionClick }: MessageProps) => {
  const isAssistant = message.role === 'assistant';

  return (
    <article className={`chat-message chat-message--${message.role}`}>
      <div className="chat-message__bubble">
        <ReactMarkdown>{message.content}</ReactMarkdown>
      </div>

      {isAssistant && message.response ? (
        <div className="chat-message__details">
          <MatchedJobs jobs={message.response.matchedJobs} />
          <Citation citations={message.response.citations} />

          <div className="response-meta">
            <span>Confidence</span>
            <strong>{Math.round(message.response.confidence)}%</strong>
          </div>

          {message.response.followUpQuestions.length > 0 ? (
            <div className="follow-ups">
              <h3>Follow-up Questions</h3>
              <div className="suggestion-list">
                {message.response.followUpQuestions.map((question) => (
                  <button className="suggestion-chip" type="button" key={question} onClick={() => onSuggestionClick(question)}>
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </article>
  );
};
