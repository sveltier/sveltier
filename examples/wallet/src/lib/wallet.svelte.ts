// The wallet's state, shared by every page through a context set in the root layout.
// Sample data: replace it with your own, from a load function or an API.
import { createContext } from 'svelte';
import { today } from './dates.js';

export interface Contact {
	id: string;
	name: string;
	/** The handle money is sent to. */
	handle: string;
}

export interface Transaction {
	id: string;
	/** ISO date, 'YYYY-MM-DD', as every Sveltier date prop takes it. */
	date: string;
	title: string;
	category: string;
	/** Money in is positive, money out negative. */
	amount: number;
}

export const CURRENCY = 'EUR';

/** The card in this demo: a test number, never a real one. */
export const CARD = { holder: 'Alex Morgan', number: '4000123456784821', expires: '09/29' };

/** The PIN that confirms a payment in this demo. */
export const DEMO_PIN = '246810';

export const contacts: Contact[] = [
	{ id: 'c1', name: 'Amira Haddad', handle: '@amira' },
	{ id: 'c2', name: 'Jonas Becker', handle: '@jonasb' },
	{ id: 'c3', name: 'Lucía Fernández', handle: '@lucia.f' },
	{ id: 'c4', name: 'Minh Tran', handle: '@minh' },
	{ id: 'c5', name: 'Sofia Rossi', handle: '@sofia' }
];

const sample: Transaction[] = [
	{ id: 't9', date: '2026-12-18', title: 'Corner Bakery', category: 'Food', amount: -6.4 },
	{ id: 't8', date: '2026-12-18', title: 'Metro top-up', category: 'Transport', amount: -20 },
	{ id: 't7', date: '2026-12-17', title: 'Jonas Becker', category: 'Transfer', amount: 35 },
	{
		id: 't6',
		date: '2026-12-17',
		title: 'Northwind Market',
		category: 'Groceries',
		amount: -54.12
	},
	{ id: 't5', date: '2026-12-16', title: 'Streamly', category: 'Subscriptions', amount: -11.99 },
	{ id: 't4', date: '2026-12-15', title: 'Salary', category: 'Income', amount: 3120 },
	{ id: 't3', date: '2026-12-14', title: 'City Pharmacy', category: 'Health', amount: -18.3 },
	{ id: 't2', date: '2026-12-13', title: 'Amira Haddad', category: 'Transfer', amount: -42 },
	{ id: 't1', date: '2026-12-12', title: 'Harbor Cinema', category: 'Leisure', amount: -24 }
];

export class Wallet {
	balance = $state(2_486.35);
	transactions = $state<Transaction[]>(sample);
	/** Hides every figure, for a screen someone else can see. */
	hidden = $state(false);
	cardFrozen = $state(false);
	onlinePayments = $state(true);
	/** The card's monthly spending limit. */
	limit = $state(1_500);
	/** Puts the PIN pad's digits in a random order. */
	shufflePin = $state(false);
	notifyIncoming = $state(true);
	notifyCard = $state(true);
	#next = 10;

	/** Sends money: takes it off the balance and adds the payment to the list. */
	send(to: Contact, amount: number, note: string): Transaction {
		const payment: Transaction = {
			id: `t${this.#next++}`,
			date: today(),
			title: to.name,
			category: note || 'Transfer',
			amount: -amount
		};
		this.balance = Math.round((this.balance - amount) * 100) / 100;
		this.transactions = [payment, ...this.transactions];
		return payment;
	}

	/** Money out in the month of the latest transaction, transfers included. */
	get spentThisMonth(): number {
		const month = this.transactions[0]?.date.slice(0, 7);
		const out = this.transactions.filter((t) => t.amount < 0 && t.date.startsWith(month ?? ''));
		return -out.reduce((sum, t) => sum + t.amount, 0);
	}
}

export const [getWallet, setWallet] = createContext<Wallet>();
