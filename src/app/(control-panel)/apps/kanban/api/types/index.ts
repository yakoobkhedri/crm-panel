export type KanbanCard = {
	id: string;
	title: string;
	description?: string;
	assignee?: string;
	priority: 'low' | 'medium' | 'high';
	dueDate?: string;
	tags?: string[];
};

export type KanbanList = {
	id: string;
	title: string;
	color: string;
	cards: KanbanCard[];
};

export type KanbanBoard = {
	id: string;
	title: string;
	lists: KanbanList[];
};
