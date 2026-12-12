import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import InvoiceCard from './InvoiceCard';

const theme = createTheme({
	cssVariables: true
});

const mockInvoice = {
	id: '1',
	invoiceNumber: 'INV-001',
	customerId: '1',
	customerName: 'علی رضایی',
	issueDate: '2026-12-01T00:00:00.000Z',
	dueDate: '2026-12-31T00:00:00.000Z',
	status: 'paid' as const,
	items: [
		{
			id: '1',
			description: 'طراحی وب‌سایت',
			quantity: 1,
			unitPrice: 5000000,
			total: 5000000
		}
	],
	subtotal: 5000000,
	tax: 450000,
	total: 5450000,
	notes: ''
};

describe('InvoiceCard', () => {
	it('should render invoice number', () => {
		render(
			<ThemeProvider theme={theme}>
				<InvoiceCard
					invoice={mockInvoice}
					onDelete={vi.fn()}
				/>
			</ThemeProvider>
		);
		expect(screen.getByText('INV-001')).toBeInTheDocument();
	});

	it('should render customer name', () => {
		render(
			<ThemeProvider theme={theme}>
				<InvoiceCard
					invoice={mockInvoice}
					onDelete={vi.fn()}
				/>
			</ThemeProvider>
		);
		expect(screen.getByText('علی رضایی')).toBeInTheDocument();
	});

	it('should render invoice total', () => {
		render(
			<ThemeProvider theme={theme}>
				<InvoiceCard
					invoice={mockInvoice}
					onDelete={vi.fn()}
				/>
			</ThemeProvider>
		);
		expect(screen.getByText(/5,450,000/)).toBeInTheDocument();
	});

	it('should call onDelete when delete button is clicked', () => {
		const onDelete = vi.fn();
		render(
			<ThemeProvider theme={theme}>
				<InvoiceCard
					invoice={mockInvoice}
					onDelete={onDelete}
				/>
			</ThemeProvider>
		);

		const deleteButton = screen.getByRole('button');
		fireEvent.click(deleteButton);

		expect(onDelete).toHaveBeenCalledTimes(1);
	});
});
