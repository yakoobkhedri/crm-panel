import { useQuery } from '@tanstack/react-query';
import { calendarApi } from '../services/calendarApiService';
import { Event } from '../types';

export const eventsListQueryKey = ['calendar', 'events'];

export const useEventsList = () => {
	return useQuery<Event[]>({
		queryFn: calendarApi.getEventsList,
		queryKey: eventsListQueryKey
	});
};
