import { api } from '@/utils/api';
import { Invoice } from '../types';

export const invoicesApi = {
	getInvoicesList: async (): Promise<Invoice[]> => {
		return api.get('mock/invoices/items').json();
	},
	getInvoice: async (invoiceId: string): Promise<Invoice> => {
		return api.get(`mock/invoices/items/${invoiceId}`).json();
	},
	createInvoice: async (invoice: Omit<Invoice, 'id'>): Promise<Invoice> => {
		return api.post('mock/invoices/items', { json: invoice }).json();
	},
	updateInvoice: async (invoice: Invoice): Promise<Invoice> => {
		return api.put(`mock/invoices/items/${invoice.id}`, { json: invoice }).json();
	},
	deleteInvoice: async (invoiceId: string): Promise<void> => {
		await api.delete(`mock/invoices/items/${invoiceId}`);
	}
};
