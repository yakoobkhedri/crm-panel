import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DealApiService } from '../../services/DealApiService';
import { getDealDealQueryKey } from '../deals/useGetDealDeal';

export const getDealDealCardsQueryKey = (DealId: string) => ['Deal', 'Deals', DealId, 'Cards'];

// نوع variables
type CreateDealDealCardVariables = {
	DealId: string;
	listId: string;
	card: {
		title?: string;
	};
};

export function useCreateDealDealCard() {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (variables: CreateDealDealCardVariables) => DealApiService.createDealDealCard(variables),
		onSuccess: (_, variables) => {
			queryClient.invalidateQueries({ queryKey: getDealDealCardsQueryKey(variables.DealId) });
			queryClient.invalidateQueries({ queryKey: getDealDealQueryKey(variables.DealId) });
		}
	});
}