import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { MemoryRouter } from 'react-router';
import CustomerListItem from './CustomerListItem';

const theme = createTheme({
	cssVariables: true
});

const mockCustomer = {
	id: '1',
	name: 'علی رضایی',
	title: 'مدیر فروش',
	avatar: '',
	emails: [{ email: 'ali@example.com', label: 'work' }],
	phoneNumbers: [{ country: 'IR', phoneNumber: '9121234567', label: 'mobile' }],
	company: 'شرکت آلفا',
	tags: []
};

describe('CustomerListItem', () => {
	it('should render customer name', () => {
		render(
			<MemoryRouter>
				<ThemeProvider theme={theme}>
					<CustomerListItem Customer={mockCustomer} />
				</ThemeProvider>
			</MemoryRouter>
		);
		expect(screen.getByText('علی رضایی')).toBeInTheDocument();
	});

	it('should render customer title', () => {
		render(
			<MemoryRouter>
				<ThemeProvider theme={theme}>
					<CustomerListItem Customer={mockCustomer} />
				</ThemeProvider>
			</MemoryRouter>
		);
		expect(screen.getByText('مدیر فروش')).toBeInTheDocument();
	});
});
