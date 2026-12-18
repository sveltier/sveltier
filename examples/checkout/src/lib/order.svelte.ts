// The order being paid for, shared by the page and the summary through a context.
// Sample data: replace it with your cart, from a load function or an API.
import { createContext } from 'svelte';

export interface Product {
	id: string;
	name: string;
	/** Colour, size or material, under the name. */
	detail: string;
	/** Unit price in euros, VAT included. */
	price: number;
	/** How many turns the thumbnail's guilloche rosette has, so each product looks its own. */
	turns: number;
}

export interface Line {
	product: Product;
	quantity: number;
}

export const CURRENCY = 'EUR';
/** The VAT rate included in every price. */
export const VAT = 0.2;
/** The code that takes 10% off, for trying the promo field. */
export const PROMO = { code: 'WELCOME10', rate: 0.1 };

export const DELIVERY = [
	{ value: 'standard', label: 'Standard', hint: '3 to 5 working days', price: 6, freeFrom: 150 },
	{
		value: 'express',
		label: 'Express',
		hint: 'Next working day if ordered before 2 pm',
		price: 14
	},
	{ value: 'pickup', label: 'Collect at the atelier', hint: 'Ready in two days', price: 0 }
] as const;

export type DeliveryMethod = (typeof DELIVERY)[number]['value'];

const products: Product[] = [
	{ id: 'p1', name: 'Tote in grained leather', detail: 'Bordeaux', price: 420, turns: 9 },
	{ id: 'p2', name: 'Silk twill scarf', detail: 'Ink, 90 × 90 cm', price: 145, turns: 14 },
	{ id: 'p3', name: 'Cashmere gloves', detail: 'Ivory, size 7', price: 95, turns: 6 }
];

const cents = (value: number) => Math.round(value * 100) / 100;

export class Order {
	lines = $state<Line[]>(products.map((product) => ({ product, quantity: 1 })));
	delivery = $state<DeliveryMethod>('standard');
	/** The promo code applied, if any. */
	promo = $state<string | null>(null);

	get subtotal(): number {
		return cents(this.lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0));
	}
	get discount(): number {
		return this.promo ? cents(this.subtotal * PROMO.rate) : 0;
	}
	get shipping(): number {
		const method = DELIVERY.find((d) => d.value === this.delivery);
		if (!method) return 0;
		return 'freeFrom' in method && this.subtotal >= method.freeFrom ? 0 : method.price;
	}
	get total(): number {
		return cents(this.subtotal - this.discount + this.shipping);
	}
	/** The VAT inside the total, shown for the record. */
	get vat(): number {
		return cents(this.total - this.total / (1 + VAT));
	}

	/** Takes a line out and returns a function that puts it back where it was. */
	remove(id: string): () => void {
		const index = this.lines.findIndex((line) => line.product.id === id);
		const line = this.lines[index];
		this.lines = this.lines.toSpliced(index, 1);
		return () => (this.lines = this.lines.toSpliced(index, 0, line));
	}

	/** Applies a promo code; false when it is not one. */
	apply(code: string): boolean {
		if (code.trim().toUpperCase() !== PROMO.code) return false;
		this.promo = PROMO.code;
		return true;
	}
}

export const [getOrder, setOrder] = createContext<Order>();
