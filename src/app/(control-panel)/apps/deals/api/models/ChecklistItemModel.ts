import FuseUtils from '@fuse/utils';
import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { DealCheckListItem } from '../types';

/**
 * The checklist item model.
 */
function ChecklistItemModel(data: PartialDeep<DealCheckListItem>): DealCheckListItem {
	data = data || {};

	return _.defaults(data, {
		id: FuseUtils.generateGUID(),
		name: '',
		checked: false
	});
}

export default ChecklistItemModel;
