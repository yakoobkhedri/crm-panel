import { http, HttpResponse } from 'msw';
import mockApi from '../mockApi';

const calendarApi = [
	http.get('/api/mock/calendar/events', async ({ request }) => {
		const api = mockApi('calendar_events');
		const queryParams = Object.fromEntries(new URL(request.url).searchParams);
		const items = await api.findAll(queryParams);
		return HttpResponse.json(items);
	}),
	http.post('/api/mock/calendar/events', async ({ request }) => {
		const api = mockApi('calendar_events');
		const data = (await request.json()) as Record<string, unknown>;
		const newItem = await api.create(data);
		return HttpResponse.json(newItem, { status: 201 });
	}),
	http.get('/api/mock/calendar/events/:id', async ({ params }) => {
		const api = mockApi('calendar_events');
		const { id } = params as Record<string, string>;
		const item = await api.find(id);

		if (!item) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(item);
	}),
	http.put('/api/mock/calendar/events/:id', async ({ params, request }) => {
		const api = mockApi('calendar_events');
		const { id } = params as Record<string, string>;
		const data = (await request.json()) as Record<string, unknown>;
		const updatedItem = await api.update(id, data);

		if (!updatedItem) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(updatedItem);
	}),
	http.delete('/api/mock/calendar/events/:id', async ({ params }) => {
		const api = mockApi('calendar_events');
		const { id } = params as Record<string, string>;
		const result = await api.delete([id]);

		if (!result.success) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json({ message: 'Deleted successfully' });
	})
];

export default calendarApi;
