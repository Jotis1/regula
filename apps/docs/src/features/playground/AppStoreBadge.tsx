// AppStoreBadge in the interactive example (one file per component: design D4): the logo, which is a node of
// @jotis-me/assets/logos, is chosen from prepared options.
import {
	StoreAppGalleryLogo,
	StoreAppStoreLogo,
	StoreAppStoreOutlineLogo,
	StoreGalaxyStoreLogo,
	StoreGooglePlayLogo,
	StoreGooglePlayOutlineLogo,
	StoreMacAppStoreLogo,
} from "@jotis-me/assets/logos";
import type { ReactNode } from "react";
import type { Tweak } from "../../lib/playground";

export { AppStoreBadge as Component } from "@jotis-me/react";

const LOGOS: [string, ReactNode, string][] = [
	["App Store", <StoreAppStoreLogo key="a" />, "StoreAppStoreLogo"],
	["App Store (contorno)", <StoreAppStoreOutlineLogo key="ao" />, "StoreAppStoreOutlineLogo"],
	["Google Play", <StoreGooglePlayLogo key="g" />, "StoreGooglePlayLogo"],
	["Google Play (contorno)", <StoreGooglePlayOutlineLogo key="go" />, "StoreGooglePlayOutlineLogo"],
	["Mac App Store", <StoreMacAppStoreLogo key="m" />, "StoreMacAppStoreLogo"],
	["Galaxy Store", <StoreGalaxyStoreLogo key="x" />, "StoreGalaxyStoreLogo"],
	["AppGallery", <StoreAppGalleryLogo key="h" />, "StoreAppGalleryLogo"],
];

export const tweaks: Record<string, Tweak> = {
	logo: {
		kind: "content",
		options: LOGOS.map(([label, value, name]) => ({
			label,
			value,
			code: `<${name} />`,
			imports: { "@jotis-me/assets/logos": [name] },
		})),
	},
};
