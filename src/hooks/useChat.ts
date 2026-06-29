import { useState } from 'react';
import { sendChatMessage } from '../api/chat.api';
import type { ApiError, ChatMessage, UploadedFile } from '../types';

const createMessageId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const useChat = (resume: UploadedFile | null) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ask = async (question: string) => {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isGenerating || !resume?.id) {
      return;
    }

    const userMessage: ChatMessage = {
      id: createMessageId(),
      role: 'user',
      content: trimmedQuestion,
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setIsGenerating(true);
    setError(null);

    try {
      const response = await sendChatMessage({
        session_id: resume.id,
        question: trimmedQuestion,
      });

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: createMessageId(),
          role: 'assistant',
          content: response.answer,
          response,
        },
      ]);
    } catch (error) {
      const apiError = error as ApiError;
      setError(apiError.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    messages,
    isGenerating,
    error,
    ask,
  };
};
