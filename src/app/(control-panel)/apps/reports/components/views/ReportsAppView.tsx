'use client';

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import FusePageSimple from '@fuse/core/FusePageSimple';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import useNavigate from '@fuse/hooks/useNavigate';
import { useReportsList } from '../../api/hooks/useReportsList';
import { useDeleteReport } from '../../api/hooks/useDeleteReport';
import ReportCard from '../ui/ReportCard';
import ReportSidebarContent from '../ui/ReportSidebarContent';

function ReportsAppView(props: { children?: React.ReactNode }) {
	const { children } = props;
	const { data: reports, isLoading } = useReportsList();
	const { mutate: deleteReport } = useDeleteReport();
	const navigate = useNavigate();
	const location = useLocation();

	const [dialogOpen, setDialogOpen] = useState(false);

	const isFormPage =
		location.pathname.startsWith('/apps/reports/') &&
		location.pathname !== '/apps/reports' &&
		location.pathname !== '/apps/reports/';

	useEffect(() => {
		setDialogOpen(isFormPage);
	}, [isFormPage]);

	const handleClose = () => {
		setDialogOpen(false);
		navigate('/apps/reports');
	};

	if (isLoading) {
		return (
			<FusePageSimple
				header={
					<div className="flex w-full items-center justify-between px-6 py-4">
						<div>
							<Typography className="text-3xl font-bold">گزارش‌ها</Typography>
							<Typography color="text.secondary">در حال بارگذاری...</Typography>
						</div>
					</div>
				}
				content={
					<div className="p-6">
						<Grid
							container
							spacing={3}
						>
							{[1, 2, 3, 4, 5, 6].map((i) => (
								<Grid
									key={i}
									size={{ xs: 12, sm: 6, md: 4 }}
								>
									<Card>
										<CardContent>
											<Skeleton
												variant="circular"
												width={40}
												height={40}
											/>
											<Skeleton
												variant="text"
												width="60%"
												height={32}
												className="mt-2"
											/>
											<Skeleton
												variant="text"
												width="40%"
												height={24}
											/>
											<Skeleton
												variant="text"
												width="100%"
												height={16}
											/>
											<Skeleton
												variant="text"
												width="80%"
												height={16}
											/>
										</CardContent>
									</Card>
								</Grid>
							))}
						</Grid>
					</div>
				}
			/>
		);
	}

	return (
		<>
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
						{reports?.length === 0 ? (
							<Box className="flex flex-col items-center justify-center py-16">
								<FuseSvgIcon
									size={64}
									className="text-gray-300"
								>
									lucide:file-text
								</FuseSvgIcon>
								<Typography
									variant="h5"
									className="mt-4 font-bold"
								>
									هنوز گزارشی نداری
								</Typography>
								<Typography
									color="text.secondary"
									className="mt-2"
								>
									اولین گزارش خودت رو بساز
								</Typography>
								<Button
									variant="contained"
									color="secondary"
									className="mt-6"
									startIcon={<FuseSvgIcon>lucide:plus</FuseSvgIcon>}
									onClick={() => navigate('/apps/reports/new')}
								>
									گزارش جدید
								</Button>
							</Box>
						) : (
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
						)}
					</div>
				}
			/>

			{/* Dialog به جای rightSidebar */}
			<Dialog
				open={dialogOpen}
				onClose={handleClose}
				maxWidth="md"
				fullWidth
				TransitionProps={{
					onExited: () => setDialogOpen(false)
				}}
			>
				<DialogContent>
					<ReportSidebarContent
						onClose={handleClose}
						onSuccess={handleClose}
						isNew={location.pathname.endsWith('/new')}
					/>
				</DialogContent>
			</Dialog>
		</>
	);
}

export default ReportsAppView;