import i18n from '@i18n';
import { FuseNavItemType } from '@fuse/core/FuseNavigation/types/FuseNavItemType';
import en from './navigation-i18n/en';
import fa from './navigation-i18n/fa';
import SettingsAppNavigation from '../app/(control-panel)/apps/settings/lib/constants/SettingsAppNavigation';


i18n.addResourceBundle('en', 'navigation', en);
i18n.addResourceBundle('fa', 'navigation', fa);

/**
 * The navigationConfig object is an array of navigation items for the Fuse application.
 */
const navigationConfig: FuseNavItemType[] = [
	{
		id: 'dashboards',
		title: 'Dashboards',
		type: 'group',
		icon: 'lucide:layout-dashboard',
		children: [
			{
				id: 'dashboards.analytics',
				title: 'Analytics',
				type: 'item',
				icon: 'lucide:chart-pie',
				url: '/dashboards/analytics'
			}
		]
	},
	{
		id: 'apps',
		title: 'Applications',
		subtitle: 'Custom made application designs',
		type: 'group',
		icon: 'lucide:box',
		translate: 'APPLICATIONS',
		children: [
			{
				id: 'apps.customers',
				title: 'Customers',
				type: 'item',
				icon: 'lucide:users',
				url: '/apps/customers',
				translate: 'CUSTOMERS'
			},
			{
				id: 'apps.reports',
				title: 'Reports',
				type: 'item',
				icon: 'lucide:file-text',
				url: '/apps/reports',
				translate: 'REPORTS'
			},
			{
				id: 'apps.invoices',
				title: 'Invoices',
				type: 'item',
				icon: 'lucide:receipt',
				url: '/apps/invoices',
				translate: 'INVOICES'
			},
			{
				id: 'apps.products',
				title: 'Products',
				type: 'item',
				icon: 'lucide:package',
				url: '/apps/products',
				translate: 'PRODUCTS'
			},
			{
				id: 'apps.calendar',
				title: 'Calendar',
				type: 'item',
				icon: 'lucide:calendar',
				url: '/apps/calendar',
				translate: 'CALENDAR'
			},
			{
				id: 'apps.kanban',
				title: 'Kanban',
				type: 'item',
				icon: 'lucide:columns-3',
				url: '/apps/kanban',
				translate: 'KANBAN'
			},
			{
				id: 'apps.charts',
				title: 'Charts',
				type: 'item',
				icon: 'lucide:line-chart',
				url: '/apps/charts',
				translate: 'CHARTS'
			},
			{
				id: 'apps.chat',
				title: 'Chat',
				type: 'item',
				icon: 'lucide:message-circle',
				url: '/apps/chat',
				translate: 'CHAT'
			},
			{
				id: 'apps.deals',
				title: 'Deals',
				type: 'item',
				icon: 'lucide:columns-3',
				url: '/apps/deals',
				translate: 'DEALS'
			},
			{
				id: 'apps.tasks',
				title: 'Tasks',
				subtitle: '12 remaining tasks',
				type: 'item',
				icon: 'lucide:circle-check',
				url: '/apps/tasks',
				translate: 'TASKS'
			},
			{
				id: 'apps.profile',
				title: 'Profile',
				type: 'item',
				icon: 'lucide:circle-user',
				url: '/apps/profile'
			},
			{
				id: 'apps.notifications',
				title: 'Notifications',
				type: 'item',
				icon: 'lucide:bell',
				url: '/apps/notifications'
			},
			{
				...SettingsAppNavigation,
				type: 'item',
				badge: {
					title: 'NEW'
				}
			}
		]
	}
];

export default navigationConfig;
