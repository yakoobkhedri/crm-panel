import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { Event } from '../../api/types';

type EventCardProps = {
	event: Event;
	onDelete: () => void;
};

const typeIcons: Record<string, string> = {
	meeting: 'lucide:users',
	call: 'lucide:phone',
	reminder: 'lucide:bell',
	task: 'lucide:check-square'
};

function EventCard({ event, onDelete }: EventCardProps) {
	const startDate = new Date(event.start);
	const endDate = new Date(event.end);

	return (
		<Card className="h-full transition-shadow hover:shadow-lg">
			<CardHeader
				avatar={
					<Avatar sx={{ bgcolor: event.color }}>
						<FuseSvgIcon>{typeIcons[event.type]}</FuseSvgIcon>
					</Avatar>
				}
				title={event.title}
				subheader={event.description}
				action={
					<IconButton
						size="small"
						color="error"
						onClick={onDelete}
					>
						<FuseSvgIcon>lucide:trash</FuseSvgIcon>
					</IconButton>
				}
			/>
			<CardContent>
				<Box
					display="flex"
					flexWrap="wrap"
					gap={1}
				>
					<Chip
						icon={<FuseSvgIcon>lucide:calendar</FuseSvgIcon>}
						label={startDate.toLocaleDateString('fa-IR')}
						size="small"
					/>
					<Chip
						icon={<FuseSvgIcon>lucide:clock</FuseSvgIcon>}
						label={`${startDate.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })} - ${endDate.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}`}
						size="small"
					/>
					{event.customerName && (
						<Chip
							icon={<FuseSvgIcon>lucide:user</FuseSvgIcon>}
							label={event.customerName}
							size="small"
							color="primary"
						/>
					)}
					{event.location && (
						<Chip
							icon={<FuseSvgIcon>lucide:map-pin</FuseSvgIcon>}
							label={event.location}
							size="small"
						/>
					)}
				</Box>
			</CardContent>
		</Card>
	);
}

export default EventCard;