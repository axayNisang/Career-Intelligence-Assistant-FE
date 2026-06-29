import { apiClient } from './axios';
import type { ChatRequest, ChatResponse } from '../types';
import { normalizeChatResponse } from '../utils/normalize';

export const sendChatMessage = async (request: ChatRequest): Promise<ChatResponse> => {
  const { data } = await apiClient.post<unknown>('/api/v2/chat', request);
  return normalizeChatResponse(data);
};
