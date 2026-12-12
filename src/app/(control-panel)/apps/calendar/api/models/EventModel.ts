import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { Event } from '../types';

const EventModel = (data: PartialDeep<Event>): Event =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		title: '',
		description: '',
		type: 'meeting',
		start: new Date().toISOString(),
		end: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
		customerId: '',
		customerName: '',
		location: '',
		color: '#2196f3'
	});

export default EventModel;
