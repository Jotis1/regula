// The header of the site on a narrow screen: the `HeaderNav` of the package with its own menu, which carries the four sections
// with what each one has in its side navigation. It hydrates only on narrow screens (`client:media` in SiteHeader.astro),
// so on a wide one this code, with the whole navigation, does not load. The theme and the search stay in the bar.
import { AppIcon, HeaderNav } from "@jotis-me/react";
import { SiteSearch } from "../features/search/SiteSearch";
import { menuItems } from "../nav";
import { ThemeMenu } from "./ThemeMenu";

export function SiteHeaderMobile({ current }: { current: string }) {
	return (
		<HeaderNav
			variant="underline"
			className="lg:hidden"
			revealOnScrollUp
			brand={
				<a
					href="/"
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
			items={menuItems(current)}
			mobileActions
			actions={
				<>
					<ThemeMenu />
					<SiteSearch />
				</>
			}
			labels={{ nav: "Secciones" }}
		/>
	);
}
