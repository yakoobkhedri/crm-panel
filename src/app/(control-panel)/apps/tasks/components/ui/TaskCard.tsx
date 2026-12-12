import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { Task } from '../../api/types';

type TaskCardProps = {
	task: Task;
	onDelete: () => void;
};

const priorityLabels: Record<number, string> = {
	0: 'کم',
	1: 'متوسط',
	2: 'زیاد'
};

const priorityColors: Record<number, 'success' | 'warning' | 'error'> = {
	0: 'success',
	1: 'warning',
	2: 'error'
};

function TaskCard({ task, onDelete }: TaskCardProps) {
	return (
		<Card className="h-full transition-shadow hover:shadow-lg">
			<CardHeader
				avatar={
					<Avatar sx={{ bgcolor: task.completed ? 'success.main' : 'warning.main' }}>
						<FuseSvgIcon>{task.completed ? 'lucide:check-circle' : 'lucide:circle'}</FuseSvgIcon>
					</Avatar>
				}
				title={task.title}
				subheader={task.notes}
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
					justifyContent="space-between"
					alignItems="center"
				>
					<Chip
						label={task.completed ? 'تکمیل شده' : 'در انتظار'}
						color={task.completed ? 'success' : 'default'}
						size="small"
					/>
					<Chip
						label={priorityLabels[task.priority] || 'متوسط'}
						color={priorityColors[task.priority] || 'warning'}
						size="small"
						variant="outlined"
					/>
				</Box>
				{task.dueDate && (
					<Typography
						variant="caption"
						color="text.secondary"
						className="mt-2 block"
					>
						مهلت: {new Date(task.dueDate).toLocaleDateString('fa-IR')}
					</Typography>
				)}
			</CardContent>
		</Card>
	);
}

export default TaskCard;
