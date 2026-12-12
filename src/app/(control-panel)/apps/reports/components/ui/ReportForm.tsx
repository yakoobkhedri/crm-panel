import { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { useCreateReport } from '../../api/hooks/useCreateReport';

type ReportFormProps = {
	onClose: () => void;
	onSuccess: () => void;
};

const reportTypes = [
	{ value: 'sales', label: 'فروش', icon: 'lucide:trending-up' },
	{ value: 'customers', label: 'مشتریان', icon: 'lucide:users' },
	{ value: 'deals', label: 'معاملات', icon: 'lucide:handshake' },
	{ value: 'tasks', label: 'کارها', icon: 'lucide:check-square' }
];

function ReportForm({ onClose, onSuccess }: ReportFormProps) {
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [type, setType] = useState('sales');
	const [value, setValue] = useState(0);
	const { mutate: createReport, isPending } = useCreateReport();

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		createReport(
			{
				title,
				description,
				type: type as 'sales' | 'customers' | 'deals' | 'tasks',
				value,
				date: new Date().toISOString(),
				createdBy: 'کاربر'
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
					label="عنوان گزارش"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					fullWidth
					required
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2">lucide:file-text</FuseSvgIcon>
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
					label="نوع گزارش"
					value={type}
					onChange={(e) => setType(e.target.value)}
					fullWidth
					select
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2">lucide:tag</FuseSvgIcon>
						}
					}}
				>
					{reportTypes.map((option) => (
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
					label="مقدار"
					type="number"
					value={value}
					onChange={(e) => setValue(Number(e.target.value))}
					fullWidth
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2">lucide:dollar-sign</FuseSvgIcon>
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
						disabled={isPending || !title}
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

export default ReportForm;
