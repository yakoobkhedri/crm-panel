import { http, HttpResponse } from 'msw';
import mockApi from '../mockApi';

const chartsApi = [
	http.get('/api/mock/charts/sales', async () => {
		const api = mockApi('charts_sales');
		const items = await api.findAll();
		return HttpResponse.json(items);
	})
];

export default chartsApi;
