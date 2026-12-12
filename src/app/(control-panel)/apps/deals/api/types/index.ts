export type DealMember = {
	id: string;
	name: string;
	avatar?: string;
};

export type DealLabel = {
	id: string;
	title: string;
	color?: string;
};

export type DealList = {
	id: string;
	title: string;
	dealId: string;
	cardIds: string[];
};

export type DealCard = {
	id: string;
	title: string;
	description?: string;
	listId: string;
	memberIds?: string[];
	labelIds?: string[];
	dueDate?: string;
	checklists?: DealChecklist[];
	attachments?: DealAttachment[];
	comments?: DealComment[];
	activities?: DealActivity[];
};

export type DealChecklist = {
	id: string;
	name: string;
	checkItems: DealCheckItem[];
};

export type DealCheckItem = {
	id: string;
	name: string;
	checked: boolean;
};

export type DealAttachment = {
	id: string;
	name: string;
	src: string;
	preview?: string;
	type: string;
	size?: number;
};

export type DealComment = {
	id: string;
	message: string;
	time: string;
	author: DealMember;
};

export type DealActivity = {
	id: string;
	message: string;
	time: string;
	author?: DealMember;
};

export type Deal = {
	id: string;
	title: string;
	description?: string;
	listIds: string[];
	memberIds?: string[];
	labelIds?: string[];
	lists?: DealList[];
	members?: DealMember[];
	labels?: DealLabel[];
};

export type GroupedDeals = {
	group: string;
	children?: Deal[];
};

export type AccumulatorType = Record<string, GroupedDeals>;
