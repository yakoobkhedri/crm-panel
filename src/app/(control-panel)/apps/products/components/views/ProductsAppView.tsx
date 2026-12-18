'use client';

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import FusePageSimple from '@fuse/core/FusePageSimple';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import useNavigate from '@fuse/hooks/useNavigate';
import { useProductsList } from '../../api/hooks/useProductsList';
import { useDeleteProduct } from '../../api/hooks/useDeleteProduct';
import ProductCard from '../ui/ProductCard';
import ProductSidebarContent from '../ui/ProductSidebarContent';

function ProductsAppView(props: { children?: React.ReactNode }) {
	const { children } = props;
	const { data: products, isLoading } = useProductsList();
	const { mutate: deleteProduct } = useDeleteProduct();
	const navigate = useNavigate();
	const location = useLocation();

	const [dialogOpen, setDialogOpen] = useState(false);

	const isFormPage =
		location.pathname.startsWith('/apps/products/') &&
		location.pathname !== '/apps/products' &&
		location.pathname !== '/apps/products/';

	useEffect(() => {
		setDialogOpen(isFormPage);
	}, [isFormPage]);

	const handleClose = () => {
		setDialogOpen(false);
		navigate('/apps/products');
	};

	if (isLoading) {
		return (
			<FusePageSimple
				header={
					<div className="flex w-full items-center justify-between px-6 py-4">
						<div>
							<Typography className="text-3xl font-bold">محصولات</Typography>
							<Typography color="text.secondary">در حال بارگذاری...</Typography>
						</div>
					</div>
				}
				content={
					<div className="p-6">
						<Grid
							container
							spacing={3}
						>
							{[1, 2, 3, 4, 5, 6].map((i) => (
								<Grid
									key={i}
									size={{ xs: 12, sm: 6, md: 4 }}
								>
									<Card>
										<CardContent>
											<Skeleton
												variant="rectangular"
												height={192}
											/>
											<Skeleton
												variant="text"
												width="60%"
												height={32}
												className="mt-2"
											/>
											<Skeleton
												variant="text"
												width="40%"
												height={24}
											/>
										</CardContent>
									</Card>
								</Grid>
							))}
						</Grid>
					</div>
				}
			/>
		);
	}

	return (
		<>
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
						{products?.length === 0 ? (
							<Box className="flex flex-col items-center justify-center py-16">
								<FuseSvgIcon
									size={64}
									className="text-gray-300"
								>
									lucide:package
								</FuseSvgIcon>
								<Typography
									variant="h5"
									className="mt-4 font-bold"
								>
									هنوز محصولی نداری
								</Typography>
								<Typography
									color="text.secondary"
									className="mt-2"
								>
									اولین محصول خودت رو بساز
								</Typography>
								<Button
									variant="contained"
									color="secondary"
									className="mt-6"
									startIcon={<FuseSvgIcon>lucide:plus</FuseSvgIcon>}
									onClick={() => navigate('/apps/products/new')}
								>
									محصول جدید
								</Button>
							</Box>
						) : (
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
						)}
					</div>
				}
			/>

			<Dialog
				open={dialogOpen}
				onClose={handleClose}
				maxWidth="md"
				fullWidth
				TransitionProps={{
					onExited: () => setDialogOpen(false)
				}}
			>
				<DialogContent>
					<ProductSidebarContent
						onClose={handleClose}
						onSuccess={handleClose}
						isNew={location.pathname.endsWith('/new')}
					/>
				</DialogContent>
			</Dialog>
		</>
	);
}

export default ProductsAppView;