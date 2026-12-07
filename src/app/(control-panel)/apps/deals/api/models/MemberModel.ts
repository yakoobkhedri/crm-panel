import FuseUtils from '@fuse/utils';
import _ from 'lodash';
import { DealMember } from '../types';

/**
 * The Member model.
 */
function MemberModel(data: Partial<DealMember>): DealMember {
	data = data || {};

	return _.defaults(data, {
		id: FuseUtils.generateGUID(),
		name: '',
		avatar: '',
		class: ''
	});
}

export default MemberModel;
