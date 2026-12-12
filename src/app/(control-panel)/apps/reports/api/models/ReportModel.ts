import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { Report } from '../types';

const ReportModel = (data: PartialDeep<Report>): Report =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		title: '',
		description: '',
		type: 'sales',
		value: 0,
		date: new Date().toISOString(),
		createdBy: ''
	});

export default ReportModel;
