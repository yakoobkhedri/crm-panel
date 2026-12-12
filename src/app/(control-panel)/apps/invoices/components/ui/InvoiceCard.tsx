import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { Invoice } from '../../api/types';

type InvoiceCardProps = {
	invoice: Invoice;
	onDelete: () => void;
};

const statusColors: Record<string, 'success' | 'warning' | 'error' | 'default'> = {
	paid: 'success',
	pending: 'warning',
	overdue: 'error',
	cancelled: 'default'
};

const statusLabels: Record<string, string> = {
	paid: 'پرداخت شده',
	pending: 'در انتظار',
	overdue: 'معوق',
	cancelled: 'لغو شده'
};

const statusAvatarColors: Record<string, string> = {
	paid: '#4caf50',
	pending: '#ff9800',
	overdue: '#f44336',
	cancelled: '#9e9e9e'
};

function InvoiceCard({ invoice, onDelete }: InvoiceCardProps) {
	return (
		<Card className="h-full transition-shadow hover:shadow-lg">
			<CardHeader
				avatar={
					<Avatar sx={{ bgcolor: statusAvatarColors[invoice.status] }}>
						<FuseSvgIcon>lucide:receipt</FuseSvgIcon>
					</Avatar>
				}
				title={invoice.invoiceNumber}
				subheader={invoice.customerName}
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
						variant="caption"
						color="text.secondary"
					>
						تاریخ: {new Date(invoice.issueDate).toLocaleDateString('fa-IR')}
					</Typography>
					<Chip
						label={statusLabels[invoice.status]}
						color={statusColors[invoice.status]}
						size="small"
					/>
				</Box>
				<Divider />
				<Box
					display="flex"
					justifyContent="space-between"
					alignItems="center"
					className="mt-3"
				>
					<Typography
						variant="h5"
						color="primary"
						className="font-bold"
					>
						{invoice.total.toLocaleString()} تومان
					</Typography>
					<Typography
						variant="caption"
						color="text.secondary"
					>
						{invoice.items.length} آیتم
					</Typography>
				</Box>
			</CardContent>
		</Card>
	);
}

export default InvoiceCard;
