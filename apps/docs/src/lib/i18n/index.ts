// The two languages of the site (spec docs-site, «La web en español y en inglés»): Spanish at the root and English
// under `/en/`, with the same addresses. One file of `src/pages/[...lang]/` paints both.

export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const otherLang = (lang: Lang): Lang => (lang === "es" ? "en" : "es");

/** The language of a page by its path: `/en/components/` is in English. */
export const langOf = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? "en" : "es");

/** The path without its language, which is how the navigation and the catalogue name a page: `/en/icons/` → `/icons/`. */
export const pathOf = (pathname: string): string => pathname.replace(/^\/en(?=\/|$)/, "") || "/";

/** A link of the site in a language. Links to other sites, to a file and to a part of the page stay as they are. */
export const hrefIn = (lang: Lang, href: string): string =>
	lang === "en" && /^\/(?!\/|en\/)[^.]*$/.test(href) ? `/en${href}` : href;

/** What `getStaticPaths` returns in a page of `[...lang]`: each of its paths, once in each language. */
export const inEveryLang = <P extends Record<string, unknown>, D = undefined>(
	paths: readonly { params: P; props?: D }[] = [{ params: {} as P }],
) =>
	LANGS.flatMap((lang) =>
		paths.map(({ params, props }) => ({
			params: { ...params, lang: lang === "es" ? undefined : lang },
			props: props as D,
		})),
	);

/** The language of a file of `[...lang]`, which is painted without an address to look at. */
export const langIn = (params: Record<string, string | undefined>): Lang =>
	params.lang === "en" ? "en" : "es";

/** Puts the values in the `{gaps}` of a text: `fill("{n} props", { n: 3 })`. */
export const fill = (text: string, values: Record<string, string | number>): string =>
	text.replace(/\{(\w+)\}/g, (gap, name: string) => String(values[name] ?? gap));
