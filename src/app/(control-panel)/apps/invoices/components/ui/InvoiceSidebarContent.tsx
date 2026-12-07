import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import InvoiceForm from './InvoiceForm';

type InvoiceSidebarContentProps = {
	onClose: () => void;
	onSuccess: () => void;
	isNew?: boolean;
};

function InvoiceSidebarContent({ onClose, onSuccess, isNew = true }: InvoiceSidebarContentProps) {
	return (
		<div className="flex h-full flex-col">
			<Box
				className="flex items-center justify-between border-b px-6 py-4"
				sx={{ backgroundColor: 'background.paper' }}
			>
				<div className="flex items-center gap-3">
					<Box
						className="flex h-10 w-10 items-center justify-center rounded-full"
						sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}
					>
						<FuseSvgIcon>{isNew ? 'lucide:plus' : 'lucide:square-pen'}</FuseSvgIcon>
					</Box>
					<div>
						<Typography className="text-lg font-bold">
							{isNew ? 'فاکتور جدید' : 'ویرایش فاکتور'}
						</Typography>
						<Typography
							color="text.secondary"
							className="text-sm"
						>
							{isNew ? 'اطلاعات فاکتور را وارد کنید' : 'اطلاعات فاکتور را ویرایش کنید'}
						</Typography>
					</div>
				</div>
				<IconButton
					onClick={onClose}
					size="small"
				>
					<FuseSvgIcon>lucide:x</FuseSvgIcon>
				</IconButton>
			</Box>

			<div className="flex-1 overflow-y-auto p-6">
				<InvoiceForm
					onClose={onClose}
					onSuccess={onSuccess}
				/>
			</div>
		</div>
	);
}

export default InvoiceSidebarContent;