import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';
import { Outlet } from 'react-router';

const InvoicesAppView = lazy(() => import('./components/views/InvoicesAppView'));

const route: FuseRouteItemType = {
	path: 'apps/invoices',
	element: (
		<InvoicesAppView>
			<Outlet />
		</InvoicesAppView>
	),
	children: [
		{
			path: 'new',
			element: <InvoicesAppView />
		},
		{
			path: ':invoiceId/edit',
			element: <InvoicesAppView />
		}
	]
};

export default route;
