import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { KanbanBoard, KanbanCard, KanbanList } from '../types';

export const KanbanCardModel = (data: PartialDeep<KanbanCard> | null): KanbanCard =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		title: '',
		description: '',
		assignee: '',
		priority: 'medium',
		dueDate: '',
		tags: []
	});

export const KanbanListModel = (data: PartialDeep<KanbanList> | null): KanbanList =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		title: '',
		color: '#2196f3',
		cards: []
	});

const KanbanModel = (data: PartialDeep<KanbanBoard>): KanbanBoard =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		title: '',
		lists: []
	});

export default KanbanModel;
