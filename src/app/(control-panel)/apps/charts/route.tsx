import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';

const ChartsAppView = lazy(() => import('./components/views/ChartsAppView'));

const route: FuseRouteItemType = {
	path: 'apps/charts',
	element: <ChartsAppView />
};

export default route;
