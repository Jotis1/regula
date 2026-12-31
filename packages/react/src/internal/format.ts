// Formats of the guide: Spanish from Spain, `1.284,50 €`, `29 oct 2026`.

const LOCALE = "es-ES";

// In es-ES, Intl does not group four-digit numbers (1284,50); the guide asks for 1.284,50.
const number = (options: Intl.NumberFormatOptions, locale = LOCALE) =>
	new Intl.NumberFormat(locale, { useGrouping: "always", ...options } as Intl.NumberFormatOptions);

/** `1284.5` → `1.284,50 €`. */
export function formatCurrency(value: number, currency = "EUR", locale = LOCALE): string {
	return number({ style: "currency", currency }, locale).format(value);
}

/** `1284.5` → `1.284,5`; with `decimals` it fixes the decimals. */
export function formatNumber(value: number, decimals?: number, locale = LOCALE): string {
	return number(
		decimals === undefined ? {} : { minimumFractionDigits: decimals, maximumFractionDigits: decimals },
		locale,
	).format(value);
}

/** Money in its currency. The code comes from the platform: one that does not exist leaves the bare figure. */
export function streamMoney(amount: number, currency = "EUR", locale?: string): string {
	try {
		return formatCurrency(amount, currency, locale);
	} catch {
		return formatNumber(amount, undefined, locale);
	}
}

/** `0.08` → `8 %`. */
export function formatPercent(value: number, decimals = 0): string {
	return number({ style: "percent", maximumFractionDigits: decimals }).format(value);
}

/** What goes after the figure of a percentage: a hard space and `%` in Spanish, only `%` in English. */
export const percentSign = (locale = LOCALE) =>
	number({ style: "percent" }, locale).format(0).replace("0", "");

/** `new Date(2026, 9, 29)` → `29 oct 2026`. */
export function formatDate(date: Date, locale = LOCALE): string {
	return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(date);
}

/** Name of the month with a capital initial: `Octubre 2026`. */
export function formatMonth(date: Date, locale = LOCALE): string {
	const s = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" })
		.format(date)
		.replace(" de ", " ");
	return s.charAt(0).toUpperCase() + s.slice(1);
}

/** `204800` → `200 KB`. */
export function formatBytes(bytes: number, locale = LOCALE): string {
	if (bytes < 1024) return `${bytes} B`;
	const units = ["KB", "MB", "GB"];
	let v = bytes / 1024;
	let i = 0;
	// Compares the rounded value, so 1.048.575 bytes is "1 MB" and not "1.024 KB"
	while (Math.round(v * 10) / 10 >= 1024 && i < units.length - 1) {
		v /= 1024;
		i++;
	}
	return `${number({}, locale).format(Math.round(v * 10) / 10)} ${units[i]}`;
}
