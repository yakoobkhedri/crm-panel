import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import { Outlet } from 'react-router';

const ProductsAppView = lazy(() => import('./components/views/ProductsAppView'));

const route: FuseRouteItemType = {
	path: 'apps/products',
	element: (
		<ProductsAppView>
			<Outlet />
		</ProductsAppView>
	),
	children: [
		{
			path: 'new',
			element: <ProductsAppView />
		},
		{
			path: ':productId/edit',
			element: <ProductsAppView />
		}
	]
};

export default route;
