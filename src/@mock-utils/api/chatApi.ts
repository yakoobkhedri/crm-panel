import { http, HttpResponse } from 'msw';
import mockApi from '../mockApi';

const chatApi = [
	http.get('/api/mock/chat/conversations', async () => {
		const api = mockApi('chat_conversations');
		const items = await api.findAll();
		return HttpResponse.json(items);
	})
];

export default chatApi;
