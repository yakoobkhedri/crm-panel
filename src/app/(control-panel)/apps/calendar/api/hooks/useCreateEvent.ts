import { useMutation, useQueryClient } from '@tanstack/react-query';
import { calendarApi } from '../services/calendarApiService';
import { eventsListQueryKey } from './useEventsList';

export const useCreateEvent = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: calendarApi.createEvent,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: eventsListQueryKey });
		}
	});
};
