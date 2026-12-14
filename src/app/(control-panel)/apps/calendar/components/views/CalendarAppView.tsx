'use client';

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import FusePageSimple from '@fuse/core/FusePageSimple';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import FuseLoading from '@fuse/core/FuseLoading';
import useNavigate from '@fuse/hooks/useNavigate';
import { useEventsList } from '../../api/hooks/useEventsList';
import { useDeleteEvent } from '../../api/hooks/useDeleteEvent';
import EventCard from '../ui/EventCard';
import EventSidebarContent from '../ui/EventSidebarContent';
import Grid from '@mui/material/Grid';

function CalendarAppView(props: { children?: React.ReactNode }) {
	const { children } = props;
	const { data: events, isLoading } = useEventsList();
	const { mutate: deleteEvent } = useDeleteEvent();
	const navigate = useNavigate();
	const location = useLocation();

	const [rightSidebarOpen, setRightSidebarOpen] = useState(false);

	const isFormPage =
		location.pathname.startsWith('/apps/calendar/') &&
		location.pathname !== '/apps/calendar' &&
		location.pathname !== '/apps/calendar/';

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
				<div className="p-6">
					<Grid container spacing={3}>
						{events?.map((event) => (
							<Grid key={event.id} size={{ xs: 12, sm: 6, md: 4 }}>
								<EventCard
									event={event}
									onDelete={() => deleteEvent(event.id)}
								/>
							</Grid>
						))}
					</Grid>
				</div>
			}
			rightSidebarProps={{
				content: (
					<EventSidebarContent
						onClose={() => navigate('/apps/calendar')}
						onSuccess={() => navigate('/apps/calendar')}
						isNew={location.pathname.endsWith('/new')}
					/>
				),
				open: rightSidebarOpen,
				onClose: () => navigate('/apps/calendar'),
				width: 640,
				variant: 'temporary'
			}}
		/>
	);
}

export default CalendarAppView;
