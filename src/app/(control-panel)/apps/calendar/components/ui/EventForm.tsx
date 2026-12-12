import { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { useCreateEvent } from '../../api/hooks/useCreateEvent';

type EventFormProps = {
	onClose: () => void;
	onSuccess: () => void;
};

const eventTypes = [
	{ value: 'meeting', label: 'جلسه', icon: 'lucide:users', color: '#2196f3' },
	{ value: 'call', label: 'تماس', icon: 'lucide:phone', color: '#4caf50' },
	{ value: 'reminder', label: 'یادآوری', icon: 'lucide:bell', color: '#ff9800' },
	{ value: 'task', label: 'کار', icon: 'lucide:check-square', color: '#9c27b0' }
];

function EventForm({ onClose, onSuccess }: EventFormProps) {
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [type, setType] = useState('meeting');
	const [start, setStart] = useState(new Date().toISOString().slice(0, 16));
	const [end, setEnd] = useState(new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16));
	const [location, setLocation] = useState('');
	const { mutate: createEvent, isPending } = useCreateEvent();

	const selectedType = eventTypes.find((t) => t.value === type) || eventTypes[0];

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		createEvent(
			{
				title,
				description,
				type: type as 'meeting' | 'call' | 'reminder' | 'task',
				start: new Date(start).toISOString(),
				end: new Date(end).toISOString(),
				customerId: '',
				customerName: '',
				location,
				color: selectedType.color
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
					label="عنوان"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					fullWidth
					required
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2">lucide:calendar</FuseSvgIcon>
						}
					}}
				/>

				<TextField
					label="توضیحات"
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					fullWidth
					multiline
					rows={2}
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mt-2 mr-2">lucide:align-left</FuseSvgIcon>
						}
					}}
				/>

				<TextField
					label="نوع رویداد"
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
					{eventTypes.map((option) => (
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

				<Box className="flex gap-3">
					<TextField
						label="شروع"
						type="datetime-local"
						value={start}
						onChange={(e) => setStart(e.target.value)}
						fullWidth
						slotProps={{
							inputLabel: { shrink: true }
						}}
					/>
					<TextField
						label="پایان"
						type="datetime-local"
						value={end}
						onChange={(e) => setEnd(e.target.value)}
						fullWidth
						slotProps={{
							inputLabel: { shrink: true }
						}}
					/>
				</Box>

				<TextField
					label="مکان"
					value={location}
					onChange={(e) => setLocation(e.target.value)}
					fullWidth
					slotProps={{
						input: {
							startAdornment: <FuseSvgIcon className="mr-2">lucide:map-pin</FuseSvgIcon>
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

export default EventForm;
