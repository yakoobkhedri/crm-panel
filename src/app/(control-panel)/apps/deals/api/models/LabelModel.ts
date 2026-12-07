import FuseUtils from '@fuse/utils';
import _ from 'lodash';
import { DealLabel } from '../types';

/**
 * The label model.
 */
function LabelModel(data: Partial<DealLabel>): DealLabel {
	data = data || {};
	return _.defaults(data, {
		id: FuseUtils.generateGUID(),
		DealId: '',
		title: ''
	});
}

export default LabelModel;
