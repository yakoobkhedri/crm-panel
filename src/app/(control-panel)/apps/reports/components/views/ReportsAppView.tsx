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
import { useReportsList } from '../../api/hooks/useReportsList';
import { useDeleteReport } from '../../api/hooks/useDeleteReport';
import ReportForm from '../ui/ReportForm';
import ReportCard from '../ui/ReportCard';
import ReportSidebarContent from '../ui/ReportSidebarContent';

function ReportsAppView(props: { children?: React.ReactNode }) {
	const { children } = props;
	const { data: reports, isLoading } = useReportsList();
	const { mutate: deleteReport } = useDeleteReport();
	const navigate = useNavigate();
	const location = useLocation();

	const [rightSidebarOpen, setRightSidebarOpen] = useState(false);

	// Check if we're on add/edit page
	const isFormPage =
		location.pathname.startsWith('/apps/reports/') &&
		location.pathname !== '/apps/reports' &&
		location.pathname !== '/apps/reports/';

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
						<Typography className="text-3xl font-bold">گزارش‌ها</Typography>
						<Typography color="text.secondary">{reports?.length || 0} گزارش</Typography>
					</div>
					<Button
						variant="contained"
						color="secondary"
						startIcon={<FuseSvgIcon>lucide:plus</FuseSvgIcon>}
						onClick={() => navigate('/apps/reports/new')}
					>
						گزارش جدید
					</Button>
				</div>
			}
			content={
				<div className="p-6">
					<Grid
						container
						spacing={3}
					>
						{reports?.map((report) => (
							<Grid
								key={report.id}
								size={{ xs: 12, sm: 6, md: 4 }}
							>
								<ReportCard
									report={report}
									onDelete={() => deleteReport(report.id)}
								/>
							</Grid>
						))}
					</Grid>
				</div>
			}
			rightSidebarProps={{
				content: (
					<ReportSidebarContent
						onClose={() => navigate('/apps/reports')}
						onSuccess={() => navigate('/apps/reports')}
						isNew={location.pathname.endsWith('/new')}
					/>
				),
				open: rightSidebarOpen,
				onClose: () => navigate('/apps/reports'),
				width: 640,
				variant: 'temporary'
			}}
		/>
	);
}

export default ReportsAppView;