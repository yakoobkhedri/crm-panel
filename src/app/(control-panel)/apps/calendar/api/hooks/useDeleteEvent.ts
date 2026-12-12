import { useMutation, useQueryClient } from '@tanstack/react-query';
import { calendarApi } from '../services/calendarApiService';
import { eventsListQueryKey } from './useEventsList';

export const useDeleteEvent = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: calendarApi.deleteEvent,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: eventsListQueryKey });
		}
	});
};
