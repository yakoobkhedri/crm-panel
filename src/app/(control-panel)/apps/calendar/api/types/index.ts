export type EventType = 'meeting' | 'call' | 'reminder' | 'task';

export type Event = {
	id: string;
	title: string;
	description?: string;
	type: EventType;
	start: string;
	end: string;
	customerId?: string;
	customerName?: string;
	location?: string;
	color: string;
};
