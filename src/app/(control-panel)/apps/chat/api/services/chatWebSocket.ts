import { Message } from '../types';

type MessageHandler = (message: Message) => void;

class ChatWebSocket {
	private handlers: MessageHandler[] = [];
	private connected = false;

	connect() {
		if (this.connected) return;
		this.connected = true;
		console.log('[Chat] WebSocket connected');
	}

	disconnect() {
		this.connected = false;
		console.log('[Chat] WebSocket disconnected');
	}

	onMessage(handler: MessageHandler) {
		this.handlers.push(handler);
		return () => {
			this.handlers = this.handlers.filter((h) => h !== handler);
		};
	}

	sendMessage(text: string) {
		if (!this.connected) {
			console.error('[Chat] WebSocket not connected');
			return;
		}

		// پیام خودم
		const myMessage: Message = {
			id: String(Date.now()),
			senderId: 'me',
			senderName: 'من',
			text,
			timestamp: new Date().toISOString(),
			isMine: true
		};

		this.handlers.forEach((h) => h(myMessage));

		// پاسخ خودکار بعد از ۱ ثانیه
		setTimeout(() => {
			const reply: Message = {
				id: String(Date.now() + 1),
				senderId: 'customer',
				senderName: 'علی رضایی',
				text: this.getAutoReply(text),
				timestamp: new Date().toISOString(),
				isMine: false
			};
			this.handlers.forEach((h) => h(reply));
		}, 1000);
	}

	private getAutoReply(text: string): string {
		const replies = [
			'باشه، متوجه شدم.',
			'می‌تونم بیشتر توضیح بدم؟',
			'ممنون از پیامتون.',
			'در اسرع وقت بررسی می‌کنم.',
			'سوال دیگه‌ای دارید؟'
		];
		return replies[Math.floor(Math.random() * replies.length)];
	}
}

export const chatWebSocket = new ChatWebSocket();