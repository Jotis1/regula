const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** A hex color of three or six digits, with or without `#`, as `#rrggbb`. `undefined` if the text is not one. */
export function fullHex(text: string): string | undefined {
	const digits = HEX.exec(text.trim())?.[1]?.toLowerCase();
	if (!digits) return undefined;
	return `#${digits.length === 3 ? digits.replace(/./g, "$&$&") : digits}`;
}

/** The color of a text still being typed: three digits can be the start of six, so they wait. */
export const typedHex = (text: string) => (/[0-9a-f]{6}/i.test(text) ? fullHex(text) : undefined);
