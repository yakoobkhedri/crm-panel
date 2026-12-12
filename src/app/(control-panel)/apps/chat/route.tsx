import { lazy } from 'react';
import { FuseRouteItemType } from '@fuse/utils/FuseUtils';

const ChatAppView = lazy(() => import('./components/views/ChatAppView'));

const route: FuseRouteItemType = {
	path: 'apps/chat',
	element: <ChatAppView />
};

export default route;
