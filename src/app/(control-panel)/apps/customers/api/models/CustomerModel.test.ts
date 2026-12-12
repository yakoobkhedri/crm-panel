import { describe, it, expect } from 'vitest';
import CustomerModel from './CustomerModel';

describe('CustomerModel', () => {
	it('should create a customer with default values', () => {
		const customer = CustomerModel({});
		expect(customer).toHaveProperty('id');
		expect(customer.name).toBe('');
		expect(customer.emails).toEqual([]);
		expect(customer.phoneNumbers).toEqual([]);
	});

	it('should override default values with provided data', () => {
		const customer = CustomerModel({
			name: 'علی رضایی',
			company: 'شرکت آلفا'
		});
		expect(customer.name).toBe('علی رضایی');
		expect(customer.company).toBe('شرکت آلفا');
	});

	it('should generate unique IDs', () => {
		const customer1 = CustomerModel({});
		const customer2 = CustomerModel({});
		expect(customer1.id).not.toBe(customer2.id);
	});
});
