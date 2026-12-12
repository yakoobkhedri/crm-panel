import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import { Outlet } from 'react-router';

const DealsView = lazy(() => import('./components/views/DealsView'));
const DealView = lazy(() => import('./components/views/DealView'));
const DealsAppView = lazy(() => import('./components/views/DealAppView'));

/**
 * The DealsApp Route.
 */
const route: FuseRouteItemType = {
	path: 'apps/deals',
	element: (
		<DealsAppView>
			<Outlet />
		</DealsAppView>
	),
	children: [
		{
			path: ':dealId',
			element: <DealView />
		},
		{
			path: '',
			element: <DealsView />
		}
	]
};

export default route;
