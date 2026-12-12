import { http, HttpResponse } from 'msw';
import mockApi from '../mockApi';

const productsApi = [
	http.get('/api/mock/products/items', async ({ request }) => {
		const api = mockApi('products_items');
		const queryParams = Object.fromEntries(new URL(request.url).searchParams);
		const items = await api.findAll(queryParams);
		return HttpResponse.json(items);
	}),
	http.post('/api/mock/products/items', async ({ request }) => {
		const api = mockApi('products_items');
		const data = (await request.json()) as Record<string, unknown>;
		const newItem = await api.create(data);
		return HttpResponse.json(newItem, { status: 201 });
	}),
	http.get('/api/mock/products/items/:id', async ({ params }) => {
		const api = mockApi('products_items');
		const { id } = params as Record<string, string>;
		const item = await api.find(id);

		if (!item) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(item);
	}),
	http.put('/api/mock/products/items/:id', async ({ params, request }) => {
		const api = mockApi('products_items');
		const { id } = params as Record<string, string>;
		const data = (await request.json()) as Record<string, unknown>;
		const updatedItem = await api.update(id, data);

		if (!updatedItem) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json(updatedItem);
	}),
	http.delete('/api/mock/products/items/:id', async ({ params }) => {
		const api = mockApi('products_items');
		const { id } = params as Record<string, string>;
		const result = await api.delete([id]);

		if (!result.success) return HttpResponse.json({ message: 'Item not found' }, { status: 404 });

		return HttpResponse.json({ message: 'Deleted successfully' });
	})
];

export default productsApi;
