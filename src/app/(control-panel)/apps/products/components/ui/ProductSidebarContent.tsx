import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import ProductForm from './ProductForm';

type ProductSidebarContentProps = {
	onClose: () => void;
	onSuccess: () => void;
	isNew?: boolean;
};

function ProductSidebarContent({ onClose, onSuccess, isNew = true }: ProductSidebarContentProps) {
	return (
		<div className="flex h-full flex-col">
			<Box
				className="flex items-center justify-between border-b px-6 py-4"
				sx={{ backgroundColor: 'background.paper' }}
			>
				<div className="flex items-center gap-3">
					<Box
						className="flex h-10 w-10 items-center justify-center rounded-full"
						sx={{ bgcolor: 'secondary.main', color: 'secondary.contrastText' }}
					>
						<FuseSvgIcon>{isNew ? 'lucide:plus' : 'lucide:square-pen'}</FuseSvgIcon>
					</Box>
					<div>
						<Typography className="text-lg font-bold">
							{isNew ? 'محصول جدید' : 'ویرایش محصول'}
						</Typography>
						<Typography
							color="text.secondary"
							className="text-sm"
						>
							{isNew ? 'اطلاعات محصول را وارد کنید' : 'اطلاعات محصول را ویرایش کنید'}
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
				<ProductForm
					onClose={onClose}
					onSuccess={onSuccess}
				/>
			</div>
		</div>
	);
}

export default ProductSidebarContent;