import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { DealDeal, DealCard } from '../types';

export type CardIdsType = DealCard['id'][];

/**
 * The Deal model.
 */
function DealModel(data?: PartialDeep<DealDeal>): DealDeal {
	data = data || {};

	return _.defaults(data, {
		id: _.uniqueId(),
		title: 'Untitled Deal',
		description: '',
		icon: 'lucide:layout-grid',
		lastActivity: new Date(),
		members: [],
		settings: {
			subscribed: true,
			cardCoverImages: true
		},
		lists: [],
		labels: []
	});
}

export default DealModel;
