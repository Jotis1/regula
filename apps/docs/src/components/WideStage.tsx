// A component of a whole page (HeaderNav, Footer) in its interactive example: it is painted at its real width and shrunk
// to the canvas. The first paint is only CSS, as in ScaledPreview; the height of what is shrunk has to be measured.
import { type CSSProperties, type ReactNode, useLayoutEffect, useRef } from "react";

export type View = "desktop" | "mobile";

const MOBILE_WIDTH = 390;

export function WideStage({
	width,
	view,
	expanded,
	onScale,
	children,
}: {
	/** The real width on a desktop, in px. */
	width: number;
	/** Without one, the desktop from `lg` up and the phone below. */
	view: View | undefined;
	/** Over the whole window: its canvas has another size, and it is measured at once. */
	expanded: boolean;
	/** The scale at which it is seen, each time that it changes. */
	onScale: (scale: number) => void;
	children: ReactNode;
}) {
	const outer = useRef<HTMLDivElement>(null);
	const inner = useRef<HTMLDivElement>(null);

	// biome-ignore lint/correctness/useExhaustiveDependencies: another view or width changes the classes, that are what is measured
	useLayoutEffect(() => {
		const box = outer.current;
		const content = inner.current;
		if (!box || !content) return;
		const measure = () => {
			const scale = Math.min(1, box.clientWidth / content.offsetWidth);
			// `scrollHeight` counts an open menu too, which hangs below the component
			box.style.height = scale < 1 ? `${content.scrollHeight * scale}px` : "";
			// Firefox scrolls the canvas to the size before the scale
			box.style.overflow = scale < 1 ? "clip" : "";
			onScale(scale);
		};
		measure();
		const sizes = new ResizeObserver(measure);
		sizes.observe(box);
		sizes.observe(content);
		// A menu that opens does not change the size of the component
		const changes = new MutationObserver(measure);
		changes.observe(content, { childList: true, subtree: true, attributes: true });
		return () => {
			sizes.disconnect();
			changes.disconnect();
		};
	}, [width, view, expanded, onScale]);

	const real =
		view === "desktop"
			? "[--real:var(--wide)]"
			: view === "mobile"
				? "[--real:min(var(--narrow),100cqw)]"
				: "[--real:100cqw] lg:[--real:var(--wide)]";
	return (
		<div ref={outer} className="@container w-full [overflow-clip-margin:1rem]">
			<div
				ref={inner}
				data-playground-stage
				className={`relative origin-top-left [:where(&>*)]:mx-auto scale-[min(1,tan(atan2(100cqw,var(--real))))] ${real} ${
					view === "mobile" ? "mx-auto w-(--real)" : "w-[max(var(--real),100cqw)]"
				}`}
				style={{ "--wide": `${width}px`, "--narrow": `${MOBILE_WIDTH}px` } as CSSProperties}
			>
				{children}
			</div>
		</div>
	);
}
