export type InvoiceStatus = 'paid' | 'pending' | 'overdue' | 'cancelled';

export type InvoiceItem = {
	id: string;
	description: string;
	quantity: number;
	unitPrice: number;
	total: number;
};

export type Invoice = {
	id: string;
	invoiceNumber: string;
	customerId: string;
	customerName: string;
	issueDate: string;
	dueDate: string;
	status: InvoiceStatus;
	items: InvoiceItem[];
	subtotal: number;
	tax: number;
	total: number;
	notes?: string;
};
