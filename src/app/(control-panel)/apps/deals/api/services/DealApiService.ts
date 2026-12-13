import { api } from '@/utils/api';
import { Deal, DealMember, DealList, DealLabel, DealCard } from '../types';
import DealModel from '../models/DealModel';
import CardModel from '../models/CardModel';

export const DealApiService = {
	// Members API
	getMembers: async (): Promise<DealMember[]> => {
		return api.get('mock/deals/members').json();
	},

	createMember: async (member: DealMember): Promise<DealMember> => {
		return api.post('mock/deals/members', { json: member }).json();
	},

	getMember: async (memberId: string): Promise<DealMember> => {
		return api.get(`mock/deals/members/${memberId}`).json();
	},

	updateMember: async (member: DealMember): Promise<DealMember> => {
		return api.put(`mock/deals/members/${member.id}`, { json: member }).json();
	},

	deleteMember: async (memberId: string): Promise<void> => {
		await api.delete(`mock/deals/members/${memberId}`);
	},

	// Lists API
	getLists: async (dealId: string): Promise<DealList[]> => {
		return api.get('mock/deals/lists', { searchParams: { dealId } }).json();
	},

	createList: async (listItem: DealList): Promise<DealList> => {
		return api.post('mock/deals/lists', { json: listItem }).json();
	},

	getList: async (listId: string): Promise<DealList> => {
		return api.get(`mock/deals/lists/${listId}`).json();
	},

	updateList: async (list: DealList): Promise<DealList> => {
		return api.put(`mock/deals/lists/${list.id}`, { json: list }).json();
	},

	deleteList: async (listId: string): Promise<void> => {
		await api.delete(`mock/deals/lists/${listId}`);
	},

	// Labels API
	getLabels: async (dealId: string): Promise<DealLabel[]> => {
		return api.get('mock/deals/labels', { searchParams: { dealId } }).json();
	},

	createLabel: async (label: DealLabel & { dealId: string }): Promise<DealLabel> => {
		return api.post('mock/deals/labels', { json: label }).json();
	},

	getLabel: async (labelId: string): Promise<DealLabel> => {
		return api.get(`mock/deals/labels/${labelId}`).json();
	},

	updateLabel: async (label: DealLabel): Promise<DealLabel> => {
		return api.put(`mock/deals/labels/${label.id}`, { json: label }).json();
	},

	deleteLabel: async (labelId: string): Promise<void> => {
		await api.delete(`mock/deals/labels/${labelId}`);
	},

	// Cards API
	getCards: async (dealId: string): Promise<DealCard[]> => {
		return api.get('mock/deals/cards', { searchParams: { dealId } }).json();
	},

	createCard: async (card: DealCard): Promise<DealCard> => {
		return api.post('mock/deals/cards', { json: CardModel(card) }).json();
	},

	getCard: async (cardId: string): Promise<DealCard> => {
		return api.get(`mock/deals/cards/${cardId}`).json();
	},

	updateCard: async (card: DealCard): Promise<DealCard> => {
		return api.put(`mock/deals/cards/${card.id}`, { json: card }).json();
	},

	deleteCard: async (cardId: string): Promise<void> => {
		await api.delete(`mock/deals/cards/${cardId}`);
	},

	// Deals API
	getDealDeals: async (): Promise<Deal[]> => {
		return api.get('mock/deals/boards').json();
	},

	createDealDeal: async (deal: Deal): Promise<Deal> => {
		return api.post('mock/deals/boards', { json: DealModel(deal) }).json();
	},

	getDealDeal: async (dealId: string): Promise<Deal> => {
		return api.get(`mock/deals/boards/${dealId}`).json();
	},

	updateDealDeal: async (deal: Deal): Promise<Deal> => {
		return api.put(`mock/deals/boards/${deal.id}`, { json: deal }).json();
	},

	deleteDealDeal: async (dealId: string): Promise<void> => {
		await api.delete(`mock/deals/boards/${dealId}`);
	},

	updateDealOrder: async (deal: Deal): Promise<Deal> => {
		return api.put(`mock/deals/boards/${deal.id}`, { json: deal }).json();
	},
	getDealDealCards: async (DealId: string): Promise<DealCard[]> => {
		return api.get(`mock/deals/cards`, { searchParams: { DealId } }).json();
	},
	deleteDealDealCard: async (cardId: string): Promise<void> => {
		await api.delete(`mock/deals/cards/${cardId}`);
	},
	createDealDealCard: async (data: { DealId: string; listId: string; card: Partial<DealCard> }): Promise<DealCard> => {
		return api.post(`mock/deals/cards`, { json: data }).json();
	},
};

export default DealApiService;
