import { useState, useCallback, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import _ from 'lodash';
import { getDealDealQueryKey } from '../Deals/useGetDealDeal';
import { OrderResult, DealDeal } from '../../types';
import { DealApiService } from '../../services/DealApiService';
import reorder from '../../../lib/utils/reorder';
import { reorderQuoteMap } from '../../../lib/utils/reorder';
import { useGetDealDeal } from '../Deals/useGetDealDeal';
export function useDealReorder(DealId: string) {
	const queryClient = useQueryClient();
	const { data: initialDeal } = useGetDealDeal(DealId);
	const [Deal, setDeal] = useState<DealDeal | undefined>(initialDeal);

	useEffect(() => {
		if (initialDeal) {
			setDeal(initialDeal);
		}
	}, [initialDeal]);

	const updateDeal = useCallback(
		(newDeal: DealDeal) => {
			setDeal(newDeal);
			queryClient.setQueryData(getDealDealQueryKey(newDeal.id), newDeal);
		},
		[queryClient]
	);

	const reorderList = useCallback(
		(orderResult: OrderResult) => {
			if (!Deal || !orderResult.destination) return;

			const ordered = reorder(_.merge([], Deal.lists), orderResult.source.index, orderResult.destination.index);

			const newDeal = {
				...Deal,
				lists: ordered
			} as DealDeal;

			updateDeal(newDeal);

			DealApiService
				.updateDealDealListOrder({
					orderResult,
					Deal
				})
				.catch(() => {
					// Roll back on error
					setDeal(Deal);
					queryClient.setQueryData(getDealDealQueryKey(Deal.id), Deal);
				})
				.finally(() => {
					queryClient.invalidateQueries({ queryKey: getDealDealQueryKey(Deal.id) });
				});
		},
		[Deal, queryClient, updateDeal]
	);

	const reorderCard = useCallback(
		(orderResult: OrderResult) => {
			if (!Deal || !orderResult.destination) return;

			const ordered = reorderQuoteMap(_.merge([], Deal.lists), orderResult.source, orderResult.destination);

			const newDeal = {
				...Deal,
				lists: ordered
			} as DealDeal;

			updateDeal(newDeal);

			DealApiService
				.updateDealDealCardOrder({
					orderResult,
					Deal
				})
				.catch(() => {
					// Roll back on error
					setDeal(Deal);
					queryClient.setQueryData(getDealDealQueryKey(Deal.id), Deal);
				})
				.finally(() => {
					queryClient.invalidateQueries({ queryKey: getDealDealQueryKey(Deal.id) });
				});
		},
		[Deal, queryClient, updateDeal]
	);

	return {
		Deal,
		reorderList,
		reorderCard,
		setDeal
	};
}
