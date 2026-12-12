import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import { Outlet } from 'react-router';

const CalendarAppView = lazy(() => import('./components/views/CalendarAppView'));

const route: FuseRouteItemType = {
	path: 'apps/calendar',
	element: (
		<CalendarAppView>
			<Outlet />
		</CalendarAppView>
	),
	children: [
		{
			path: 'new',
			element: <CalendarAppView />
		},
		{
			path: ':eventId/edit',
			element: <CalendarAppView />
		}
	]
};

export default route;
