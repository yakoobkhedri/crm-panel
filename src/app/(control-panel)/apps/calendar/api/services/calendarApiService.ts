import { api } from '@/utils/api';
import { Event } from '../types';

export const calendarApi = {
	getEventsList: async (): Promise<Event[]> => {
		return api.get('mock/calendar/events').json();
	},
	getEvent: async (eventId: string): Promise<Event> => {
		return api.get(`mock/calendar/events/${eventId}`).json();
	},
	createEvent: async (event: Omit<Event, 'id'>): Promise<Event> => {
		return api.post('mock/calendar/events', { json: event }).json();
	},
	updateEvent: async (event: Event): Promise<Event> => {
		return api.put(`mock/calendar/events/${event.id}`, { json: event }).json();
	},
	deleteEvent: async (eventId: string): Promise<void> => {
		await api.delete(`mock/calendar/events/${eventId}`);
	}
};
