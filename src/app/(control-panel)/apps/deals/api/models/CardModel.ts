import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { DealCard } from '../types';

/**
 * The card model.
 */
function CardModel(data: PartialDeep<DealCard>): DealCard {
	data = data || {};

	return _.defaults(data, {
		id: _.uniqueId(),
		DealId: '',
		listId: '',
		title: '',
		description: '',
		labels: [],
		dueDate: 0,
		attachmentCoverId: '',
		memberIds: [],
		attachments: [],
		subscribed: false,
		checklists: [],
		activities: []
	});
}

export default CardModel;
