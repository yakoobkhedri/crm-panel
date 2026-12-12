import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { Product } from '../types';

const ProductModel = (data: PartialDeep<Product>): Product =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		name: '',
		description: '',
		category: 'web',
		price: 0,
		stock: 0,
		sku: `SKU-${Date.now()}`,
		image: '',
		active: true
	});

export default ProductModel;
