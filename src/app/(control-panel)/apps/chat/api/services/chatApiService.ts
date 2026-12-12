import { api } from '@/utils/api';
import { Conversation } from '../types';

export const chatApi = {
	getConversations: async (): Promise<Conversation[]> => {
		return api.get('mock/chat/conversations').json();
	}
};
