// Lo que comparten ScreenMockup, LaptopMockup y PhoneMockup: el contenido de la pantalla.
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

/** La pantalla: la imagen a sangre o el contenido, recortados a su caja. */
export function Screen({ src, srcDark, loading, alt = "", children }: Omit<ScreenContent, "className">) {
	if (!src) return children;
	const image = "absolute inset-0 size-full object-cover object-top";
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
