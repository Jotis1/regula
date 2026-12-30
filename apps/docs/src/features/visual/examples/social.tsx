// Preview of SocialButton, SocialButtonGroup and AppStoreBadge. It goes in its own file: only these pages load the
// logos (`@jotis-me/assets/logos`).

import {
	SocialAppleLogo,
	SocialAppleLogoGray,
	SocialDribbbleLogo,
	SocialDribbbleLogoGray,
	SocialFacebookLogo,
	SocialFacebookLogoGray,
	SocialFigmaLogo,
	SocialFigmaLogoGray,
	SocialGoogleLogo,
	SocialGoogleLogoGray,
	SocialXLogoGray,
	StoreAppGalleryLogo,
	StoreAppGalleryOutlineLogo,
	StoreAppStoreLogo,
	StoreAppStoreOutlineLogo,
	StoreGalaxyStoreLogo,
	StoreGalaxyStoreOutlineLogo,
	StoreGooglePlayLogo,
	StoreGooglePlayOutlineLogo,
	StoreMacAppStoreLogo,
	StoreMacAppStoreOutlineLogo,
} from "@jotis-me/assets/logos";
import {
	type AppStore,
	AppStoreBadge,
	SocialButton,
	SocialButtonGroup,
	type SocialButtonVariant,
	type SocialProvider,
} from "@jotis-me/react";
import type { ReactNode } from "react";
import { row, stack } from "./actions";

/**
 * The logo of each network by theme: in `brand`, the gray ones (they come out white) except Google and Figma; in
 * `color`, the colour ones, except Apple and X, which take the colour of the text and so are seen in dark; in `gray`,
 * the gray ones.
 */
export const SOCIAL_LOGOS: Record<SocialProvider, Record<SocialButtonVariant, ReactNode>> = {
	google: { brand: <SocialGoogleLogo />, color: <SocialGoogleLogo />, gray: <SocialGoogleLogoGray /> },
	facebook: {
		brand: <SocialFacebookLogoGray />,
		color: <SocialFacebookLogo />,
		gray: <SocialFacebookLogoGray />,
	},
	apple: { brand: <SocialAppleLogoGray />, color: <SocialAppleLogoGray />, gray: <SocialAppleLogoGray /> },
	x: { brand: <SocialXLogoGray />, color: <SocialXLogoGray />, gray: <SocialXLogoGray /> },
	figma: { brand: <SocialFigmaLogo />, color: <SocialFigmaLogo />, gray: <SocialFigmaLogoGray /> },
	dribbble: {
		brand: <SocialDribbbleLogoGray />,
		color: <SocialDribbbleLogo />,
		gray: <SocialDribbbleLogoGray />,
	},
};
// SocialAppleLogo (black) exists, but in dark it would not be seen: that is why Apple always goes with the gray one
void SocialAppleLogo;

const providers: SocialProvider[] = ["google", "facebook", "apple", "x", "figma", "dribbble"];
const themes: SocialButtonVariant[] = ["brand", "color", "gray"];

/** The six networks in the three themes, with text and logo only; below, `lg`. */
export function SocialButtonExample() {
	return (
		<div className={stack}>
			{themes.map((theme) => (
				<div key={theme} className={row}>
					{providers.map((p) => (
						<SocialButton key={p} provider={p} variant={theme} logo={SOCIAL_LOGOS[p][theme]} />
					))}
					{providers.map((p) => (
						<SocialButton
							key={`${p}-i`}
							provider={p}
							variant={theme}
							iconOnly
							logo={SOCIAL_LOGOS[p][theme]}
						/>
					))}
				</div>
			))}
			<div className={row}>
				<SocialButton provider="google" variant="color" size="lg" logo={SOCIAL_LOGOS.google.color} />
				<SocialButton provider="apple" size="lg" logo={SOCIAL_LOGOS.apple.brand} />
				<SocialButton
					provider="google"
					variant="color"
					size="lg"
					loading
					logo={SOCIAL_LOGOS.google.color}
				/>
				<SocialButton provider="dribbble" size="lg" iconOnly logo={SOCIAL_LOGOS.dribbble.brand} />
			</div>
		</div>
	);
}

/** In a column and in a row, in the three themes, like the Figma. */
export function SocialButtonGroupExample() {
	const trio: SocialProvider[] = ["google", "facebook", "apple"];
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-8">
			{themes.map((theme) => (
				<div key={theme} className={stack}>
					<SocialButtonGroup label="Entrar con">
						{trio.map((p) => (
							<SocialButton
								key={p}
								provider={p}
								variant={theme}
								logo={SOCIAL_LOGOS[p][theme]}
							/>
						))}
					</SocialButtonGroup>
					<SocialButtonGroup layout="row" label="Entrar con">
						{trio.map((p) => (
							<SocialButton
								key={p}
								provider={p}
								variant={theme}
								iconOnly
								logo={SOCIAL_LOGOS[p][theme]}
							/>
						))}
					</SocialButtonGroup>
				</div>
			))}
		</div>
	);
}

const STORE_BADGES: Record<AppStore, [ReactNode, ReactNode]> = {
	"google-play": [<StoreGooglePlayLogo key="f" />, <StoreGooglePlayOutlineLogo key="o" />],
	"app-store": [<StoreAppStoreLogo key="f" />, <StoreAppStoreOutlineLogo key="o" />],
	"mac-app-store": [<StoreMacAppStoreLogo key="f" />, <StoreMacAppStoreOutlineLogo key="o" />],
	"galaxy-store": [<StoreGalaxyStoreLogo key="f" />, <StoreGalaxyStoreOutlineLogo key="o" />],
	"app-gallery": [<StoreAppGalleryLogo key="f" />, <StoreAppGalleryOutlineLogo key="o" />],
};

/** The five stores, filled and outlined; below, `lg`. */
export function AppStoreBadgeExample() {
	const stores = Object.keys(STORE_BADGES) as AppStore[];
	return (
		<div className={stack}>
			{[0, 1].map((style) => (
				<div key={style} className={row}>
					{stores.map((s) => (
						<AppStoreBadge key={s} store={s} href="#" logo={STORE_BADGES[s][style]} />
					))}
				</div>
			))}
			<div className={row}>
				<AppStoreBadge store="app-store" href="#" size="lg" logo={STORE_BADGES["app-store"][0]} />
				<AppStoreBadge store="google-play" href="#" size="lg" logo={STORE_BADGES["google-play"][0]} />
			</div>
		</div>
	);
}
