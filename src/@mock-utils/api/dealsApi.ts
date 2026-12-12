import { http, HttpResponse } from 'msw';
import mockApi from '../mockApi';

const dealsApi = [
	// Members
	http.get('/api/mock/deals/members', async ({ request }) => {
		const api = mockApi('deals_members');
		const queryParams = Object.fromEntries(new URL(request.url).searchParams);
		const items = await api.findAll(queryParams);
		return HttpResponse.json(items);
	}),
	http.post('/api/mock/deals/members', async ({ request }) => {
		const api = mockApi('deals_members');
		const data = (await request.json()) as Record<string, unknown>;
		const newItem = await api.create(data);
		return HttpResponse.json(newItem, { status: 201 });
	}),
	http.get('/api/mock/deals/members/:id', async ({ params }) => {
		const api = mockApi('deals_members');
		const { id } = params as Record<string, string>;
		const item = await api.find(id);

		if (!item) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(item);
	}),
	http.put('/api/mock/deals/members/:id', async ({ params, request }) => {
		const api = mockApi('deals_members');
		const { id } = params as Record<string, string>;
		const data = (await request.json()) as Record<string, unknown>;
		const updatedItem = await api.update(id, data);

		if (!updatedItem) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(updatedItem);
	}),
	http.delete('/api/mock/deals/members/:id', async ({ params }) => {
		const api = mockApi('deals_members');
		const { id } = params as Record<string, string>;
		const result = await api.delete([id]);

		if (!result.success) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json({ message: 'Deleted successfully' });
	}),

	// Lists
	http.get('/api/mock/deals/lists', async ({ request }) => {
		const api = mockApi('deals_lists');
		const queryParams = Object.fromEntries(new URL(request.url).searchParams);
		const items = await api.findAll(queryParams);
		return HttpResponse.json(items);
	}),
	http.post('/api/mock/deals/lists', async ({ request }) => {
		const api = mockApi('deals_lists');
		const data = (await request.json()) as Record<string, unknown>;
		const newItem = await api.create(data);
		return HttpResponse.json(newItem, { status: 201 });
	}),
	http.get('/api/mock/deals/lists/:id', async ({ params }) => {
		const api = mockApi('deals_lists');
		const { id } = params as Record<string, string>;
		const item = await api.find(id);

		if (!item) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(item);
	}),
	http.put('/api/mock/deals/lists/:id', async ({ params, request }) => {
		const api = mockApi('deals_lists');
		const { id } = params as Record<string, string>;
		const data = (await request.json()) as Record<string, unknown>;
		const updatedItem = await api.update(id, data);

		if (!updatedItem) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(updatedItem);
	}),
	http.delete('/api/mock/deals/lists/:id', async ({ params }) => {
		const api = mockApi('deals_lists');
		const { id } = params as Record<string, string>;
		const result = await api.delete([id]);

		if (!result.success) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json({ message: 'Deleted successfully' });
	}),

	// Labels
	http.get('/api/mock/deals/labels', async ({ request }) => {
		const api = mockApi('deals_labels');
		const queryParams = Object.fromEntries(new URL(request.url).searchParams);
		const items = await api.findAll(queryParams);
		return HttpResponse.json(items);
	}),
	http.post('/api/mock/deals/labels', async ({ request }) => {
		const api = mockApi('deals_labels');
		const data = (await request.json()) as Record<string, unknown>;
		const newItem = await api.create(data);
		return HttpResponse.json(newItem, { status: 201 });
	}),
	http.get('/api/mock/deals/labels/:id', async ({ params }) => {
		const api = mockApi('deals_labels');
		const { id } = params as Record<string, string>;
		const item = await api.find(id);

		if (!item) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(item);
	}),
	http.put('/api/mock/deals/labels/:id', async ({ params, request }) => {
		const api = mockApi('deals_labels');
		const { id } = params as Record<string, string>;
		const data = (await request.json()) as Record<string, unknown>;
		const updatedItem = await api.update(id, data);

		if (!updatedItem) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(updatedItem);
	}),
	http.delete('/api/mock/deals/labels/:id', async ({ params }) => {
		const api = mockApi('deals_labels');
		const { id } = params as Record<string, string>;
		const result = await api.delete([id]);

		if (!result.success) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json({ message: 'Deleted successfully' });
	}),

	// Cards
	http.get('/api/mock/deals/cards', async ({ request }) => {
		const api = mockApi('deals_cards');
		const queryParams = Object.fromEntries(new URL(request.url).searchParams);
		const items = await api.findAll(queryParams);
		return HttpResponse.json(items);
	}),
	http.post('/api/mock/deals/cards', async ({ request }) => {
		const api = mockApi('deals_cards');
		const data = (await request.json()) as Record<string, unknown>;
		const newItem = await api.create(data);
		return HttpResponse.json(newItem, { status: 201 });
	}),
	http.get('/api/mock/deals/cards/:id', async ({ params }) => {
		const api = mockApi('deals_cards');
		const { id } = params as Record<string, string>;
		const item = await api.find(id);

		if (!item) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(item);
	}),
	http.put('/api/mock/deals/cards/:id', async ({ params, request }) => {
		const api = mockApi('deals_cards');
		const { id } = params as Record<string, string>;
		const data = (await request.json()) as Record<string, unknown>;
		const updatedItem = await api.update(id, data);

		if (!updatedItem) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(updatedItem);
	}),
	http.delete('/api/mock/deals/cards/:id', async ({ params }) => {
		const api = mockApi('deals_cards');
		const { id } = params as Record<string, string>;
		const result = await api.delete([id]);

		if (!result.success) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json({ message: 'Deleted successfully' });
	}),

	// Items (Deals)
	http.get('/api/mock/deals/items', async ({ request }) => {
		const api = mockApi('deals_boards');
		const queryParams = Object.fromEntries(new URL(request.url).searchParams);
		const items = await api.findAll(queryParams);
		return HttpResponse.json(items);
	}),
	http.post('/api/mock/deals/items', async ({ request }) => {
		const api = mockApi('deals_boards');
		const data = (await request.json()) as Record<string, unknown>;
		const newItem = await api.create(data);
		return HttpResponse.json(newItem, { status: 201 });
	}),
	http.get('/api/mock/deals/items/:id', async ({ params }) => {
		const api = mockApi('deals_boards');
		const { id } = params as Record<string, string>;
		const item = await api.find(id);

		if (!item) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(item);
	}),
	http.put('/api/mock/deals/items/:id', async ({ params, request }) => {
		const api = mockApi('deals_boards');
		const { id } = params as Record<string, string>;
		const data = (await request.json()) as Record<string, unknown>;
		const updatedItem = await api.update(id, data);

		if (!updatedItem) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(updatedItem);
	}),
	http.delete('/api/mock/deals/items/:id', async ({ params }) => {
		const api = mockApi('deals_boards');
		const { id } = params as Record<string, string>;
		const result = await api.delete([id]);

		if (!result.success) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json({ message: 'Deleted successfully' });
	}),
	// Boards (Deals)
	http.get('/api/mock/deals/boards', async ({ request }) => {
		const api = mockApi('deals_boards');
		const queryParams = Object.fromEntries(new URL(request.url).searchParams);
		const items = await api.findAll(queryParams);
		return HttpResponse.json(items);
	}),
	http.post('/api/mock/deals/boards', async ({ request }) => {
		const api = mockApi('deals_boards');
		const data = (await request.json()) as Record<string, unknown>;
		const newItem = await api.create(data);
		return HttpResponse.json(newItem, { status: 201 });
	}),
	http.get('/api/mock/deals/boards/:id', async ({ params }) => {
		const api = mockApi('deals_boards');
		const { id } = params as Record<string, string>;
		const item = await api.find(id);

		if (!item) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(item);
	}),
	http.put('/api/mock/deals/boards/:id', async ({ params, request }) => {
		const api = mockApi('deals_boards');
		const { id } = params as Record<string, string>;
		const data = (await request.json()) as Record<string, unknown>;
		const updatedItem = await api.update(id, data);

		if (!updatedItem) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(updatedItem);
	}),
	http.delete('/api/mock/deals/boards/:id', async ({ params }) => {
		const api = mockApi('deals_boards');
		const { id } = params as Record<string, string>;
		const result = await api.delete([id]);

		if (!result.success) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json({ message: 'Deleted successfully' });
	})
];

export default dealsApi;
