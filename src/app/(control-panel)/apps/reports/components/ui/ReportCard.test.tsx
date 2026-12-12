import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import ReportCard from './ReportCard';

const theme = createTheme({
	cssVariables: true
});

const mockReport = {
	id: '1',
	title: 'گزارش تست',
	description: 'توضیحات تست',
	type: 'sales' as const,
	value: 1000000,
	date: '2026-12-08T00:00:00.000Z',
	createdBy: 'کاربر تست'
};

describe('ReportCard', () => {
	it('should render report title', () => {
		render(
			<ThemeProvider theme={theme}>
				<ReportCard
					report={mockReport}
					onDelete={vi.fn()}
				/>
			</ThemeProvider>
		);
		expect(screen.getByText('گزارش تست')).toBeInTheDocument();
	});

	it('should render report value', () => {
		render(
			<ThemeProvider theme={theme}>
				<ReportCard
					report={mockReport}
					onDelete={vi.fn()}
				/>
			</ThemeProvider>
		);
		expect(screen.getByText(/1,000,000/)).toBeInTheDocument();
	});

	it('should call onDelete when delete button is clicked', () => {
		const onDelete = vi.fn();
		render(
			<ThemeProvider theme={theme}>
				<ReportCard
					report={mockReport}
					onDelete={onDelete}
				/>
			</ThemeProvider>
		);

		const deleteButton = screen.getByRole('button');
		fireEvent.click(deleteButton);

		expect(onDelete).toHaveBeenCalledTimes(1);
	});
});
