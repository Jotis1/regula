import type { CSSProperties, ReactNode } from "react";
import { cx } from "../internal/cx.js";
import { said, say } from "../internal/say.js";
import { STREAM_ROOT } from "../internal/stream.js";

export type CamFrameRatio = "16:9" | "4:3" | "1:1";

export interface CamFrameProps {
	/**
	 * Shape of the camera.
	 * @default "16:9"
	 */
	ratio?: CamFrameRatio;
	/**
	 * Width, in px or as in CSS. The height follows `ratio`.
	 * @default 480
	 */
	width?: number | string;
	/** Adds the green dot and the words "En directo": never the colour alone. */
	live?: boolean;
	/** The streamer's name, shown on the frame. */
	name?: ReactNode;
	/** Pronouns or role, next to the name. */
	role?: ReactNode;
	/** Only for mockups: when live, nothing is passed and OBS puts the camera underneath. */
	children?: ReactNode;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** The words next to the green dot. @default "En directo" */
		live?: string;
	};
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** Inline styles, merged with the component's own. */
	style?: CSSProperties;
}

/** Camera frame with an empty (transparent) inside and a label with name and state, always dark. */
export function CamFrame({
	ratio = "16:9",
	width,
	live = false,
	name,
	role,
	children,
	labels,
	className,
	style,
}: CamFrameProps) {
	const [w, h] = ratio.split(":");
	return (
		<div
			className={cx(
				STREAM_ROOT,
				// No background: it would cover the camera. The border goes over the content, in an ::after.
				"relative max-w-full overflow-hidden rounded-2xl after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border-2 after:border-primary",
				width == null && "w-[480px]",
				className,
			)}
			style={{ aspectRatio: `${w} / ${h ?? w}`, ...(width == null ? null : { width }), ...style }}
		>
			{children ?? null}
			{name || live ? (
				<div className="absolute bottom-4 left-4 z-1 inline-flex max-w-[calc(100%-32px)] items-center gap-3 rounded-lg border border-secondary bg-primary_alt px-3 py-1.5 text-sm font-medium text-secondary">
					{live ? (
						<span className="inline-flex flex-none items-center gap-2 font-semibold text-primary">
							<span
								aria-hidden="true"
								className="inline-block size-2 flex-none rounded-full bg-fg-success-secondary"
							/>
							{said(labels?.live ?? say("streamLive"))}
						</span>
					) : null}
					{name ? <span className="truncate font-semibold text-primary">{name}</span> : null}
					{role ? <span className="truncate text-tertiary">{role}</span> : null}
				</div>
			) : null}
		</div>
	);
}
