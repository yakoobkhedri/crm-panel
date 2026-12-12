import { describe, it, expect } from 'vitest';
import ReportModel from './ReportModel';

describe('ReportModel', () => {
	it('should create a report with default values', () => {
		const report = ReportModel({});
		expect(report).toHaveProperty('id');
		expect(report.title).toBe('');
		expect(report.value).toBe(0);
		expect(report.type).toBe('sales');
	});

	it('should override default values with provided data', () => {
		const report = ReportModel({
			title: 'گزارش تست',
			value: 1000000
		});
		expect(report.title).toBe('گزارش تست');
		expect(report.value).toBe(1000000);
	});

	it('should generate unique IDs', () => {
		const report1 = ReportModel({});
		const report2 = ReportModel({});
		expect(report1.id).not.toBe(report2.id);
	});
});
