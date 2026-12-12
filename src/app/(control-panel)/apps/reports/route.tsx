import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import { Outlet } from 'react-router';

const ReportsAppView = lazy(() => import('./components/views/ReportsAppView'));

const route: FuseRouteItemType = {
	path: 'apps/reports',
	element: (
		<ReportsAppView>
			<Outlet />
		</ReportsAppView>
	),
	children: [
		{
			path: 'new',
			element: <ReportsAppView />
		},
		{
			path: ':reportId/edit',
			element: <ReportsAppView />
		}
	]
};

export default route;
