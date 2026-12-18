'use client';

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import FusePageSimple from '@fuse/core/FusePageSimple';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import FuseLoading from '@fuse/core/FuseLoading';
import useNavigate from '@fuse/hooks/useNavigate';
import { useEventsList } from '../../api/hooks/useEventsList';
import { useDeleteEvent } from '../../api/hooks/useDeleteEvent';
import EventCard from '../ui/EventCard';
import EventSidebarContent from '../ui/EventSidebarContent';

function CalendarAppView(props: { children?: React.ReactNode }) {
	const { children } = props;
	const { data: events, isLoading } = useEventsList();
	const { mutate: deleteEvent } = useDeleteEvent();
	const navigate = useNavigate();
	const location = useLocation();

	const [dialogOpen, setDialogOpen] = useState(false);

	const isFormPage =
		location.pathname.startsWith('/apps/calendar/') &&
		location.pathname !== '/apps/calendar' &&
		location.pathname !== '/apps/calendar/';

	useEffect(() => {
		setDialogOpen(isFormPage);
	}, [isFormPage]);

	const handleClose = () => {
		setDialogOpen(false);
		navigate('/apps/calendar');
	};

	if (isLoading) {
		return <FuseLoading />;
	}

	return (
		<>
			<FusePageSimple
				header={
					<div className="flex w-full items-center justify-between px-6 py-4">
						<div>
							<Typography className="text-3xl font-bold">تقویم</Typography>
							<Typography color="text.secondary">{events?.length || 0} رویداد</Typography>
						</div>
						<Button
							variant="contained"
							color="secondary"
							startIcon={<FuseSvgIcon>lucide:plus</FuseSvgIcon>}
							onClick={() => navigate('/apps/calendar/new')}
						>
							رویداد جدید
						</Button>
					</div>
				}
				content={
					<div className="flex flex-col gap-4 p-6">
						{events?.length === 0 ? (
							<Box className="flex flex-col items-center justify-center py-16">
								<FuseSvgIcon
									size={64}
									className="text-gray-300"
								>
									lucide:calendar
								</FuseSvgIcon>
								<Typography
									variant="h5"
									className="mt-4 font-bold"
								>
									هنوز رویدادی نداری
								</Typography>
								<Typography
									color="text.secondary"
									className="mt-2"
								>
									اولین رویداد خودت رو بساز
								</Typography>
								<Button
									variant="contained"
									color="secondary"
									className="mt-6"
									startIcon={<FuseSvgIcon>lucide:plus</FuseSvgIcon>}
									onClick={() => navigate('/apps/calendar/new')}
								>
									رویداد جدید
								</Button>
							</Box>
						) : (
							events?.map((event) => (
								<EventCard
									key={event.id}
									event={event}
									onDelete={() => deleteEvent(event.id)}
								/>
							))
						)}
					</div>
				}
			/>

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
					<EventSidebarContent
						onClose={handleClose}
						onSuccess={handleClose}
						isNew={location.pathname.endsWith('/new')}
					/>
				</DialogContent>
			</Dialog>
		</>
	);
}

export default CalendarAppView;