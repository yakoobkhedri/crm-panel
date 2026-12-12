import { http, HttpResponse } from 'msw';
import mockApi from '../mockApi';

const customersApi = [
	/**
	 * GET api/mock/customers/items
	 */
	http.get('/api/mock/customers/items', async ({ request }) => {
		const api = mockApi('customers_items');
		const queryParams = Object.fromEntries(new URL(request.url).searchParams);
		const items = await api.findAll(queryParams);
		return HttpResponse.json(items);
	}),

	/**
	 * POST api/mock/customers/items
	 */
	http.post('/api/mock/customers/items', async ({ request }) => {
		const api = mockApi('customers_items');
		const data = (await request.json()) as Record<string, unknown>;
		const newItem = await api.create(data);
		return HttpResponse.json(newItem, { status: 201 });
	}),

	/**
	 * GET api/mock/customers/items/:id
	 */
	http.get('/api/mock/customers/items/:id', async ({ params }) => {
		const api = mockApi('customers_items');
		const { id } = params as Record<string, string>;
		const item = await api.find(id);

		if (!item) {
			return HttpResponse.json({ message: 'Item not found' }, { status: 404 });
		}

		return HttpResponse.json(item);
	}),

	/**
	 * PUT api/mock/customers/items/:id
	 */
	http.put('/api/mock/customers/items/:id', async ({ params, request }) => {
		const api = mockApi('customers_items');
		const { id } = params as Record<string, string>;
		const data = (await request.json()) as Record<string, unknown>;
		const updatedItem = await api.update(id, data);

		if (!updatedItem) {
			return HttpResponse.json({ message: 'Item not found' }, { status: 404 });
		}

		return HttpResponse.json(updatedItem);
	}),

	/**
	 * DELETE api/mock/customers/items/:id
	 */
	http.delete('/api/mock/customers/items/:id', async ({ params }) => {
		const api = mockApi('customers_items');
		const { id } = params as Record<string, string>;
		const result = await api.delete([id]);

		if (!result.success) {
			return HttpResponse.json({ message: 'Item not found' }, { status: 404 });
		}

		return HttpResponse.json({ message: 'Deleted successfully' });
	}),

	/**
	 * GET api/mock/customers/tags/:id
	 */
	http.get('/api/mock/customers/tags/:id', async ({ params }) => {
		const api = mockApi('customers_tags');
		const { id } = params as Record<string, string>;
		const item = await api.find(id);

		if (!item) {
			return HttpResponse.json({ message: 'Item not found' }, { status: 404 });
		}

		return HttpResponse.json(item);
	}),

	/**
	 * PUT api/mock/customers/tags/:id
	 */
	http.put('/api/mock/customers/tags/:id', async ({ params, request }) => {
		const api = mockApi('customers_tags');
		const { id } = params as Record<string, string>;
		const data = (await request.json()) as Record<string, unknown>;
		const updatedItem = await api.update(id, data);

		if (!updatedItem) {
			return HttpResponse.json({ message: 'Item not found' }, { status: 404 });
		}

		return HttpResponse.json(updatedItem);
	}),

	/**
	 * DELETE api/mock/customers/tags/:id
	 */
	http.delete('/api/mock/customers/tags/:id', async ({ params }) => {
		const api = mockApi('customers_tags');
		const { id } = params as Record<string, string>;
		const result = await api.delete([id]);

		if (!result.success) {
			return HttpResponse.json({ message: 'Item not found' }, { status: 404 });
		}

		return HttpResponse.json({ message: 'Deleted successfully' });
	}),

	/**
	 * GET api/mock/customers/tags
	 */
	http.get('/api/mock/customers/tags', async ({ request }) => {
		const api = mockApi('customers_tags');
		const queryParams = Object.fromEntries(new URL(request.url).searchParams);
		const items = await api.findAll(queryParams);
		return HttpResponse.json(items);
	}),

	/**
	 * POST api/mock/customers/tags
	 */
	http.post('/api/mock/customers/tags', async ({ request }) => {
		const api = mockApi('customers_tags');
		const data = (await request.json()) as Record<string, unknown>;
		const newItem = await api.create(data);
		return HttpResponse.json(newItem, { status: 201 });
	})
];

export default customersApi;
