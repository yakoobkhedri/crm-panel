import { describe, it, expect } from 'vitest';
import { invoicesListQueryKey } from './useInvoicesList';

describe('useInvoicesList', () => {
	it('should have correct query key', () => {
		expect(invoicesListQueryKey).toEqual(['invoices', 'list']);
	});
});
