// What ScreenMockup, LaptopMockup, PhoneMockup and BrowserFrame share: the content of the screen.
import type { ReactNode } from "react";
import { cx } from "./cx.js";

export interface ScreenContent {
	/** Image of the screen. With `alt`, it is the only thing that screen readers announce; the frame is decorative. */
	src?: string;
	/** The screenshot of the dark theme. Without it, `src` is shown in both. */
	srcDark?: string;
	/**
	 * When the image is downloaded: `lazy` waits until it is about to be seen. With `srcDark`, it is what avoids
	 * downloading the one of the theme that is not in use.
	 * @default "eager"
	 */
	loading?: "eager" | "lazy";
	/** Alternative text of the image: what the screen shows. */
	alt?: string;
	/** Content of the screen in place of an image: components, an iframe… */
	children?: ReactNode;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** The screen: the full-bleed image or the content, clipped to its box. */
export function Screen({
	src,
	srcDark,
	loading,
	alt = "",
	children,
	// A device has a screen of fixed proportions: the image fills it
	className: image = "absolute inset-0 size-full object-cover object-top",
}: ScreenContent) {
	if (!src) return children;
	// `loading` goes before `src`: React sets them in order, and the other way Safari and Firefox download it at once
	return (
		<>
			<img loading={loading} src={src} alt={alt} className={cx(image, srcDark && "dark:hidden")} />
			{srcDark ? (
				<img loading={loading} src={srcDark} alt={alt} className={cx(image, "hidden dark:block")} />
			) : null}
		</>
	);
}
