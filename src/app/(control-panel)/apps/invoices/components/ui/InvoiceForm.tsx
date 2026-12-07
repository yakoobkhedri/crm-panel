import { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { useCreateInvoice } from '../../api/hooks/useCreateInvoice';

type InvoiceFormProps = {
	onClose: () => void;
	onSuccess: () => void;
};

function InvoiceForm({ onClose, onSuccess }: InvoiceFormProps) {
	const [customerName, setCustomerName] = useState('');
	const [description, setDescription] = useState('');
	const [quantity, setQuantity] = useState(1);
	const [unitPrice, setUnitPrice] = useState(0);
	const { mutate: createInvoice, isPending } = useCreateInvoice();

	const subtotal = quantity * unitPrice;
	const tax = subtotal * 0.09;
	const total = subtotal + tax;

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		createInvoice(
			{
				invoiceNumber: `INV-${Date.now()}`,
				customerId: '',
				customerName,
				issueDate: new Date().toISOString(),
				dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
				status: 'pending',
				items: [
					{
						id: '1',
						description,
						quantity,
						unitPrice,
						total: subtotal
					}
				],
				subtotal,
				tax,
				total,
				notes: ''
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
					label="نام مشتری"
					value={customerName}
					onChange={(e) => setCustomerName(e.target.value)}
					fullWidth
					required
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2">lucide:user</FuseSvgIcon>
						}
					}}
				/>

				<TextField
					label="شرح آیتم"
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					fullWidth
					multiline
					rows={2}
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2 mt-2">lucide:align-left</FuseSvgIcon>
						}
					}}
				/>

				<Box className="flex gap-3">
					<TextField
						label="تعداد"
						type="number"
						value={quantity}
						onChange={(e) => setQuantity(Number(e.target.value))}
						fullWidth
						slotProps={{
							input: {
								startAdornment: <FuseSvgIcon className="mr-2">lucide:hash</FuseSvgIcon>
							}
						}}
					/>
					<TextField
						label="قیمت واحد"
						type="number"
						value={unitPrice}
						onChange={(e) => setUnitPrice(Number(e.target.value))}
						fullWidth
						slotProps={{
							input: {
								startAdornment: <FuseSvgIcon className="mr-2">lucide:dollar-sign</FuseSvgIcon>
							}
						}}
					/>
				</Box>

				<Divider />

				<Box className="flex flex-col gap-2 rounded-lg bg-gray-50 p-4">
					<Box className="flex justify-between">
						<Typography color="text.secondary">جمع کل:</Typography>
						<Typography>{subtotal.toLocaleString()} تومان</Typography>
					</Box>
					<Box className="flex justify-between">
						<Typography color="text.secondary">مالیات (۹٪):</Typography>
						<Typography>{tax.toLocaleString()} تومان</Typography>
					</Box>
					<Divider />
					<Box className="flex justify-between">
						<Typography className="font-bold">مبلغ نهایی:</Typography>
						<Typography className="font-bold text-primary">
							{total.toLocaleString()} تومان
						</Typography>
					</Box>
				</Box>

				<Box className="mt-4 flex gap-3">
					<Button
						type="submit"
						variant="contained"
						color="secondary"
						fullWidth
						size="large"
						disabled={isPending || !customerName}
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

export default InvoiceForm;