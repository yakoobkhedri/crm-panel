import { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { useCreateProduct } from '../../api/hooks/useCreateProduct';

type ProductFormProps = {
	onClose: () => void;
	onSuccess: () => void;
};

const categories = [
	{ value: 'web', label: 'وب', icon: 'lucide:globe' },
	{ value: 'mobile', label: 'موبایل', icon: 'lucide:smartphone' },
	{ value: 'design', label: 'طراحی', icon: 'lucide:palette' },
	{ value: 'consulting', label: 'مشاوره', icon: 'lucide:briefcase' }
];

function ProductForm({ onClose, onSuccess }: ProductFormProps) {
	const [name, setName] = useState('');
	const [description, setDescription] = useState('');
	const [category, setCategory] = useState('web');
	const [price, setPrice] = useState(0);
	const [stock, setStock] = useState(0);
	const { mutate: createProduct, isPending } = useCreateProduct();

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		createProduct(
			{
				name,
				description,
				category: category as 'web' | 'mobile' | 'design' | 'consulting',
				price,
				stock,
				sku: `SKU-${Date.now()}`,
				image: '',
				active: true
			},
			{
				onSuccess: () => {
					onSuccess();
				}
			}
		);
	};

	return (
		<form onSubmit={handleSubmit}>
			<Box className="flex flex-col gap-6">
				<TextField
					label="نام محصول"
					value={name}
					onChange={(e) => setName(e.target.value)}
					fullWidth
					required
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2">lucide:package</FuseSvgIcon>
						}
					}}
				/>

				<TextField
					label="توضیحات"
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					fullWidth
					multiline
					rows={3}
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mt-2 mr-2">lucide:align-left</FuseSvgIcon>
						}
					}}
				/>

				<TextField
					label="دسته‌بندی"
					value={category}
					onChange={(e) => setCategory(e.target.value)}
					fullWidth
					select
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2">lucide:tag</FuseSvgIcon>
						}
					}}
				>
					{categories.map((option) => (
						<MenuItem
							key={option.value}
							value={option.value}
						>
							<div className="flex items-center gap-2">
								<FuseSvgIcon>{option.icon}</FuseSvgIcon>
								{option.label}
							</div>
						</MenuItem>
					))}
				</TextField>

				<TextField
					label="قیمت (تومان)"
					type="number"
					value={price}
					onChange={(e) => setPrice(Number(e.target.value))}
					fullWidth
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2">lucide:dollar-sign</FuseSvgIcon>
						}
					}}
				/>

				<TextField
					label="موجودی"
					type="number"
					value={stock}
					onChange={(e) => setStock(Number(e.target.value))}
					fullWidth
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2">lucide:package-2</FuseSvgIcon>
						}
					}}
				/>

				<Box className="mt-4 flex gap-3">
					<Button
						type="submit"
						variant="contained"
						color="secondary"
						fullWidth
						size="large"
						disabled={isPending || !name}
						startIcon={<FuseSvgIcon>lucide:save</FuseSvgIcon>}
					>
						{isPending ? 'در حال ذخیره...' : 'ذخیره'}
					</Button>
					<Button
						onClick={onClose}
						variant="outlined"
						color="inherit"
						size="large"
						startIcon={<FuseSvgIcon>lucide:x</FuseSvgIcon>}
					>
						انصراف
					</Button>
				</Box>
			</Box>
		</form>
	);
}

export default ProductForm;
