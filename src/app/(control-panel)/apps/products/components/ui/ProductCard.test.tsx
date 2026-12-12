import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import ProductCard from './ProductCard';

const theme = createTheme({
	cssVariables: true
});

const mockProduct = {
	id: '1',
	name: 'طراحی وب‌سایت',
	description: 'طراحی حرفه‌ای',
	category: 'web' as const,
	price: 5000000,
	stock: 10,
	sku: 'WEB-001',
	image: '',
	active: true
};

describe('ProductCard', () => {
	it('should render product name', () => {
		render(
			<ThemeProvider theme={theme}>
				<ProductCard
					product={mockProduct}
					onDelete={vi.fn()}
				/>
			</ThemeProvider>
		);
		expect(screen.getByText('طراحی وب‌سایت')).toBeInTheDocument();
	});

	it('should render product price', () => {
		render(
			<ThemeProvider theme={theme}>
				<ProductCard
					product={mockProduct}
					onDelete={vi.fn()}
				/>
			</ThemeProvider>
		);
		expect(screen.getByText(/5,000,000/)).toBeInTheDocument();
	});

	it('should call onDelete when delete button is clicked', () => {
		const onDelete = vi.fn();
		render(
			<ThemeProvider theme={theme}>
				<ProductCard
					product={mockProduct}
					onDelete={onDelete}
				/>
			</ThemeProvider>
		);

		const deleteButton = screen.getByRole('button');
		fireEvent.click(deleteButton);

		expect(onDelete).toHaveBeenCalledTimes(1);
	});
});
