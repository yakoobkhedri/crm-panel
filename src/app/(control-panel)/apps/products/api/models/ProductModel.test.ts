import { describe, it, expect } from 'vitest';
import ProductModel from './ProductModel';

describe('ProductModel', () => {
	it('should create a product with default values', () => {
		const product = ProductModel({});
		expect(product).toHaveProperty('id');
		expect(product.name).toBe('');
		expect(product.price).toBe(0);
		expect(product.stock).toBe(0);
		expect(product.active).toBe(true);
	});

	it('should override default values with provided data', () => {
		const product = ProductModel({
			name: 'طراحی وب‌سایت',
			price: 5000000,
			stock: 10
		});
		expect(product.name).toBe('طراحی وب‌سایت');
		expect(product.price).toBe(5000000);
		expect(product.stock).toBe(10);
	});

	it('should generate unique IDs', () => {
		const product1 = ProductModel({});
		const product2 = ProductModel({});
		expect(product1.id).not.toBe(product2.id);
	});
});
