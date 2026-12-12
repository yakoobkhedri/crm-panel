import { describe, it, expect } from 'vitest';
import { reportsListQueryKey } from './useReportsList';

describe('useReportsList', () => {
	it('should have correct query key', () => {
		expect(reportsListQueryKey).toEqual(['reports', 'list']);
	});
});
