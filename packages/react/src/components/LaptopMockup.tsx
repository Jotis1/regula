import { type CSSProperties, useId } from "react";
import { cx } from "../internal/cx.js";
import { MACBOOK_FRAME } from "../internal/device-frames.js";
import { Screen, type ScreenContent } from "../internal/mockup-screen.js";

export interface LaptopMockupProps extends ScreenContent {
	/** Shadow under the base. @default true */
	shadow?: boolean;
}

// In the 1024 × 598 drawing the body goes from 88 to 936: a screen of 820 × 517 at 102/18.5 leaves 14 at each side, with
// corners of 12. In percentages, so everything scales with the width.
const LAPTOP_SCREEN: CSSProperties = {
	left: "9.961%",
	top: "3.1%",
	width: "80.078%",
	height: "86.46%",
	borderRadius: "1.46% / 2.32%",
};

/**
 * Laptop (Figma `Macbook Pro mockup`, `1316:213`) with the screenshot or the content on its screen. Maximum width 1024,
 * it shrinks with the container.
 */
export function LaptopMockup({
	shadow = true,
	src,
	srcDark,
	loading,
	alt,
	children,
	className,
}: LaptopMockupProps) {
	const id = useId().replace(/:/g, "");
	const frame = (shadow ? MACBOOK_FRAME : MACBOOK_FRAME.replace(/<ellipse[^>]*\/>/, "")).replaceAll(
		"mb-",
		`${id}-`,
	);
	return (
		<div className={cx("relative aspect-[1024/598] w-full max-w-[1024px]", className)}>
			<svg
				viewBox="0 0 1024 598"
				aria-hidden="true"
				className="absolute inset-0 size-full overflow-visible"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: fixed drawing of the package itself (device-frames.ts)
				dangerouslySetInnerHTML={{ __html: frame }}
			/>
			<div className="absolute overflow-clip bg-primary" style={LAPTOP_SCREEN}>
				<Screen src={src} srcDark={srcDark} loading={loading} alt={alt}>
					{children}
				</Screen>
			</div>
		</div>
	);
}
