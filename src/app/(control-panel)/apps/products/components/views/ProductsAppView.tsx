'use client';

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import FusePageSimple from '@fuse/core/FusePageSimple';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import FuseLoading from '@fuse/core/FuseLoading';
import useNavigate from '@fuse/hooks/useNavigate';
import { useProductsList } from '../../api/hooks/useProductsList';
import { useDeleteProduct } from '../../api/hooks/useDeleteProduct';
import ProductForm from '../ui/ProductForm';
import ProductCard from '../ui/ProductCard';
import ProductSidebarContent from '../ui/ProductSidebarContent';

function ProductsAppView(props: { children?: React.ReactNode }) {
	const { children } = props;
	const { data: products, isLoading } = useProductsList();
	const { mutate: deleteProduct } = useDeleteProduct();
	const navigate = useNavigate();
	const location = useLocation();

	const [rightSidebarOpen, setRightSidebarOpen] = useState(false);

	const isFormPage =
		location.pathname.startsWith('/apps/products/') &&
		location.pathname !== '/apps/products' &&
		location.pathname !== '/apps/products/';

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
						<Typography className="text-3xl font-bold">محصولات</Typography>
						<Typography color="text.secondary">{products?.length || 0} محصول</Typography>
					</div>
					<Button
						variant="contained"
						color="secondary"
						startIcon={<FuseSvgIcon>lucide:plus</FuseSvgIcon>}
						onClick={() => navigate('/apps/products/new')}
					>
						محصول جدید
					</Button>
				</div>
			}
			content={
				<div className="p-6">
					<Grid
						container
						spacing={3}
					>
						{products?.map((product) => (
							<Grid
								key={product.id}
								size={{ xs: 12, sm: 6, md: 4 }}
							>
								<ProductCard
									product={product}
									onDelete={() => deleteProduct(product.id)}
								/>
							</Grid>
						))}
					</Grid>
				</div>
			}
			rightSidebarProps={{
				content: (
					<ProductSidebarContent
						onClose={() => navigate('/apps/products')}
						onSuccess={() => navigate('/apps/products')}
						isNew={location.pathname.endsWith('/new')}
					/>
				),
				open: rightSidebarOpen,
				onClose: () => navigate('/apps/products'),
				width: 640,
				variant: 'temporary'
			}}
		/>
	);
}

export default ProductsAppView;