import _ from 'lodash';
import { PartialDeep } from 'type-fest';
import { Message } from '../types';

const MessageModel = (data: PartialDeep<Message>): Message =>
	_.defaults(data || {}, {
		id: _.uniqueId(),
		senderId: '',
		senderName: '',
		text: '',
		timestamp: new Date().toISOString(),
		isMine: false
	});

export default MessageModel;
