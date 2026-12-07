import _ from 'lodash';
import { styled } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import Card from '@mui/material/Card';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import { Draggable } from '@hello-pangea/dnd';
import { AvatarGroup } from '@mui/material';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { MouseEvent } from 'react';
import FuseLoading from '@fuse/core/FuseLoading';
import DealCardLabel from './DealCardLabel';
import DealCardDueDate from './DealCardDueDate';
import DealCardCheckItems from './DealCardCheckItems';
import { DealCard } from '../../../../api/types';
import { useDealAppContext } from '../../../../contexts/DealAppContext/useDealAppContext';
import { useGetDealDeal } from '../../../../api/hooks/deals/useGetDealDeal';
import { useGetDealDealCards } from '../../../../api/hooks/cards/useGetDealDealCards';
import { useGetDealMembers } from '../../../../api/hooks/members/useGetDealMembers';

const StyledCard = styled(Card)(({ theme }) => ({
	'& ': {
		transitionProperty: 'box-shadow',
		transitionDuration: theme.transitions.duration.short,
		transitionTimingFunction: theme.transitions.easing.easeInOut
	}
}));

type DealCardProps = {
	cardId: string;
	index: number;
	DealId: string;
};

/**
 * The Deal card component.
 */
function DealCard(props: DealCardProps) {
	const { cardId, index, DealId } = props;
	const { openCardDialog } = useDealAppContext();

	const { data: Deal, isLoading: isDealLoading } = useGetDealDeal(DealId);
	const { data: cards, isLoading: isCardsLoading } = useGetDealDealCards(DealId);
	const { data: members, isLoading: isMembersLoading } = useGetDealMembers();

	const card = _.find(cards, { id: cardId });

	function handleCardClick(ev: MouseEvent<HTMLDivElement>, _card: DealCard) {
		ev.preventDefault();

		openCardDialog(_card);
	}

	if (isDealLoading || isCardsLoading || isMembersLoading) {
		return <FuseLoading />;
	}

	if (!card) {
		return null;
	}

	function getCommentsCount(_card: DealCard) {
		return _.sum(_card?.activities.map((x) => (x.type === 'comment' ? 1 : 0)));
	}

	const commentsCount = getCommentsCount(card);

	const cardCoverImage = _.find(card?.attachments, { id: card?.attachmentCoverId });

	return (
		<Draggable
			draggableId={cardId}
			index={index}
		>
			{(provided, snapshot) => (
				<div
					ref={provided.innerRef}
					{...provided.draggableProps}
					{...provided.dragHandleProps}
				>
					<StyledCard
						className={clsx(
							snapshot.isDragging ? 'shadow-lg' : 'shadow-sm',
							'w-full cursor-pointer rounded-lg border-1'
						)}
						onClick={(ev) => handleCardClick(ev, card)}
					>
						{Deal?.settings?.cardCoverImages && cardCoverImage && (
							<img
								className="block"
								src={cardCoverImage.src}
								alt="card cover"
							/>
						)}

						<div className="p-4 pb-0">
							{card.labels.length > 0 && (
								<div className="-mx-1 mb-2 flex flex-wrap">
									{card.labels.map((id) => (
										<DealCardLabel
											id={id}
											key={id}
										/>
									))}
								</div>
							)}

							<Typography className="mb-3 font-medium">{card?.title}</Typography>

							{(card.dueDate || card.checklists.length > 0) && (
								<div className="-mx-1 mb-3 flex items-center">
									<DealCardDueDate dueDate={card.dueDate} />

									<DealCardCheckItems card={card} />
								</div>
							)}
						</div>

						<div className="flex h-12 justify-between px-4">
							<div className="flex items-center gap-1.5">
								{card?.subscribed && (
									<FuseSvgIcon
										size={16}
										color="action"
									>
										lucide:eye
									</FuseSvgIcon>
								)}

								{card.description !== '' && (
									<FuseSvgIcon
										size={16}
										color="action"
									>
										lucide:file-text
									</FuseSvgIcon>
								)}

								{card.attachments && (
									<span className="flex items-center gap-0.5">
										<FuseSvgIcon
											size={16}
											color="action"
										>
											lucide:paperclip
										</FuseSvgIcon>
										<Typography color="text.secondary">{card.attachments.length}</Typography>
									</span>
								)}
								{commentsCount > 0 && (
									<span className="flex items-center gap-0.5">
										<FuseSvgIcon
											size={16}
											color="action"
										>
											lucide:message-square-text
										</FuseSvgIcon>

										<Typography color="text.secondary">{commentsCount}</Typography>
									</span>
								)}
							</div>

							<div className="flex items-center justify-end gap-3">
								{card.memberIds.length > 0 && (
									<div className="flex justify-start">
										<AvatarGroup
											max={3}
											classes={{ avatar: 'w-6 h-6 text-md' }}
										>
											{card.memberIds.map((id) => {
												const member = _.find(members, { id });
												return (
													<Tooltip
														title={member?.name}
														key={id}
													>
														<Avatar
															key={index}
															alt="member"
															src={member?.avatar}
														/>
													</Tooltip>
												);
											})}
										</AvatarGroup>
									</div>
								)}
							</div>
						</div>
					</StyledCard>
				</div>
			)}
		</Draggable>
	);
}

export default DealCard;
