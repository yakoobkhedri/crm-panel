import { useQuery } from '@tanstack/react-query';
import { chatApi } from '../services/chatApiService';
import { Conversation } from '../types';

export const conversationsQueryKey = ['chat', 'conversations'];

export const useConversations = () => {
	return useQuery<Conversation[]>({
		queryFn: chatApi.getConversations,
		queryKey: conversationsQueryKey
	});
};
