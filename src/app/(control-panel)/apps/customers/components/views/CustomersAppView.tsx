'use client';

import FusePageSimple from '@fuse/core/FusePageSimple';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { styled } from '@mui/material/styles';
import useThemeMediaQuery from '@fuse/hooks/useThemeMediaQuery';
import useNavigate from '@fuse/hooks/useNavigate';
import CustomersHeader from '../ui/CustomersHeader';
import CustomersList from '../ui/customer-list/CustomersList';
import CustomersSidebarContent from '../ui/CustomersSidebarContent';
import { CustomersAppProvider } from '../../contexts/CustomersAppContext/CustomersAppProvider';

const Root = styled(FusePageSimple)(({ theme }) => ({
	'& .container': {
		maxWidth: '100%!important'
	},
	'& .FusePageSimple-contentWrapper': {
		paddingTop: 2
	},
	'& .FusePageSimple-content': {
		boxShadow: theme.vars.shadows[2]
	}
}));

type CustomersAppProps = {
	children?: React.ReactNode;
};

/**
 * The CustomersApp page.
 */
function CustomersAppView(props: CustomersAppProps) {
	const { children } = props;
	const navigate = useNavigate();
	const location = useLocation();

	const [rightSidebarOpen, setRightSidebarOpen] = useState(false);
	const pageLayout = useRef(null);
	const isMobile = useThemeMediaQuery((theme) => theme.breakpoints.down('lg'));

	// Check if we're on a detail page (e.g. /apps/customers/1 or /apps/customers/new)
	const isDetailPage =
		location.pathname.startsWith('/apps/customers/') &&
		location.pathname !== '/apps/customers' &&
		location.pathname !== '/apps/customers/';

	useEffect(() => {
		setRightSidebarOpen(isDetailPage);
	}, [isDetailPage]);

	return (
		<Root
			header={<CustomersHeader />}
			content={<CustomersList />}
			ref={pageLayout}
			rightSidebarProps={{
				content: <CustomersSidebarContent>{children}</CustomersSidebarContent>,
				open: rightSidebarOpen,
				onClose: () => navigate('/apps/customers'),
				width: 640,
				variant: 'temporary'
			}}
			scroll={isMobile ? 'page' : 'content'}
		/>
	);
}

function CustomersAppWrapper(props: { children?: React.ReactNode }) {
	return (
		<CustomersAppProvider>
			<CustomersAppView {...props} />
		</CustomersAppProvider>
	);
}

export default CustomersAppWrapper;
