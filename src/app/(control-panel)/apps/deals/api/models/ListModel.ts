import _ from 'lodash';
import { DealList } from '../types';

/**
 * The list model.
 */
function ListModel(data: Partial<DealList>): DealList {
	data = data || {};

	return _.defaults(data, {
		id: _.uniqueId(),
		DealId: '',
		title: ''
	});
}

export default ListModel;
