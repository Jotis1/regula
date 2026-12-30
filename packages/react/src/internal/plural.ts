export interface PluralForms {
	/** Form for one (`"# voto"`); `#` is replaced with the number, formatted. */
	one: string;
	/** Form for the rest (`"# votos"`). */
	other: string;
	/** Form for big round numbers where the language has one (Spanish: `"# de votos"` for a million). */
	many?: string;
}

/** Picks the plural form with the language's rules (`Intl.PluralRules`) and puts in the number, with grouping. */
export function plural(locale: string, n: number, forms: PluralForms): string {
	const rule = new Intl.PluralRules(locale).select(n);
	const form = rule === "one" ? forms.one : rule === "many" ? (forms.many ?? forms.other) : forms.other;
	// es-ES does not group four-digit numbers by default (1284); the guide asks for 1.284
	const number = new Intl.NumberFormat(locale, {
		useGrouping: "always",
	} as unknown as Intl.NumberFormatOptions).format(n);
	return form.replace("#", number);
}

/** Counts that used to arrive already formatted as text ("1.284") still work: only the digits are read. */
export const toCount = (n: number | string) => (typeof n === "number" ? n : Number(n.replace(/\D/g, "")));
