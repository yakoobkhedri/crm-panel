'use client';

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import FusePageSimple from '@fuse/core/FusePageSimple';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import FuseLoading from '@fuse/core/FuseLoading';
import useNavigate from '@fuse/hooks/useNavigate';
import { useInvoicesList } from '../../api/hooks/useInvoicesList';
import { useDeleteInvoice } from '../../api/hooks/useDeleteInvoice';
import InvoiceForm from '../ui/InvoiceForm';
import InvoiceCard from '../ui/InvoiceCard';
import InvoiceSidebarContent from '../ui/InvoiceSidebarContent';

function InvoicesAppView(props: { children?: React.ReactNode }) {
	const { children } = props;
	const { data: invoices, isLoading } = useInvoicesList();
	const { mutate: deleteInvoice } = useDeleteInvoice();
	const navigate = useNavigate();
	const location = useLocation();

	const [rightSidebarOpen, setRightSidebarOpen] = useState(false);

	const isFormPage =
		location.pathname.startsWith('/apps/invoices/') &&
		location.pathname !== '/apps/invoices' &&
		location.pathname !== '/apps/invoices/';

	useEffect(() => {
		setRightSidebarOpen(isFormPage);
	}, [isFormPage]);

	if (isLoading) {
		return <FuseLoading />;
	}

	return (
		<FusePageSimple
			header={
				<div className="flex w-full items-center justify-between px-6 py-4">
					<div>
						<Typography className="text-3xl font-bold">فاکتورها</Typography>
						<Typography color="text.secondary">{invoices?.length || 0} فاکتور</Typography>
					</div>
					<Button
						variant="contained"
						color="secondary"
						startIcon={<FuseSvgIcon>lucide:plus</FuseSvgIcon>}
						onClick={() => navigate('/apps/invoices/new')}
					>
						فاکتور جدید
					</Button>
				</div>
			}
			content={
				<div className="p-6">
					<Grid
						container
						spacing={3}
					>
						{invoices?.map((invoice) => (
							<Grid
								key={invoice.id}
								size={{ xs: 12, sm: 6, md: 4 }}
							>
								<InvoiceCard
									invoice={invoice}
									onDelete={() => deleteInvoice(invoice.id)}
								/>
							</Grid>
						))}
					</Grid>
				</div>
			}
			rightSidebarProps={{
				content: (
					<InvoiceSidebarContent
						onClose={() => navigate('/apps/invoices')}
						onSuccess={() => navigate('/apps/invoices')}
						isNew={location.pathname.endsWith('/new')}
					/>
				),
				open: rightSidebarOpen,
				onClose: () => navigate('/apps/invoices'),
				width: 640,
				variant: 'temporary'
			}}
		/>
	);
}

export default InvoicesAppView;