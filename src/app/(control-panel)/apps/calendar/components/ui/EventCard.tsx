import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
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
		<div
			className="rounded-lg border p-4 shadow-sm"
			style={{ borderLeft: `4px solid ${event.color}` }}
		>
			<div className="flex items-start justify-between">
				<div className="flex items-start gap-3">
					<Box
						className="flex h-10 w-10 items-center justify-center rounded-full"
						sx={{ bgcolor: event.color + '20', color: event.color }}
					>
						<FuseSvgIcon>{typeIcons[event.type]}</FuseSvgIcon>
					</Box>
					<div>
						<Typography className="font-bold">{event.title}</Typography>
						<Typography
							color="text.secondary"
							className="text-sm"
						>
							{event.description}
						</Typography>
					</div>
				</div>
				<Button
					size="small"
					color="error"
					onClick={onDelete}
				>
					<FuseSvgIcon>lucide:trash</FuseSvgIcon>
				</Button>
			</div>
			<div className="mt-4 flex flex-wrap items-center gap-2">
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
			</div>
		</div>
	);
}

export default EventCard;
