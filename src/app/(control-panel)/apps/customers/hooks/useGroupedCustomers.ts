import { useMemo } from 'react';
import { GroupedCustomers, AccumulatorType } from '../api/types';
import { useFilteredCustomers } from './useFilteredCustomers';

export function useGroupedCustomers() {
	const { data: filteredCustomers, isLoading } = useFilteredCustomers();
	const groupedCustomers = useMemo(() => {
		if (!filteredCustomers || isLoading) {
			return [];
		}

		const sortedCustomers = [...filteredCustomers]?.sort((a, b) =>
			a?.name?.localeCompare(b.name, 'es', { sensitivity: 'base' })
		);

		const groupedObject: Record<string, GroupedCustomers> = sortedCustomers?.reduce<AccumulatorType>((r, e) => {
			const group = e.name[0];

			if (!r[group]) {
				r[group] = { group, children: [e] };
			} else {
				r[group]?.children?.push(e);
			}

			return r;
		}, {});

		return groupedObject;
	}, [filteredCustomers, isLoading]);

	return { data: groupedCustomers, isLoading };
}
