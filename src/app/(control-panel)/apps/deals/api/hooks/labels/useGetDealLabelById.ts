import { useMemo } from 'react';
import { useGetDealDealLabels } from './useGetDealDealLabels';
import _ from 'lodash';
import { DealLabel } from '../../types';

export function useGetDealLabelById(DealId: string, labelId: string) {
	const { data: labels } = useGetDealDealLabels(DealId);

	return useMemo(() => {
		if (!labels) {
			return null;
		}

		return _.find(labels as DealLabel[], { id: labelId });
	}, [labels, labelId]);
}
