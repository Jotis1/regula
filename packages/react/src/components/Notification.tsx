"use client";

import { UploadCloud02 } from "@untitledui/icons";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
import { PHOTO_FILL } from "../internal/photo.js";
import { useFocusGone } from "../internal/use-focus-gone.js";
import { ALERT_BASE, type AlertProps, alertBody } from "./Alert.js";
import { Avatar, type AvatarProps } from "./Avatar.js";
import { FeaturedIcon } from "./FeaturedIcon.js";
import { ProgressBar } from "./ProgressBar.js";
import { useMessages } from "./RegulaMessages.js";

export interface NotificationProps extends Omit<AlertProps, "variant"> {
	/**
	 * Milliseconds until it closes by itself (it calls `onClose`), or `false` so that it does not close. It only counts
	 * if there is `onClose`; the time stops while the mouse is over it or the focus is inside. With `actions` it is
	 * 10000, to give time to decide. Use `false` if what it asks for cannot be missed, such as "Retry".
	 * @default 6000
	 */
	autoClose?: number | false;
	/**
	 * Image of the notice (Figma "Image"): the URL of a photo or a node. In a container of 448px or more it goes on the
	 * left, 160px wide; in a narrower one, on top. It is decorative (the title already says what it is about).
	 */
	image?: string | ReactNode;
	/** Avatar of who sends it, in place of the icon (Figma "Avatar"). With `time`, the notice is a message. */
	avatar?: AvatarProps;
	/** Time, or how long ago, next to the title, such as "2 min ago". Meant for `avatar`. */
	time?: ReactNode;
	/**
	 * Progress from 0 to 100 (Figma "Progress indicator"): a bar with the percentage under the text, announced as
	 * `progressbar`. Without `icon` it has `upload-cloud-02` in a square.
	 */
	progress?: number;
	/** Accessible name of the `progress` bar. By default, the title. */
	progressLabel?: string;
}

/** What the queue adds to a notice. */
interface QueuedProps {
	/** Another number means other content: its time starts again. */
	restart?: number;
}

/**
 * Floating, temporary notice (toast) after an action of the user, 320px wide (560px with an image or avatar). The app
 * places it at the bottom right, stacked; it closes on its own after 6 s, or 10 s with actions.
 */
export function Notification(props: NotificationProps) {
	return <QueuedNotification {...props} />;
}

/** The notice as `ToastProvider` paints it. */
export function QueuedNotification({
	restart,
	autoClose: givenAutoClose,
	className,
	image,
	avatar,
	time,
	progress,
	progressLabel,
	...props
}: NotificationProps & QueuedProps) {
	const m = useMessages();
	const { color = "gray", onClose, actions } = props;
	const autoClose = givenAutoClose ?? (actions ? 10000 : 6000);
	const enabled = autoClose !== false && !!onClose;
	const [hovered, setHovered] = useState(false);
	const [focused, setFocused] = useState<Element>();
	useFocusGone(focused, () => setFocused(undefined));
	const paused = hovered || !!focused;
	const remaining = useRef(autoClose || 0);
	const close = useRef(onClose);
	close.current = onClose;

	// biome-ignore lint/correctness/useExhaustiveDependencies: `restart` is the signal
	useEffect(() => {
		remaining.current = autoClose || 0;
	}, [autoClose, restart]);
	// biome-ignore lint/correctness/useExhaustiveDependencies: with other content, the time that was left does not count
	useEffect(() => {
		if (!enabled || paused) return;
		const start = Date.now();
		const timer = setTimeout(() => close.current?.(), remaining.current);
		return () => {
			clearTimeout(timer);
			remaining.current = Math.max(0, remaining.current - (Date.now() - start));
		};
	}, [enabled, paused, autoClose, restart]);

	const hasImage = image !== undefined && image !== null && image !== false;
	const wide = hasImage || !!avatar;
	const lead = avatar ? (
		<Avatar size="md" {...avatar} />
	) : progress !== undefined && props.icon === undefined ? (
		<FeaturedIcon icon={UploadCloud02} color="gray" size="md" variant="modern" />
	) : undefined;
	const extra =
		progress !== undefined ? (
			<ProgressBar
				value={progress}
				valuePosition="bottom"
				aria-label={progressLabel ?? (typeof props.title === "string" ? props.title : undefined)}
			/>
		) : undefined;
	const body = alertBody({
		...props,
		labels: { close: props.labels?.close ?? m.dismiss },
		lead,
		time,
		extra,
	});

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: mouse and focus only stop the automatic closing; it is not a control
		<div
			role={color === "error" ? "alert" : "status"}
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
			onFocus={(e) => setFocused(e.target)}
			onBlur={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(undefined);
			}}
			className={cx(
				ALERT_BASE,
				"w-full",
				wide ? "max-w-[var(--width-md)]" : "max-w-[var(--width-xxs)]",
				"rounded-xl shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)]",
				hasImage && "@container flex-col gap-0 overflow-hidden p-0",
				className,
			)}
		>
			{hasImage ? (
				<div className="flex flex-col @md:flex-row">
					<div
						aria-hidden="true"
						className={cx(
							"relative h-40 shrink-0 overflow-hidden rounded-t-xl bg-secondary @md:h-auto @md:w-40 @md:rounded-tr-none @md:rounded-bl-xl",
							PHOTO_FILL,
						)}
					>
						{typeof image === "string" ? <img src={image} alt="" /> : image}
					</div>
					<div className="flex min-w-0 flex-1 gap-4 p-4 @md:pl-5">{body}</div>
				</div>
			) : (
				body
			)}
		</div>
	);
}
