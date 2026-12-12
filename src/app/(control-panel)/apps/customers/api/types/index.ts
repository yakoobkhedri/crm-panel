export type CustomerPhoneNumber = {
	country: string;
	phoneNumber: string;
	label?: string;
};

export type CustomerEmail = {
	email: string;
	label?: string;
};

export type CustomerStatus = 'active' | 'lead' | 'inactive';

export type Customer = {
	id: string;
	avatar?: string;
	background?: string;
	name: string;
	emails?: CustomerEmail[];
	phoneNumbers?: CustomerPhoneNumber[];
	title?: string;
	company?: string;
	birthday?: string;
	address?: string;
	notes?: string;
	tags?: string[];
	status?: CustomerStatus;
	value?: number;
	source?: string;
	assignedTo?: string;
	lastContact?: string;
};

export type Tag = {
	id: string;
	title: string;
};

export type Country = {
	id?: string;
	title?: string;
	iso?: string;
	code?: string;
	flagImagePos?: string;
};

export type GroupedCustomers = {
	group: string;
	children?: Customer[];
};

export type AccumulatorType = Record<string, GroupedCustomers>;
