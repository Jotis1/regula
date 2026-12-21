// VerificationCodeInput fluido: un código de 6 dígitos cabe en 280 px sin desbordar, con casillas cuadradas y la cifra
// entera dentro; con sitio de sobra, y también centrado en una columna, cada casilla mide lo de su tamaño.
import { expect, test } from "./fixtures";

test.use({ viewport: { width: 1000, height: 900 } });

interface Measure {
	overflows: boolean;
	cells: { width: number; height: number; digitFits: boolean }[];
}

async function measure(page: import("@playwright/test").Page, name: string): Promise<Measure> {
	return page.locator(`[data-case="${name}"]`).evaluate((root) => {
		const group = root.querySelector("fieldset") as HTMLElement;
		const box = root.getBoundingClientRect();
		const inputs = [...root.querySelectorAll<HTMLInputElement>("input:not([type=hidden])")];
		return {
			overflows:
				group.scrollWidth > group.clientWidth + 1 ||
				inputs.some((input) => input.getBoundingClientRect().right > box.right + 0.5),
			cells: inputs.map((input) => {
				const r = input.getBoundingClientRect();
				// The digit fits when its glyph is no wider or taller than the box, and nothing is scrolled
				const size = Number.parseFloat(getComputedStyle(input).fontSize);
				return {
					width: r.width,
					height: r.height,
					digitFits: size <= r.height * 0.8 && input.scrollWidth <= input.clientWidth + 1,
				};
			}),
		};
	});
}

for (const name of ["narrow", "narrow-sm", "narrow-lg"]) {
	test(`en 280 px (${name}) las seis casillas caben, cuadradas y con la cifra dentro`, async ({ page }) => {
		await page.goto("/visual/verification-code-fluid/");
		const m = await measure(page, name);
		expect(m.overflows).toBe(false);
		expect(m.cells).toHaveLength(6);
		for (const cell of m.cells) {
			expect(Math.abs(cell.width - cell.height)).toBeLessThanOrEqual(1);
			// The minimum touch target of WCAG 2.2 (2.5.8)
			expect(cell.width).toBeGreaterThanOrEqual(24);
			expect(cell.digitFits).toBe(true);
		}
	});
}

for (const name of ["wide", "centred"]) {
	test(`con sitio de sobra (${name}) cada casilla mide 80 px y la cifra 48 px`, async ({ page }) => {
		await page.goto("/visual/verification-code-fluid/");
		const m = await measure(page, name);
		expect(m.overflows).toBe(false);
		for (const cell of m.cells) {
			expect(cell.width).toBeCloseTo(80, 0);
			expect(cell.height).toBeCloseTo(80, 0);
		}
		const font = await page
			.locator(`[data-case="${name}"] input`)
			.first()
			.evaluate((input) => getComputedStyle(input).fontSize);
		expect(font).toBe("48px");
	});
}

test("el guion no hace la fila más alta que las casillas en 280 px", async ({ page }) => {
	await page.goto("/visual/verification-code-fluid/");
	const { row, cell } = await page.locator('[data-case="narrow"]').evaluate((root) => ({
		row: (root.querySelector("fieldset") as HTMLElement).getBoundingClientRect().height,
		cell: (root.querySelector("input") as HTMLElement).getBoundingClientRect().height,
	}));
	expect(row).toBeLessThanOrEqual(cell + 1);
});
