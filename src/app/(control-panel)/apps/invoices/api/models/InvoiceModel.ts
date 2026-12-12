import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { Invoice, InvoiceItem } from '../types';

export const InvoiceItemModel = (data: PartialDeep<InvoiceItem> | null): InvoiceItem =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		description: '',
		quantity: 1,
		unitPrice: 0,
		total: 0
	});

const InvoiceModel = (data: PartialDeep<Invoice>): Invoice =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		invoiceNumber: `INV-${Date.now()}`,
		customerId: '',
		customerName: '',
		issueDate: new Date().toISOString(),
		dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
		status: 'pending',
		items: [],
		subtotal: 0,
		tax: 0,
		total: 0,
		notes: ''
	});

export default InvoiceModel;
