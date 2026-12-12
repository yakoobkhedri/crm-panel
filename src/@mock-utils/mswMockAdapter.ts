import { setupWorker } from 'msw/browser';
import usersApi from './api/usersApi';
import profileApi from './api/profileApi';
import uiIconsApi from './api/uiIconsApi';
import analyticsDashboardApi from './api/analyticsDashboardApi';
import notificationsApi from './api/notificationsApi';
import dealsApi from './api/dealsApi';
import appAccountSettingsApi from './api/appAccountSettingsApi';
import appNotificationSettingsApi from './api/appNotificationSettingsApi';
import appSecuritySettingsApi from './api/appSecuritySettingsApi';
import appPlanBillingSettingsApi from './api/appPlanBillingSettingsApi';
import appTeamMembersApi from './api/appTeamMembersApi';
import tasksApi from './api/tasksApi';
import customersApi from './api/customersApi';
import countriesApi from './api/countriesApi';
import authApi from './api/authApi';
import reportsApi from './api/reportsApi';
import invoicesApi from './api/invoicesApi';
import productsApi from './api/productsApi';
import calendarApi from './api/calendarApi';
import kanbanApi from './api/kanbanApi';
import chartsApi from './api/chartsApi';
import chatApi from './api/chatApi';

// This configures a Service Worker with the given request handlers.
export const worker = setupWorker(
	...[
		...authApi,
		...reportsApi,
		...invoicesApi,
		...productsApi,
		...calendarApi,
		...kanbanApi,
		...chartsApi,
		...chatApi,
		...usersApi,
		...profileApi,
		...uiIconsApi,
		...analyticsDashboardApi,
		...notificationsApi,
		...dealsApi,
		...appAccountSettingsApi,
		...appNotificationSettingsApi,
		...appSecuritySettingsApi,
		...appPlanBillingSettingsApi,
		...appTeamMembersApi,
		...tasksApi,
		...customersApi,
		...countriesApi
	]
);
