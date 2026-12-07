'use client';

import { useEffect, useRef, useState } from 'react';
import FusePageSimple from '@fuse/core/FusePageSimple';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { useConversations } from '../../api/hooks/useConversations';
import { Message, Conversation } from '../../api/types';
import { chatWebSocket } from '../../api/services/chatWebSocket';

function ChatAppView() {
	const { data: conversations } = useConversations();
	const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
	const [messages, setMessages] = useState<Message[]>([]);
	const [inputText, setInputText] = useState('');
	const messagesEndRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		chatWebSocket.connect();
		const unsubscribe = chatWebSocket.onMessage((message) => {
			setMessages((prev) => [...prev, message]);
		});
		return () => {
			unsubscribe();
			chatWebSocket.disconnect();
		};
	}, []);

	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages]);

	const handleSend = () => {
		if (!inputText.trim()) return;
		chatWebSocket.sendMessage(inputText);
		setInputText('');
	};

	const handleSelectConversation = (conv: Conversation) => {
		setSelectedConversation(conv);
		setMessages([]);
	};

	return (
		<FusePageSimple
			header={
				<div className="px-6 py-4">
					<Typography className="text-3xl font-bold">چت</Typography>
					<Typography color="text.secondary">گفتگو با مشتریان</Typography>
				</div>
			}
			content={
				<div className="flex h-[calc(100vh-200px)] gap-4 p-6">
					{/* لیست مکالمات */}
					<Card className="w-80 overflow-y-auto">
						<CardHeader title="مکالمات" />
						<CardContent className="p-0">
							{conversations?.map((conv) => (
								<div
									key={conv.id}
									className={`flex cursor-pointer items-center gap-3 border-b p-4 hover:bg-gray-50 ${
										selectedConversation?.id === conv.id ? 'bg-blue-50' : ''
									}`}
									onClick={() => handleSelectConversation(conv)}
								>
									<Avatar>{conv.customerName[0]}</Avatar>
									<div className="flex-1">
										<div className="flex justify-between">
											<Typography className="font-bold">{conv.customerName}</Typography>
											{conv.unread > 0 && (
												<span className="rounded-full bg-blue-500 px-2 text-xs text-white">
													{conv.unread}
												</span>
											)}
										</div>
										<Typography
											color="text.secondary"
											className="truncate text-sm"
										>
											{conv.lastMessage}
										</Typography>
									</div>
								</div>
							))}
						</CardContent>
					</Card>

					{/* پنجره چت */}
					<Card className="flex flex-1 flex-col">
						{selectedConversation ? (
							<>
								<CardHeader
									avatar={<Avatar>{selectedConversation.customerName[0]}</Avatar>}
									title={selectedConversation.customerName}
									subheader="آنلاین"
								/>
								<CardContent className="flex-1 overflow-y-auto">
									{messages.map((msg) => (
										<div
											key={msg.id}
											className={`mb-3 flex ${msg.isMine ? 'justify-end' : 'justify-start'}`}
										>
											<div
												className={`max-w-xs rounded-lg px-4 py-2 ${
													msg.isMine
														? 'bg-blue-500 text-white'
														: 'bg-gray-100 text-gray-800'
												}`}
											>
												<Typography className="text-sm">{msg.text}</Typography>
												<Typography className="mt-1 text-xs opacity-70">
													{new Date(msg.timestamp).toLocaleTimeString('fa-IR', {
														hour: '2-digit',
														minute: '2-digit'
													})}
												</Typography>
											</div>
										</div>
									))}
									<div ref={messagesEndRef} />
								</CardContent>
								<div className="flex gap-2 border-t p-4">
									<TextField
										value={inputText}
										onChange={(e) => setInputText(e.target.value)}
										placeholder="پیام خود را بنویسید..."
										fullWidth
										onKeyPress={(e) => {
											if (e.key === 'Enter') handleSend();
										}}
									/>
									<IconButton
										color="primary"
										onClick={handleSend}
									>
										<FuseSvgIcon>lucide:send</FuseSvgIcon>
									</IconButton>
								</div>
							</>
						) : (
							<div className="flex flex-1 items-center justify-center">
								<Typography color="text.secondary">یه مکالمه انتخاب کنید</Typography>
							</div>
						)}
					</Card>
				</div>
			}
		/>
	);
}

export default ChatAppView;