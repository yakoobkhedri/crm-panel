import { describe, it, expect } from 'vitest';
import InvoiceModel from './InvoiceModel';

describe('InvoiceModel', () => {
	it('should create an invoice with default values', () => {
		const invoice = InvoiceModel({});
		expect(invoice).toHaveProperty('id');
		expect(invoice.customerName).toBe('');
		expect(invoice.total).toBe(0);
		expect(invoice.status).toBe('pending');
		expect(invoice.items).toEqual([]);
	});

	it('should override default values with provided data', () => {
		const invoice = InvoiceModel({
			customerName: 'علی رضایی',
			total: 5000000
		});
		expect(invoice.customerName).toBe('علی رضایی');
		expect(invoice.total).toBe(5000000);
	});

	it('should generate unique IDs', () => {
		const invoice1 = InvoiceModel({});
		const invoice2 = InvoiceModel({});
		expect(invoice1.id).not.toBe(invoice2.id);
	});
});
