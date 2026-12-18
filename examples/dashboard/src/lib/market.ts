// Sample data for the dashboard. Replace it with your own: a load function, a socket, an API.

export interface Position {
	symbol: string;
	name: string;
	quantity: number;
	/** Average price paid. */
	cost: number;
	/** Last traded price. */
	last: number;
	/** Price at the previous close, for the day's change. */
	close: number;
}

export const WATCHLISTS = ['crypto', 'equities', 'fx'] as const;

export type Watchlist = (typeof WATCHLISTS)[number];

export interface Quote {
	symbol: string;
	last: number;
	close: number;
	/** Fraction digits the market quotes in. */
	decimals: number;
}

export const SIDES = ['Buy', 'Sell'] as const;
export const STATUSES = ['Filled', 'Open', 'Cancelled'] as const;

export type Side = (typeof SIDES)[number];
export type Status = (typeof STATUSES)[number];

export interface Trade {
	id: string;
	/** ISO date, 'YYYY-MM-DD', as every Sveltier date prop takes it. */
	date: string;
	symbol: string;
	side: Side;
	quantity: number;
	price: number;
	status: Status;
}

export const CASH = 18_420.55;

export const positions: Position[] = [
	{ symbol: 'AAPL', name: 'Apple', quantity: 120, cost: 182.4, last: 228.1, close: 226.9 },
	{ symbol: 'MSFT', name: 'Microsoft', quantity: 45, cost: 371.2, last: 441.6, close: 444.3 },
	{ symbol: 'NVDA', name: 'Nvidia', quantity: 80, cost: 96.5, last: 138.2, close: 134.7 },
	{ symbol: 'ASML', name: 'ASML Holding', quantity: 12, cost: 702.0, last: 688.4, close: 693.1 },
	{ symbol: 'BTC', name: 'Bitcoin', quantity: 0.85, cost: 41_250, last: 67_310, close: 66_120 },
	{ symbol: 'ETH', name: 'Ethereum', quantity: 6.2, cost: 2_310, last: 3_412, close: 3_455 },
	{
		symbol: 'VWRA',
		name: 'FTSE All-World ETF',
		quantity: 300,
		cost: 108.3,
		last: 131.9,
		close: 131.4
	}
];

export const quotes: Record<Watchlist, Quote[]> = {
	crypto: [
		{ symbol: 'BTC/USD', last: 67_310, close: 66_120, decimals: 0 },
		{ symbol: 'ETH/USD', last: 3_412, close: 3_455, decimals: 1 },
		{ symbol: 'SOL/USD', last: 162.4, close: 158.9, decimals: 2 },
		{ symbol: 'ADA/USD', last: 0.4512, close: 0.4488, decimals: 4 }
	],
	equities: [
		{ symbol: 'AAPL', last: 228.1, close: 226.9, decimals: 2 },
		{ symbol: 'AMZN', last: 186.3, close: 187.9, decimals: 2 },
		{ symbol: 'GOOGL', last: 171.5, close: 169.8, decimals: 2 },
		{ symbol: 'TSLA', last: 251.7, close: 246.2, decimals: 2 }
	],
	fx: [
		{ symbol: 'EUR/USD', last: 1.0842, close: 1.0861, decimals: 4 },
		{ symbol: 'GBP/USD', last: 1.2718, close: 1.2695, decimals: 4 },
		{ symbol: 'USD/JPY', last: 151.42, close: 150.88, decimals: 2 },
		{ symbol: 'AUD/USD', last: 0.6611, close: 0.6634, decimals: 4 }
	]
};

const SYMBOLS = ['AAPL', 'MSFT', 'NVDA', 'ASML', 'BTC', 'ETH', 'VWRA', 'TSLA'];

/** Thirty-six trades over the last weeks, newest first, the same on every load. */
export const trades: Trade[] = Array.from({ length: 36 }, (_, i) => {
	const symbol = SYMBOLS[(i * 5) % SYMBOLS.length]!;
	const day = new Date(Date.UTC(2026, 11, 18 - Math.floor(i * 0.8)));
	const base = positions.find((p) => p.symbol === symbol)?.last ?? 240;
	return {
		id: `T-${4180 - i}`,
		date: day.toISOString().slice(0, 10),
		symbol,
		side: i % 3 === 0 ? 'Sell' : 'Buy',
		quantity: symbol === 'BTC' ? 0.05 * (1 + (i % 4)) : 5 * (1 + (i % 6)),
		price: Math.round(base * (1 + (((i * 7) % 11) - 5) / 100) * 100) / 100,
		status: i < 2 ? 'Open' : i % 9 === 4 ? 'Cancelled' : 'Filled'
	};
});

/** A price a small random step away, as a market moves between two updates. */
export function step(price: number, decimals = 2): number {
	const factor = 10 ** decimals;
	const moved = price * (1 + (Math.random() - 0.5) * 0.002);
	return Math.round(moved * factor) / factor;
}
