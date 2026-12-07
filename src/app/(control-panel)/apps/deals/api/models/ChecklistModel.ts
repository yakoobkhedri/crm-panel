import FuseUtils from '@fuse/utils';
import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { DealChecklist } from '../types';

/**
 * The checklist model.
 */
function ChecklistModel(data: PartialDeep<DealChecklist>): DealChecklist {
	data = data || {};

	return _.defaults(data, {
		id: FuseUtils.generateGUID(),
		name: '',
		checkItems: []
	});
}

export default ChecklistModel;
