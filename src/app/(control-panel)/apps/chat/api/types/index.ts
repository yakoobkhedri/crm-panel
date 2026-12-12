export type Message = {
	id: string;
	senderId: string;
	senderName: string;
	text: string;
	timestamp: string;
	isMine: boolean;
};

export type Conversation = {
	id: string;
	customerName: string;
	customerAvatar?: string;
	lastMessage: string;
	lastMessageTime: string;
	unread: number;
};
