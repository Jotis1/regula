// What Autocomplete knows about email addresses. It never decides that one is wrong: it only offers another.

/** The usual email domains, the most used first: that is the order in which they are suggested. */
export const EMAIL_DOMAINS = [
	"gmail.com",
	"hotmail.com",
	"outlook.com",
	"yahoo.com",
	"icloud.com",
	"hotmail.es",
	"outlook.es",
	"yahoo.es",
	"live.com",
	"proton.me",
	"protonmail.com",
	"gmx.com",
	"gmx.es",
	"mail.com",
	"msn.com",
	"me.com",
	"aol.com",
	"telefonica.net",
	"movistar.es",
	"ono.com",
];

// Real domains that look like a typo of another
const ALSO_REAL = ["ymail.com", "email.com", "googlemail.com", "rocketmail.com", "mac.com", "pm.me"];
/** These have one domain per country: yahoo.fr is no typo of yahoo.es. The endings of a slip of «.com» stay out. */
const PER_COUNTRY = /^(yahoo|hotmail|live|outlook|gmx|msn)\.(?!(?:co|cm|om)$)[a-z]{2,3}(\.[a-z]{2})?$/;

/** Letters to add, take out, change or swap to go from one text to the other. */
function distance(a: string, b: string): number {
	const d = Array.from({ length: a.length + 1 }, (_, i) =>
		Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
	);
	const at = (i: number, j: number) => d[i]?.[j] as number;
	for (let i = 1; i <= a.length; i++)
		for (let j = 1; j <= b.length; j++) {
			let min = Math.min(
				at(i - 1, j) + 1,
				at(i, j - 1) + 1,
				at(i - 1, j - 1) + (a[i - 1] === b[j - 1] ? 0 : 1),
			);
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
				min = Math.min(min, at(i - 2, j - 2) + 1);
			(d[i] as number[])[j] = min;
		}
	return at(a.length, b.length);
}

const split = (email: string) => {
	const i = email.lastIndexOf("@");
	return i > 0 ? { local: email.slice(0, i), domain: email.slice(i + 1).toLowerCase() } : null;
};

/** The addresses that go on from what is written: `ana@gm` gives `ana@gmail.com`. Nothing before the at sign. */
export function completeEmail(text: string, domains: readonly string[]): string[] {
	const parts = split(text);
	if (!parts) return [];
	return domains
		.filter((d) => d.startsWith(parts.domain) && d !== parts.domain)
		.slice(0, 5)
		.map((d) => `${parts.local}@${d}`);
}

/** The address the person may have meant, if the domain is very close to a known one and is not one itself. */
export function meantEmail(text: string, domains: readonly string[]): string | null {
	const parts = split(text.trim());
	if (!parts?.domain) return null;
	const { local, domain } = parts;
	if (domains.includes(domain) || EMAIL_DOMAINS.includes(domain)) return null;
	if (ALSO_REAL.includes(domain) || PER_COUNTRY.test(domain)) return null;
	const whole = domain.includes(".");
	let best: string | null = null;
	let least = Number.POSITIVE_INFINITY;
	for (const known of domains) {
		// The shorter the domain, the more real ones are one letter away: under eight letters, none is offered
		const limit = known.length > 8 ? 2 : known.length === 8 ? 1 : 0;
		// Without an ending yet («gmai»), only the name is compared
		const far = distance(domain, whole ? known : (known.split(".")[0] as string));
		if (far <= (whole ? limit : Math.min(limit, 1)) && far < least) {
			least = far;
			best = known;
		}
	}
	return best && `${local}@${best}`;
}
