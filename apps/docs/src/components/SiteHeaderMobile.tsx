// The header of the site on a narrow screen: the `HeaderNav` of the package with its own menu, which carries the four sections
// with what each one has in its side navigation. It hydrates only on narrow screens (`client:media` in SiteHeader.astro),
// so on a wide one this code, with the whole navigation, does not load. The theme and the search stay in the bar.
import { AppIcon, HeaderNav } from "@jotis-me/react";
import { Globe01 } from "@untitledui/icons";
import { SiteSearch } from "../features/search/SiteSearch";
import { hrefIn, type Lang, otherLang } from "../lib/i18n";
import type { NavTexts } from "../lib/i18n/es/nav";
import type { ShellTexts } from "../lib/i18n/es/shell";
import { menuItems } from "../nav";
import { InLang } from "./InLang";
import { ThemeMenu } from "./ThemeMenu";

interface SiteHeaderMobileProps {
	/** Path of the current page, without its language. */
	current: string;
	lang: Lang;
	/** The name of the other language, for its link in the menu. */
	otherName: string;
	/** The names of the navigation, if they are not the Spanish ones, which come with it. */
	nav?: NavTexts;
	texts: Pick<ShellTexts, "sections" | "theme" | "search">;
}

export function SiteHeaderMobile({ current, lang, otherName, nav, texts }: SiteHeaderMobileProps) {
	const other = otherLang(lang);
	return (
		<InLang lang={lang}>
			<HeaderNav
				variant="underline"
				className="lg:hidden"
				revealOnScrollUp
				brand={
					<a
						href={hrefIn(lang, "/")}
						className="flex min-h-11 shrink-0 items-center gap-2 rounded-md tracking-[-0.02em] text-primary focus-visible:shadow-focus-ring focus-visible:outline-none"
					>
						<span aria-hidden="true" className="flex dark:hidden">
							<AppIcon app="regula" variant="light" size={24} tilde />
						</span>
						<span aria-hidden="true" className="hidden dark:flex">
							<AppIcon app="regula" size={24} tilde />
						</span>
						jotis.me
					</a>
				}
				items={[
					...menuItems(current, lang, nav),
					{
						label: (
							<span lang={other} data-lang={other}>
								{otherName}
							</span>
						),
						icon: Globe01,
						href: hrefIn(other, current),
					},
				]}
				mobileActions
				actions={
					<>
						<ThemeMenu texts={texts.theme} lang={lang} />
						<SiteSearch texts={texts.search} lang={lang} />
					</>
				}
				labels={{ nav: texts.sections }}
			/>
		</InLang>
	);
}
