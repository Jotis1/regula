"use client";

import { ChevronLeft, ChevronRight, ZoomIn } from "@untitledui/icons";
import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
import { Layer } from "../internal/layer.js";
import { useControllable } from "../internal/use-controllable.js";
import { Button } from "./Button.js";
import { CloseButton } from "./CloseButton.js";
import { useMessages } from "./RegulaMessages.js";
import { Spinner } from "./Spinner.js";
import { ToggleButton } from "./ToggleButton.js";

/** An image of the viewer. */
export interface ImageViewerImage {
	/** Address of the image, in its biggest size. */
	src: string;
	/** What the image shows. It is also read if it does not load. */
	alt: string;
	/** Text under the image. */
	caption?: string;
}

/** The texts that the component brings, to replace or translate them. */
export interface ImageViewerLabels {
	/** Name of the viewer. */
	viewer: string;
	/** Accessible name of the previous button. */
	previous: string;
	/** Accessible name of the next button. */
	next: string;
	/** Accessible name of the close button. */
	close: string;
	/** Accessible name of the zoom button. */
	enlarge: string;
	/** Position of the image: «2 de 5». */
	imageOf: (n: number, total: number) => string;
	/** Notice when an image does not load. */
	failed: string;
}

export interface ImageViewerProps {
	/** Whether the viewer is open. */
	open: boolean;
	/** Called when the viewer asks to close: its button, Escape or a click outside the image. */
	onClose: () => void;
	/** The images, in order. With one, there are no arrows or counter. */
	images: ImageViewerImage[];
	/** Image shown, from 0 (controlled). */
	index?: number;
	/**
	 * Image it opens on, from 0 (uncontrolled).
	 * @default 0
	 */
	defaultIndex?: number;
	/** Called with the index of the image that is now showing. */
	onIndexChange?: (index: number) => void;
	/** Paints it inside its container (with relative position) instead of over the window: for previews. */
	contained?: boolean;
	/** Texts the component brings, to replace them. */
	labels?: Partial<ImageViewerLabels>;
}

/** One or several images over the whole window, with zoom, a caption and a way to go from one to another. */
export function ImageViewer({ open, onClose, images, contained, labels, ...rest }: ImageViewerProps) {
	const m = useMessages();
	const l: ImageViewerLabels = {
		viewer: m.imageViewer,
		previous: m.previousImage,
		next: m.nextImage,
		close: m.close,
		enlarge: m.enlargeImage,
		imageOf: m.imageOf,
		failed: m.imageFailed,
		...labels,
	};
	return (
		<Layer
			open={open && images.length > 0}
			contained={contained}
			onClose={onClose}
			// Dark in both themes: the photo is what counts
			overlayClassName="dark-mode bg-primary/95 p-0"
			panelClassName="flex h-full w-full min-w-0 flex-col font-body text-primary"
			from="quick"
			label={l.viewer}
		>
			{/* It mounts on each opening, so it always starts at `defaultIndex` and without zoom */}
			<Viewer {...rest} images={images} onClose={onClose} takesFocus={!contained} l={l} />
		</Layer>
	);
}

/** Pixels to drag for it to count as going to another image. */
const SWIPE = 48;
/** Pixels under which a press is a click and not a drag. */
const STILL = 5;
/** Pixels each arrow key moves an enlarged image. */
const STEP = 80;
const DOUBLE_TAP = 300;

interface View {
	/** 1 is the image fitted to the screen. */
	scale: number;
	/** Pixels to the right of the center. */
	x: number;
	/** Pixels below the center. */
	y: number;
}
const FIT: View = { scale: 1, x: 0, y: 0 };

function Viewer({
	images,
	index,
	defaultIndex = 0,
	onIndexChange,
	onClose,
	takesFocus,
	l,
}: Pick<ImageViewerProps, "images" | "index" | "defaultIndex" | "onIndexChange" | "onClose"> & {
	takesFocus: boolean;
	l: ImageViewerLabels;
}) {
	const total = images.length;
	const [raw, setIndex] = useControllable(index, defaultIndex, onIndexChange);
	const at = Math.max(0, Math.min(total - 1, raw));
	const image = images[at] as ImageViewerImage;
	const [state, setState] = useState<{ src: string; is: "loading" | "ready" | "failed" } | null>(null);
	// `null` until React knows: the picture shows, so that it is there without JavaScript too
	const loaded = state?.src === image.src ? state.is : null;
	const [view, setView] = useState(FIT);
	const [moving, setMoving] = useState(false);
	/** How much bigger the real size is than the fitted one. At 1, there is nothing to enlarge. */
	const [most, setMost] = useState(1);
	const root = useRef<HTMLDivElement>(null);
	const zoom = useRef<HTMLButtonElement>(null);
	const stage = useRef<HTMLDivElement>(null);
	const img = useRef<HTMLImageElement>(null);
	const fingers = useRef(new Map<number, { x: number; y: number }>());
	const press = useRef({ x: 0, y: 0, view: FIT, gap: 0, moved: false, onImage: false });
	const lastTap = useRef(0);
	const enlarged = view.scale > 1;

	const go = (next: number) => {
		if (next < 0 || next >= total || next === at) return;
		// The zoom button goes away until the next image loads: the focus stays in the viewer
		if (document.activeElement === zoom.current) root.current?.focus();
		setView(FIT);
		setMost(1);
		setIndex(next);
	};
	const measure = () => {
		const el = img.current;
		// Not `offsetWidth`, which rounds: the real size has to be exact, or a screenshot looks blurred
		const width = el ? Number.parseFloat(getComputedStyle(el).width) : 0;
		if (el && width > 0) setMost(Math.max(1, el.naturalWidth / width));
	};
	// With server rendering the picture can arrive before React does, and then its load event is never heard
	// biome-ignore lint/correctness/useExhaustiveDependencies: `measure` only reads refs
	useEffect(() => {
		const el = img.current;
		if (!el) return;
		if (el.complete) measure();
		setState({ src: image.src, is: !el.complete ? "loading" : el.naturalWidth > 0 ? "ready" : "failed" });
	}, [image.src]);
	// biome-ignore lint/correctness/useExhaustiveDependencies: measured again for each image and when the window changes
	useEffect(() => {
		const onResize = () => {
			setView(FIT);
			measure();
		};
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);
	// The arrow keys work from the start
	useEffect(() => {
		if (takesFocus) root.current?.focus();
	}, [takesFocus]);
	// The ones at each side, ahead of time
	useEffect(() => {
		for (const next of [images[at + 1], images[at - 1]]) if (next) new Image().src = next.src;
	}, [images, at]);

	/** Keeps the image from going past its own edges. */
	const clamp = ({ scale, x, y }: View): View => {
		const el = img.current;
		const box = stage.current;
		if (!el || !box || scale <= 1) return FIT;
		const farX = Math.max(0, (el.offsetWidth * scale - box.clientWidth) / 2);
		const farY = Math.max(0, (el.offsetHeight * scale - box.clientHeight) / 2);
		return { scale, x: Math.max(-farX, Math.min(farX, x)), y: Math.max(-farY, Math.min(farY, y)) };
	};
	/** Point from the center of the stage, which is where the image grows from. */
	const fromCenter = (p: { x: number; y: number }) => {
		const box = stage.current?.getBoundingClientRect();
		return box
			? { x: p.x - box.left - box.width / 2, y: p.y - box.top - box.height / 2 }
			: { x: 0, y: 0 };
	};
	/** Fitted, it goes to its real size with the pressed point still; enlarged, back to fitted. */
	const toggle = (point = { x: 0, y: 0 }) =>
		setView(enlarged ? FIT : clamp({ scale: most, x: point.x * (1 - most), y: point.y * (1 - most) }));

	const middle = () => {
		const all = [...fingers.current.values()];
		return {
			x: all.reduce((n, p) => n + p.x, 0) / all.length,
			y: all.reduce((n, p) => n + p.y, 0) / all.length,
		};
	};
	const gap = () => {
		const [a, b] = [...fingers.current.values()];
		return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
	};
	const begin = () => {
		press.current = { ...press.current, ...middle(), view, gap: gap() };
	};
	const onPointerDown = (e: PointerEvent) => {
		if (e.button !== 0) return;
		if (fingers.current.size === 0) {
			press.current.moved = false;
			press.current.onImage = e.target === img.current;
		}
		fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
		stage.current?.setPointerCapture?.(e.pointerId);
		begin();
	};
	const onPointerMove = (e: PointerEvent) => {
		if (!fingers.current.has(e.pointerId)) return;
		fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
		const p = press.current;
		const now = middle();
		if (Math.hypot(now.x - p.x, now.y - p.y) > STILL || fingers.current.size > 1) p.moved = true;
		if (!p.moved) return;
		if (p.gap && fingers.current.size === 2) {
			const scale = Math.max(1, Math.min(most, (p.view.scale * gap()) / p.gap));
			const a = fromCenter(p);
			const b = fromCenter(now);
			const by = scale / p.view.scale;
			setMoving(true);
			setView(clamp({ scale, x: b.x - (a.x - p.view.x) * by, y: b.y - (a.y - p.view.y) * by }));
		} else if (p.view.scale > 1) {
			setMoving(true);
			setView(clamp({ ...p.view, x: p.view.x + now.x - p.x, y: p.view.y + now.y - p.y }));
		}
	};
	const onPointerUp = (e: PointerEvent) => {
		if (!fingers.current.has(e.pointerId)) return;
		const p = press.current;
		const alone = fingers.current.size === 1;
		const pinched = p.gap > 0;
		fingers.current.delete(e.pointerId);
		if (!alone) return begin();
		setMoving(false);
		if (e.type === "pointercancel") return;
		const dx = e.clientX - p.x;
		if (p.moved) {
			if (!pinched && !enlarged && e.pointerType !== "mouse" && Math.abs(dx) > SWIPE)
				go(at + (dx < 0 ? 1 : -1));
			return;
		}
		if (!p.onImage) return onClose();
		if (e.pointerType === "mouse") return toggle(fromCenter({ x: e.clientX, y: e.clientY }));
		const twice = e.timeStamp - lastTap.current < DOUBLE_TAP;
		lastTap.current = twice ? 0 : e.timeStamp;
		if (twice) toggle(fromCenter({ x: e.clientX, y: e.clientY }));
	};
	const onKeyDown = (e: KeyboardEvent) => {
		const move = {
			ArrowLeft: [1, 0],
			ArrowRight: [-1, 0],
			ArrowUp: [0, 1],
			ArrowDown: [0, -1],
		}[e.key];
		if (!move) return;
		const [x, y] = move as [number, number];
		if (enlarged) setView((v) => clamp({ ...v, x: v.x + x * STEP, y: v.y + y * STEP }));
		else if (x) go(at - x);
		else return;
		e.preventDefault();
	};

	const arrow = (to: "previous" | "next") => {
		const off = to === "previous" ? at === 0 : at === total - 1;
		return (
			<Button
				hierarchy="secondary"
				size="lg"
				iconOnly={to === "previous" ? ChevronLeft : ChevronRight}
				label={l[to]}
				// Not `disabled`: at the last image, the focus would be lost
				aria-disabled={off || undefined}
				onClick={() => go(at + (to === "previous" ? -1 : 1))}
				className={cx(
					"absolute top-1/2 z-10 -translate-y-1/2 rounded-full aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
					to === "previous" ? "left-4" : "right-4",
				)}
			/>
		);
	};

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: the arrows work with the focus on any of its buttons
		<div
			ref={root}
			tabIndex={-1}
			className="flex min-h-0 flex-1 flex-col outline-none"
			onKeyDown={onKeyDown}
		>
			<div className="flex flex-none items-center gap-2 p-4">
				<p aria-live="polite" className="m-0 flex-1 text-sm font-medium text-secondary tabular-nums">
					{total > 1 ? l.imageOf(at + 1, total) : null}
				</p>
				{most > 1 && loaded === "ready" ? (
					<ToggleButton
						ref={zoom}
						hierarchy="tertiary"
						size="sm"
						iconOnly={ZoomIn}
						label={l.enlarge}
						selected={enlarged}
						onChange={() => toggle()}
					/>
				) : null}
				<CloseButton label={l.close} onClick={onClose} />
			</div>
			<div className="relative flex min-h-0 flex-1">
				{total > 1 ? arrow("previous") : null}
				<div
					ref={stage}
					onPointerDown={onPointerDown}
					onPointerMove={onPointerMove}
					onPointerUp={onPointerUp}
					onPointerCancel={onPointerUp}
					className={cx(
						"flex min-w-0 flex-1 items-center justify-center overflow-hidden select-none",
						// With nothing to enlarge, the zoom of the browser still works
						most > 1 ? "touch-none" : "touch-pinch-zoom",
					)}
				>
					{loaded === "failed" ? (
						<div className="max-w-sm p-4 text-center text-sm text-tertiary">
							<p className="m-0 font-semibold text-primary">{l.failed}</p>
							<p className="m-0 mt-1">{image.alt}</p>
						</div>
					) : (
						<img
							key={image.src}
							ref={img}
							src={image.src}
							alt={image.alt}
							draggable={false}
							onLoad={() => {
								measure();
								setState({ src: image.src, is: "ready" });
							}}
							onError={() => setState({ src: image.src, is: "failed" })}
							className={cx(
								"block max-h-full max-w-full object-contain",
								loaded === "loading" ? "opacity-0" : "motion-safe:starting:opacity-0",
								!moving &&
									"motion-safe:transition-[opacity,transform] motion-safe:duration-260 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]",
								most > 1 &&
									(enlarged ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"),
							)}
							style={{
								transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
							}}
						/>
					)}
					{loaded === "loading" && <Spinner size="sm" label={false} className="absolute" />}
				</div>
				{total > 1 ? arrow("next") : null}
			</div>
			<p className="m-0 min-h-14 flex-none p-4 text-center text-sm text-secondary text-pretty">
				{image.caption}
			</p>
		</div>
	);
}
