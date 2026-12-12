import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';

const KanbanAppView = lazy(() => import('./components/views/KanbanAppView'));

const route: FuseRouteItemType = {
	path: 'apps/kanban',
	element: <KanbanAppView />,
	children: [
		{
			path: ':boardId',
			element: <KanbanAppView />
		}
	]
};

export default route;
