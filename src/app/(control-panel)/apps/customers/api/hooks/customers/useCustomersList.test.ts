import { describe, it, expect } from 'vitest';
import { CustomersListQueryKey } from './useCustomersList';

describe('useCustomersList', () => {
	it('should have correct query key', () => {
		expect(CustomersListQueryKey).toEqual(['Customers', 'list']);
	});
});
