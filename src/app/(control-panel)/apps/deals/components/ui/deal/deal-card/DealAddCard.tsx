import { Controller, useForm } from 'react-hook-form';
import Button from '@mui/material/Button';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import { MouseEvent, useEffect, useState } from 'react';
import _ from 'lodash';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateDealDealCard } from '../../../../api/hooks/cards/useCreateDealDealCard';
import { useUpdateDealDeal } from '../../../../api/hooks/deals/useUpdateDealDeal';
import { useGetDealDeal } from '../../../../api/hooks/deals/useGetDealDeal';
import Card from '@mui/material/Card';
const defaultValues = {
	title: ''
};

/**
 * Form Validation Schema
 */
const schema = z.object({
	title: z.string().nonempty('You must enter a title')
});

type FormType = z.infer<typeof schema>;

type DealAddCardProps = {
	DealId: string;
	listId: string;
	onCardAdded: () => void;
	className?: string;
};

/**
 * The Deal add card component.
 */
function DealAddCard(props: DealAddCardProps) {
	const { DealId, listId, onCardAdded, className } = props;
	const [formOpen, setFormOpen] = useState(false);

	const { data: Deal } = useGetDealDeal(DealId);
	const { mutate: updateDeal } = useUpdateDealDeal();
	const { mutateAsync: createCard } = useCreateDealDealCard();

	const { control, formState, handleSubmit, reset } = useForm<FormType>({
		mode: 'onChange',
		defaultValues,
		resolver: zodResolver(schema)
	});

	const { isValid, dirtyFields } = formState;

	useEffect(() => {
		if (!formOpen) {
			reset(defaultValues);
		}
	}, [formOpen, reset]);

	function handleOpenForm(ev: MouseEvent<HTMLButtonElement>) {
		ev.stopPropagation();
		setFormOpen(true);
	}

	function handleCloseForm() {
		setFormOpen(false);
	}

	function onSubmit(card: FormType) {
		createCard({ DealId, listId, card }).then((newCard) => {
			updateDeal({
				...Deal,
				lists: Deal.lists.map((list) =>
					list.id === listId
						? {
								...list,
								cards: [...list.cards, newCard.id]
							}
						: list
				)
			});
			onCardAdded();
		});

		handleCloseForm();
	}

	return (
		<Card
			className={`w-full rounded-lg border-1 ${className}`}
			square
			elevation={0}
		>
			{formOpen ? (
				<ClickAwayListener onClickAway={handleCloseForm}>
					<form
						// className="p-3"
						onSubmit={handleSubmit(onSubmit)}
					>
						<Controller
							name="title"
							control={control}
							render={({ field }) => (
								<TextField
									sx={{
										'& .MuiOutlinedInput-root': {
											paddingRight: '2px'
										}
									}}
									size="medium"
									required
									fullWidth
									variant="outlined"
									placeholder="Card title*"
									autoFocus
									slotProps={{
										input: {
											...field,
											endAdornment: (
												<InputAdornment
													className="flex min-h-full items-center"
													position="end"
												>
													<IconButton
														onClick={handleCloseForm}
														size="small"
													>
														<FuseSvgIcon>lucide:x</FuseSvgIcon>
													</IconButton>
													<Button
														className="mx-1 min-h-0 rounded-sm px-2 py-1"
														variant="contained"
														color="secondary"
														type="submit"
														disabled={_.isEmpty(dirtyFields) || !isValid}
													>
														Add
													</Button>
												</InputAdornment>
											)
										}
									}}
								/>
							)}
						/>
					</form>
				</ClickAwayListener>
			) : (
				<Button
					variant="contained"
					onClick={handleOpenForm}
					classes={{
						root: 'w-full rounded-lg p-4 justify-start'
					}}
					startIcon={<FuseSvgIcon>lucide:circle-plus</FuseSvgIcon>}
				>
					Add another card
				</Button>
			)}
		</Card>
	);
}

export default DealAddCard;
