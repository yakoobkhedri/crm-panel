import { describe, it, expect } from 'vitest';
import { productsListQueryKey } from './useProductsList';

describe('useProductsList', () => {
	it('should have correct query key', () => {
		expect(productsListQueryKey).toEqual(['products', 'list']);
	});
});
