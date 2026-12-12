export type ProductCategory = 'web' | 'mobile' | 'design' | 'consulting';

export type Product = {
	id: string;
	name: string;
	description?: string;
	category: ProductCategory;
	price: number;
	stock: number;
	sku: string;
	image?: string;
	active: boolean;
};
