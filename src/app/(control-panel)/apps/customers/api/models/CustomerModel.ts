import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { Customer, CustomerEmail, CustomerPhoneNumber } from '../types';

export const CustomerPhoneModel = (data: PartialDeep<CustomerPhoneNumber> | null): CustomerPhoneNumber =>
	_.defaults(data || {}, {
		country: '',
		phoneNumber: '',
		label: ''
	});

export const CustomerEmailModel = (data: PartialDeep<CustomerEmail> | null): CustomerEmail =>
	_.defaults(data || {}, {
		email: '',
		label: ''
	});

const CustomerModel = (data: PartialDeep<Customer>): Customer =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		avatar: '',
		background: '',
		name: '',
		emails: [],
		phoneNumbers: [],
		title: '',
		company: '',
		birthday: '',
		address: '',
		notes: '',
		tags: [],
		status: 'lead',
		value: 0,
		source: '',
		assignedTo: '',
		lastContact: ''
	});

export default CustomerModel;
