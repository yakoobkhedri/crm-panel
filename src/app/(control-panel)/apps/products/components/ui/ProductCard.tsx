import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { Product } from '../../api/types';

type ProductCardProps = {
	product: Product;
	onDelete: () => void;
};

const categoryColors: Record<string, 'primary' | 'secondary' | 'success' | 'warning'> = {
	web: 'primary',
	mobile: 'secondary',
	design: 'success',
	consulting: 'warning'
};

function ProductCard({ product, onDelete }: ProductCardProps) {
	return (
		<Card className="h-full transition-shadow hover:shadow-lg">
			<Box className="relative h-48 bg-gray-100">
				{product.image ? (
					<CardMedia
						component="img"
						image={product.image}
						alt={product.name}
						className="h-full w-full object-cover"
					/>
				) : (
					<Box className="flex h-full items-center justify-center">
						<FuseSvgIcon
							size={48}
							className="text-gray-400"
						>
							lucide:package
						</FuseSvgIcon>
					</Box>
				)}
				<Chip
					label={product.category}
					color={categoryColors[product.category] || 'default'}
					className="absolute top-2 right-2"
					size="small"
				/>
			</Box>
			<CardContent>
				<Box
					display="flex"
					justifyContent="space-between"
					alignItems="start"
				>
					<div>
						<Typography
							variant="h6"
							className="font-bold"
						>
							{product.name}
						</Typography>
						<Typography
							variant="caption"
							color="text.secondary"
						>
							{product.sku}
						</Typography>
					</div>
					<IconButton
						size="small"
						color="error"
						onClick={onDelete}
					>
						<FuseSvgIcon>lucide:trash</FuseSvgIcon>
					</IconButton>
				</Box>
				<Typography
					variant="body2"
					color="text.secondary"
					className="mt-2 line-clamp-2"
				>
					{product.description}
				</Typography>
				<Box
					display="flex"
					justifyContent="space-between"
					alignItems="center"
					className="mt-4"
				>
					<Typography
						variant="h5"
						color="primary"
						className="font-bold"
					>
						{product.price.toLocaleString()} تومان
					</Typography>
					<Chip
						label={`موجودی: ${product.stock}`}
						color={product.stock > 0 ? 'success' : 'error'}
						size="small"
						variant="outlined"
					/>
				</Box>
			</CardContent>
		</Card>
	);
}

export default ProductCard;
