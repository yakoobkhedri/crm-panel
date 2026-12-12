import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { ChartData } from '../types';

const ChartModel = (data: PartialDeep<ChartData>): ChartData =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		label: '',
		value: 0,
		date: new Date().toISOString()
	});

export default ChartModel;
