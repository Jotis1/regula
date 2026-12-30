import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { Link } from "../internal/link.js";

export type AppStore = "google-play" | "app-store" | "mac-app-store" | "galaxy-store" | "app-gallery";
export type AppStoreBadgeSize = "md" | "lg";

export interface AppStoreBadgeProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
	/** The store: it gives the link its name. */
	store: AppStore;
	/** The page of the app in the store. */
	href: string;
	/**
	 * The drawing of the badge, from `@jotis-me/assets/logos` (the package does not import it): `StoreAppStoreLogo`
	 * filled or `StoreAppStoreOutlineLogo` outlined, which takes the colour of the text.
	 */
	logo: ReactNode;
	/**
	 * Height: `md` 40 - `lg` 44; the width follows the proportions of the drawing.
	 * @default "md"
	 */
	size?: AppStoreBadgeSize;
	/** Name of the link instead of the store's ("App Store"). */
	label?: string;
}

const STORE_NAMES: Record<AppStore, string> = {
	"google-play": "Google Play",
	"app-store": "App Store",
	"mac-app-store": "Mac App Store",
	"galaxy-store": "Galaxy Store",
	"app-gallery": "AppGallery",
};

/**
 * App store badge (Figma `Mobile app store badge`, `1303:2162`): Google Play, App Store, Mac App Store, Galaxy Store
 * and AppGallery, in `md` and `lg`, filled or outlined. It is a link with the name of the store.
 */
export function AppStoreBadge({
	store,
	href,
	logo,
	size = "md",
	label,
	className,
	...rest
}: AppStoreBadgeProps) {
	return (
		<Link
			{...rest}
			href={href}
			aria-label={label ?? STORE_NAMES[store]}
			className={cx(
				"inline-flex shrink-0 rounded-[7px] text-primary outline-none focus-visible:shadow-focus-ring [&>svg]:w-auto",
				size === "md" ? "[&>svg]:h-10" : "[&>svg]:h-11",
				className,
			)}
		>
			{logo}
		</Link>
	);
}
