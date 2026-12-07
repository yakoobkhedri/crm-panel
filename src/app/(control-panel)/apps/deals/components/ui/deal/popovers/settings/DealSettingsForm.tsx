import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Switch from '@mui/material/Switch';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import IconButton from '@mui/material/IconButton';
import { Controller, useForm } from 'react-hook-form';
import { useEffect, useMemo } from 'react';
import _ from 'lodash';
import { useDebounce, useDeepCompareEffect } from '@fuse/hooks';
import { PartialDeep } from 'type-fest';
import ListItemButton from '@mui/material/ListItemButton';
import useNavigate from '@fuse/hooks/useNavigate';
import { DealDeal } from '../../../../../api/types';
import useParams from '@fuse/hooks/useParams';
import { useGetDealDeal } from '../../../../../api/hooks/deals/useGetDealDeal';
import { useUpdateDealDeal } from '../../../../../api/hooks/deals/useUpdateDealDeal';
import { useDeleteDealDeal } from '../../../../../api/hooks/deals/useDeleteDealDeal';

type DealSettingsFormProps = {
	onClose: () => void;
};

/**
 * The Deal settings form component.
 */
function DealSettingsForm(props: DealSettingsFormProps) {
	const { onClose } = props;
	const navigate = useNavigate();
	const routeParams = useParams<{ DealId: string }>();
	const { DealId } = routeParams;

	const { data: Deal } = useGetDealDeal(DealId);
	const { mutate: updateDeal } = useUpdateDealDeal();
	const { mutateAsync: deleteDeal } = useDeleteDealDeal();

	const { watch, control, reset } = useForm({
		mode: 'onChange',
		defaultValues: Deal?.settings
	});

	const DealSettingsForm = watch();
	const DealSettings = useMemo(() => Deal?.settings, [Deal]);

	const updateDealData = useDebounce((data: PartialDeep<DealDeal>) => {
		updateDeal({ ...Deal, settings: { ...DealSettings, ...data.settings } });
	}, 600);

	useDeepCompareEffect(() => {
		if (_.isEmpty(DealSettingsForm) || !DealSettings) {
			return;
		}

		if (!_.isEqual(DealSettings, DealSettingsForm)) {
			updateDealData({ settings: DealSettingsForm });
		}
	}, [DealSettings, DealSettingsForm, updateDealData]);

	useEffect(() => {
		if (!DealSettings) {
			return;
		}

		reset(DealSettings);
	}, [DealSettings, reset]);

	if (_.isEmpty(DealSettingsForm)) {
		return null;
	}

	return (
		<div className="relative w-full">
			<IconButton
				className="absolute top-0 right-0 z-10 m-1"
				onClick={onClose}
				color="inherit"
				size="small"
			>
				<FuseSvgIcon>lucide:x</FuseSvgIcon>
			</IconButton>

			<List className="pt-8">
				<ListItem>
					<ListItemIcon>
						<FuseSvgIcon>lucide:image</FuseSvgIcon>
					</ListItemIcon>
					<ListItemText primary="Card Cover Images" />
					<Controller
						name="cardCoverImages"
						control={control}
						render={({ field: { onChange, value } }) => (
							<Switch
								onChange={(ev) => {
									onChange(ev.target.checked);
								}}
								checked={value}
							/>
						)}
					/>
				</ListItem>

				<Controller
					name="subscribed"
					control={control}
					render={({ field: { onChange, value } }) => (
						<ListItem>
							<ListItemIcon>
								<FuseSvgIcon>{value ? 'lucide:eye' : 'lucide:eye-off'}</FuseSvgIcon>
							</ListItemIcon>
							<ListItemText primary="Subscribe" />
							<Switch
								onChange={(ev) => {
									onChange(ev.target.checked);
								}}
								checked={value}
							/>
						</ListItem>
					)}
				/>

				<ListItemButton
					className="px-4"
					onClick={() => {
						deleteDeal(Deal?.id).then(() => {
							navigate(`/apps/Deal/Deals`);
						});
					}}
				>
					<ListItemIcon>
						<FuseSvgIcon>lucide:trash</FuseSvgIcon>
					</ListItemIcon>
					<ListItemText primary="Delete Deal" />
				</ListItemButton>
			</List>
		</div>
	);
}

export default DealSettingsForm;
