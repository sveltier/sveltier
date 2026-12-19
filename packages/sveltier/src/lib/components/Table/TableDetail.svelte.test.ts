import { describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import TableDetailHarness, { SIGNALS } from '../../../tests/fixtures/TableDetailHarness.svelte';

const name = (symbol: string) => page.getByRole('button', { name: symbol, exact: true });
const row = (symbol: string) => name(symbol).element().closest('tr') as HTMLTableRowElement;
const cell = (symbol: string, index: number) => row(symbol).children[index] as HTMLElement;
const opened = () => page.getByTestId('open').element().textContent;
const details = () => [
	...document.querySelectorAll<HTMLTableCellElement>('.sv-table__detail-cell')
];
const detailAt = (index: number) => details()[index]!;

describe('Table rows with a detail', () => {
	it("makes the row's name a button that opens the detail right under the row", async () => {
		await render(TableDetailHarness, {});
		await expect.element(name('ETH')).toHaveAttribute('aria-expanded', 'false');
		expect(details()).toHaveLength(0);

		cell('ETH', 1).click();
		await expect.element(name('ETH')).toHaveAttribute('aria-expanded', 'true');
		const detail = detailAt(0);
		expect(name('ETH').element().getAttribute('aria-controls')).toBe(detail.id);
		expect(detail.closest('tr')!.previousElementSibling).toBe(row('ETH'));
		expect(detail.colSpan).toBe(3);
		expect(detail.textContent).toContain('Funding turned negative');
		expect(opened()).toBe('"s2"');

		cell('ETH', 1).click();
		await expect.element(name('ETH')).toHaveAttribute('aria-expanded', 'false');
		expect(details()).toHaveLength(0);
		expect(opened()).toBe('null');
	});

	it('opens one row at a time, or several with multiple', async () => {
		const { rerender } = await render(TableDetailHarness, {});
		await name('BTC').click();
		await name('SOL').click();
		await expect.element(name('SOL')).toHaveAttribute('aria-expanded', 'true');
		await expect.element(name('BTC')).toHaveAttribute('aria-expanded', 'false');
		expect(opened()).toBe('"s3"');

		await rerender({ multiple: true, expanded: [] });
		await name('BTC').click();
		await name('SOL').click();
		await expect.element(name('SOL')).toHaveAttribute('aria-expanded', 'true');
		await expect.element(name('BTC')).toHaveAttribute('aria-expanded', 'true');
		expect(opened()).toBe('["s1","s3"]');
		expect(details()).toHaveLength(2);
	});

	it('opens and closes from the keyboard', async () => {
		await render(TableDetailHarness, {});
		(name('ADA').element() as HTMLElement).focus();
		await userEvent.keyboard('{Enter}');
		await expect.element(name('ADA')).toHaveAttribute('aria-expanded', 'true');
		await userEvent.keyboard(' ');
		await expect.element(name('ADA')).toHaveAttribute('aria-expanded', 'false');
	});

	it("leaves the controls of a row's cells to themselves", async () => {
		await render(TableDetailHarness, {});
		await page.getByRole('button', { name: 'Mute BTC' }).click();
		expect(page.getByTestId('pressed').element().textContent).toBe('BTC');
		expect(details()).toHaveLength(0);
	});

	it('closes from inside the detail and gives the focus back to the row', async () => {
		await render(TableDetailHarness, { expanded: 's2' });
		await page.getByRole('button', { name: 'Done' }).click();
		await expect.element(name('ETH')).toHaveAttribute('aria-expanded', 'false');
		await expect.element(name('ETH')).toHaveFocus();
		expect(opened()).toBe('null');
	});

	it('keeps the row open as the table sorts and as fresh copies replace the items', async () => {
		const { rerender } = await render(TableDetailHarness, { expanded: 's2' });
		await page.getByRole('button', { name: 'Price', exact: true }).click();
		await expect.element(name('ETH')).toHaveAttribute('aria-expanded', 'true');
		expect(detailAt(0).closest('tr')!.previousElementSibling).toBe(row('ETH'));

		await rerender({ items: SIGNALS.map((signal) => ({ ...signal, price: signal.price + 1 })) });
		await expect.element(name('ETH')).toHaveAttribute('aria-expanded', 'true');
		expect(details()).toHaveLength(1);
	});

	it('scrolls the detail it opens into view, but not one open from the start', async () => {
		await render(TableDetailHarness, { maxBlockSize: '7rem', expanded: 's1' });
		const box = page.getByTestId('table').element() as HTMLElement;
		expect(box.scrollTop).toBe(0);

		(name('ADA').element() as HTMLElement).scrollIntoView({ block: 'nearest' });
		await name('ADA').click();
		await expect.element(name('ADA')).toHaveAttribute('aria-expanded', 'true');
		await vi.waitFor(() => {
			const detail = detailAt(0).getBoundingClientRect();
			expect(detail.bottom).toBeLessThanOrEqual(box.getBoundingClientRect().bottom + 1);
		});
	});

	it('paints the open row in the table colour and its detail on a raised surface', async () => {
		await render(TableDetailHarness, { expanded: 's1' });
		expect(getComputedStyle(cell('BTC', 1)).backgroundImage).toContain('gradient');
		expect(getComputedStyle(cell('ETH', 1)).backgroundImage).toBe('none');
		const detailRow = detailAt(0).closest('tr')!;
		expect(getComputedStyle(detailRow).backgroundColor).not.toBe(
			getComputedStyle(row('ETH')).backgroundColor
		);
	});

	it('shows the detail as a block under its row in a stacked table', async () => {
		await render(TableDetailHarness, { stack: 'sm', width: '360px', expanded: 's3' });
		const block = row('SOL').getBoundingClientRect();
		const detailRow = detailAt(0).closest('tr')!.getBoundingClientRect();
		expect(detailRow.top).toBeGreaterThanOrEqual(block.bottom - 1);
		expect(detailRow.width).toBeCloseTo(block.width, 0);
		await expect.element(page.getByRole('cell', { name: /Volume doubled/ })).toBeVisible();
	});

	it('warns in development about a detail with onrowclick, and one without itemKey', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		await render(TableDetailHarness, { onrowclick: () => {}, itemKey: undefined });
		const messages = warn.mock.calls.map(([message]) => String(message));
		expect(messages.some((message) => message.includes('[sveltier SV4013]'))).toBe(true);
		expect(messages.some((message) => message.includes('[sveltier SV4014]'))).toBe(true);
		warn.mockRestore();
	});
});
