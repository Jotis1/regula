import type { CSSProperties } from "react";
import { cx } from "../internal/cx.js";
import { IPHONE_FRAME } from "../internal/device-frames.js";
import { Screen, type ScreenContent } from "../internal/mockup-screen.js";

export interface PhoneMockupProps extends ScreenContent {
	/** Shadow of the phone. @default true */
	shadow?: boolean;
}

// The iPhone screen of the Figma: 21/19 of 375 × 812 in 418 × 852; the content starts under the status bar
const PHONE_SCREEN: CSSProperties = { left: "5.02%", top: "2.23%", width: "89.71%", height: "95.31%" };

/**
 * Phone (Figma `iPhone mockup`, `1869:445841`) with the screenshot or the content on its screen, under the status bar.
 * Maximum width 418, it shrinks with the container.
 */
export function PhoneMockup({
	shadow = true,
	src,
	srcDark,
	loading,
	alt,
	children,
	className,
}: PhoneMockupProps) {
	return (
		<div className={cx("relative aspect-[418/852] w-full max-w-[418px]", className)}>
			{shadow ? (
				<span
					aria-hidden="true"
					className="absolute inset-[0.12%_0.96%_0.35%_0.96%] rounded-[68px] bg-primary shadow-[var(--shadow-3xl)]"
				/>
			) : null}
			<div className="absolute overflow-clip bg-primary" style={PHONE_SCREEN}>
				<div className="absolute inset-x-0 top-[3.94%] bottom-0 overflow-clip">
					<Screen src={src} srcDark={srcDark} loading={loading} alt={alt}>
						{children}
					</Screen>
				</div>
			</div>
			<svg
				viewBox="0 0 418 852"
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 size-full text-primary"
				// biome-ignore lint/security/noDangerouslySetInnerHtml: fixed drawing of the package itself (device-frames.ts)
				dangerouslySetInnerHTML={{ __html: IPHONE_FRAME }}
			/>
		</div>
	);
}
