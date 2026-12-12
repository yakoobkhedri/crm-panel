import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { Report } from '../../api/types';

type ReportCardProps = {
	report: Report;
	onDelete: () => void;
};

const typeColors: Record<string, string> = {
	sales: '#4caf50',
	customers: '#2196f3',
	deals: '#ff9800',
	tasks: '#9c27b0'
};

function ReportCard({ report, onDelete }: ReportCardProps) {
	return (
		<Card className="h-full transition-shadow hover:shadow-lg">
			<CardHeader
				avatar={
					<Avatar sx={{ bgcolor: typeColors[report.type] || '#2196f3' }}>
						<FuseSvgIcon>lucide:file-text</FuseSvgIcon>
					</Avatar>
				}
				title={report.title}
				subheader={report.description}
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
					className="mb-3"
				>
					<Typography
						variant="h5"
						color="primary"
						className="font-bold"
					>
						{report.value.toLocaleString()}
					</Typography>
					<Chip
						label={report.type}
						color="secondary"
						size="small"
					/>
				</Box>
				<LinearProgress
					variant="determinate"
					value={Math.min((report.value / 200000000) * 100, 100)}
					className="rounded"
				/>
				<Typography
					variant="caption"
					color="text.secondary"
					className="mt-2 block"
				>
					تاریخ: {new Date(report.date).toLocaleDateString('fa-IR')}
				</Typography>
			</CardContent>
		</Card>
	);
}

export default ReportCard;
