"use client";

import {
	ArrowLeft,
	ArrowNarrowLeft,
	ArrowNarrowRight,
	ArrowRight,
	ChevronLeft,
	ChevronRight,
} from "@untitledui/icons";
import {
	type DragEvent,
	type KeyboardEvent,
	type MouseEvent,
	type PointerEvent,
	type ReactNode,
	useEffect,
	useRef,
	useState,
} from "react";
import { cx } from "../internal/cx.js";
import { DynIcon } from "../internal/icon.js";
import { useControllable } from "../internal/use-controllable.js";
import { PaginationDots } from "./PaginationDots.js";
import { useMessages } from "./RegulaMessages.js";

export type CarouselSize = "md" | "lg";

/** The texts that the component brings, to replace or translate them. */
export interface CarouselLabels {
	/** Descripción del rol de la región («carrusel»). */
	carousel: string;
	/** Descripción del rol de cada diapositiva («diapositiva»). */
	slide: string;
	/** Accessible name of the previous button. */
	previous: string;
	/** Accessible name of the next button. */
	next: string;
	/** Nombre de cada diapositiva: «2 de 5». */
	slideOf: (n: number, total: number) => string;
	/** Nombre de cada punto: «Ir a la página 2 de 5». */
	goTo: (n: number, total: number) => string;
}

export interface CarouselProps {
	/** Una diapositiva por elemento. Las que no se ven quedan fuera del orden de Tab y de los lectores. */
	slides: ReactNode[];
	/** Qué enseña el carrusel («Fotos del local»). Obligatorio: es el nombre de la región. */
	"aria-label": string;
	/**
	 * Flechas de 36px y puntos `md`, o de 44px y puntos `lg`.
	 * @default "md"
	 */
	size?: CarouselSize;
	/** Diapositiva actual, desde 0. Con ella, el carrusel es controlado. */
	index?: number;
	/** Diapositiva inicial, desde 0. */
	defaultIndex?: number;
	/** Called with the index of the slide that is now showing. */
	onChange?: (index: number) => void;
	// Figma `_Testimonial carousel arrow`
	/**
	 * Look of the arrows. Without it, `button-chevron`. It does not apply to `strip`.
	 * - `button-chevron`: an angle (‹ ›) in a round button.
	 * - `button-arrow`: an arrow with its line (← →) in a round button.
	 * - `arrow`: a long, thin arrow with no button around it.
	 */
	arrowVariant?: CarouselArrowVariant;
	/** Texts for assistive technology, to translate. */
	labels?: Partial<CarouselLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/**
	 * How it moves. `strip` ignores `index`, `defaultIndex`, `onChange`, `arrowVariant` and `labels` other than `slideOf`.
	 * - `slides`: one slide at a time, with arrows and dots. For slides that take the full width.
	 * - `strip`: a row that scrolls sideways and shows part of the next slide, with no arrows. For several cards in a row.
	 * @default "slides"
	 */
	variant?: CarouselVariant;
	/**
	 * Ancho de cada diapositiva en `strip`, en px. Nunca pasa del ancho del contenedor menos 48px, para que asome la
	 * siguiente.
	 * @default 300
	 */
	slideWidth?: number;
}

export type CarouselVariant = "slides" | "strip";

/** Lo que hay que arrastrar, en px, para que cuente como pasar de diapositiva. */
const SWIPE = 48;
/** Below this, in px, it is a press and not a drag. */
const SLOP = 6;
/** What keeps its own arrows and its own drag inside a slide. */
const OWN = "input, textarea, select, [contenteditable=true], [role=slider]";

const ARROW: Record<CarouselSize, string> = { md: "size-9", lg: "size-11" };

export type CarouselArrowVariant = "button-chevron" | "button-arrow" | "arrow";

/**
 * Pasa diapositivas con flechas, puntos, el teclado (← y → con el foco dentro) y deslizando el dedo. No da la vuelta
 * ni avanza solo.
 */
export function Carousel({ variant = "slides", slideWidth, ...props }: CarouselProps) {
	return variant === "strip" ? (
		<CarouselStrip {...props} slideWidth={slideWidth} />
	) : (
		<CarouselSlides {...props} />
	);
}

/**
 * La lista y el desplazamiento son HTML y CSS: se ven y funcionan sin hidratar. El JavaScript solo mueve los
 * puntos, que sin él marcan la primera.
 */
function CarouselStrip({
	slides,
	"aria-label": ariaLabel,
	size = "md",
	slideWidth = 300,
	labels,
	className,
}: Omit<CarouselProps, "type">) {
	const m = useMessages();
	const list = useRef<HTMLUListElement>(null);
	const [at, setAt] = useState(0);
	const [fits, setFits] = useState(false);
	const total = slides.length;
	// biome-ignore lint/correctness/useExhaustiveDependencies: se vuelve a observar si cambia el número de diapositivas
	useEffect(() => {
		const root = list.current;
		if (!root || typeof ResizeObserver === "undefined") return;
		const read = () => {
			const room = root.scrollWidth - root.clientWidth;
			// From right to left, the position is negative
			const x = Math.abs(root.scrollLeft);
			const step = room > 0 ? root.scrollWidth / root.children.length : 0;
			setFits(room <= 1);
			// Where several fit, the last ones never reach the start: at the end, it is the last one
			setAt(step === 0 ? 0 : x >= room - 1 ? root.children.length - 1 : Math.round(x / step));
		};
		const observer = new ResizeObserver(read);
		observer.observe(root);
		root.addEventListener("scroll", read, { passive: true });
		return () => {
			observer.disconnect();
			root.removeEventListener("scroll", read);
		};
	}, [total]);

	return (
		<div className={cx("font-body", className)}>
			<ul
				ref={list}
				aria-label={ariaLabel}
				// biome-ignore lint/a11y/noNoninteractiveTabindex: la tira se desplaza; con el teclado tiene que poder enfocarse para moverla
				tabIndex={0}
				className="m-0 flex list-none snap-x snap-mandatory gap-3 overflow-x-auto rounded-md p-0 pb-3 outline-none focus-visible:shadow-focus-ring motion-safe:scroll-smooth"
				style={{ scrollSnapType: "x mandatory" }}
			>
				{slides.map((slide, i) => (
					<li
						// biome-ignore lint/suspicious/noArrayIndexKey: las diapositivas se identifican por su posición
						key={i}
						className="min-w-0 max-w-[calc(100%-3rem)] flex-none snap-start"
						style={{ width: slideWidth }}
					>
						{slide}
					</li>
				))}
			</ul>
			{/* It keeps its place, so that nothing moves when it is known that all the slides fit */}
			<div className={cx("flex justify-center", fits && "invisible")}>
				<PaginationDots
					total={total}
					current={at + 1}
					size={size}
					labels={{ pageOf: labels?.slideOf ?? m.pageOf }}
				/>
			</div>
		</div>
	);
}

function CarouselSlides({
	slides,
	"aria-label": ariaLabel,
	size = "md",
	index,
	defaultIndex = 0,
	onChange,
	arrowVariant,
	labels,
	className,
}: Omit<CarouselProps, "type" | "slideWidth">) {
	const m = useMessages();
	const l: CarouselLabels = {
		carousel: labels?.carousel ?? m.carousel,
		slide: labels?.slide ?? m.slide,
		previous: labels?.previous ?? m.previousSlide,
		next: labels?.next ?? m.nextSlide,
		slideOf: labels?.slideOf ?? m.pageOf,
		goTo: labels?.goTo ?? m.goToPage,
	};
	const total = slides.length;
	const [raw, setIndex] = useControllable(index, defaultIndex, onChange);
	const at = Math.max(0, Math.min(total - 1, raw));
	const start = useRef<{ x: number; id: number } | null>(null);
	const dragged = useRef(false);
	/** How far the finger took the slide, in px. Without it, nobody is dragging. */
	const [drag, setDrag] = useState<number>();
	const [moved, setMoved] = useState(false);
	const go = (next: number) => {
		const clamped = Math.max(0, Math.min(total - 1, next));
		if (clamped === at) return;
		setMoved(true);
		setIndex(clamped);
	};

	const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
		// Las flechas de un campo de texto o de un control interno son suyas
		const target = e.target as HTMLElement;
		if (target.closest(OWN)) return;
		if (e.key === "ArrowLeft") {
			e.preventDefault();
			go(at - 1);
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			go(at + 1);
		}
	};
	const onPointerDown = (e: PointerEvent<HTMLElement>) => {
		dragged.current = false;
		if (total < 2 || (e.pointerType === "mouse" && e.button !== 0)) return;
		if ((e.target as HTMLElement).closest(OWN)) return;
		start.current = { x: e.clientX, id: e.pointerId };
	};
	const onPointerMove = (e: PointerEvent<HTMLElement>) => {
		const s = start.current;
		if (!s || s.id !== e.pointerId) return;
		// It was released out of the slide, and nobody said it here
		if (!e.buttons) return stop();
		const dx = e.clientX - s.x;
		if (!dragged.current) {
			if (Math.abs(dx) < SLOP) return;
			dragged.current = true;
			// The drag goes on out of the box, and ends wherever it is released
			e.currentTarget.setPointerCapture?.(e.pointerId);
		}
		// There is nothing past the ends: it gives way only a little
		const past = dx > 0 ? at === 0 : at === total - 1;
		setDrag(past ? dx / 4 : dx);
	};
	const stop = () => {
		start.current = null;
		setDrag(undefined);
	};
	// The browser presses what is under the pointer when a drag ends. The keyboard also presses, with `detail` at 0
	const onClickCapture = (e: MouseEvent) => {
		if (!dragged.current || e.detail === 0) return;
		dragged.current = false;
		e.preventDefault();
		e.stopPropagation();
	};
	// A link or an image would go off with the mouse instead of moving the slide
	const onDragStart = (e: DragEvent<HTMLElement>) => {
		if (start.current && !(e.target as HTMLElement).closest?.("[draggable=true]")) e.preventDefault();
	};
	const onPointerUp = (e: PointerEvent<HTMLElement>) => {
		const s = start.current;
		stop();
		if (!s || s.id !== e.pointerId) return;
		const dx = e.clientX - s.x;
		if (Math.abs(dx) >= SWIPE) go(at + (dx < 0 ? 1 : -1));
	};

	const arrow = (dir: "previous" | "next") => {
		const prev = dir === "previous";
		return (
			<button
				type="button"
				aria-label={l[dir]}
				// aria-disabled y no `disabled`: si el foco está en la flecha al llegar al extremo, no se pierde
				aria-disabled={(prev ? at === 0 : at === total - 1) || undefined}
				onClick={() => go(at + (prev ? -1 : 1))}
				className={cx(
					"absolute top-1/2 z-10 inline-flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-0 bg-primary text-fg-secondary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-secondary_alt)] transition-colors duration-100 hover:text-fg-secondary_hover focus-visible:shadow-focus-ring focus-visible:outline-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:text-fg-secondary",
					ARROW[size],
					prev ? "left-4" : "right-4",
					arrowVariant === "arrow" &&
						"w-auto rounded-sm bg-transparent px-1 shadow-none hover:text-fg-secondary_hover",
				)}
			>
				{arrowVariant === "arrow" ? (
					prev ? (
						<ArrowNarrowLeft size={size === "lg" ? 48 : 40} />
					) : (
						<ArrowNarrowRight size={size === "lg" ? 48 : 40} />
					)
				) : (
					<DynIcon
						icon={
							arrowVariant === "button-arrow"
								? prev
									? ArrowLeft
									: ArrowRight
								: prev
									? ChevronLeft
									: ChevronRight
						}
						size={size === "lg" ? 24 : 20}
					/>
				)}
			</button>
		);
	};

	return (
		// biome-ignore lint/a11y/useSemanticElements: una región con nombre y rol descrito, no un <section> con encabezado
		<div
			role="region"
			aria-roledescription={l.carousel}
			aria-label={ariaLabel}
			onKeyDown={onKeyDown}
			className={cx("relative overflow-hidden rounded-xl font-body", className)}
		>
			{/* biome-ignore lint/a11y/noStaticElementInteractions: dragging is a shortcut of the arrows and the dots */}
			<div
				onPointerDown={onPointerDown}
				onPointerMove={onPointerMove}
				onPointerUp={onPointerUp}
				onPointerCancel={stop}
				onClickCapture={onClickCapture}
				onDragStart={onDragStart}
				// Deslizar de lado es del carrusel; el desplazamiento vertical de la página, no
				className="touch-pan-y overflow-hidden"
			>
				<div
					className={cx(
						"flex transition-transform duration-300 ease-out motion-reduce:transition-none",
						drag !== undefined && "select-none transition-none",
					)}
					style={{
						transform:
							drag === undefined
								? `translateX(-${at * 100}%)`
								: `translateX(calc(-${at * 100}% + ${drag}px))`,
					}}
				>
					{slides.map((slide, i) => (
						// biome-ignore lint/a11y/useSemanticElements: un grupo con rol descrito («diapositiva»); un <fieldset> pintaría un marco de formulario
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: las diapositivas se identifican por su posición
							key={i}
							role="group"
							aria-roledescription={l.slide}
							aria-label={l.slideOf(i + 1, total)}
							aria-hidden={i === at ? undefined : true}
							inert={i === at ? undefined : true}
							className="w-full flex-none"
						>
							{slide}
						</div>
					))}
				</div>
			</div>
			{total > 1 ? (
				<>
					{arrow("previous")}
					{arrow("next")}
					<div className="absolute inset-x-0 bottom-4 z-10 flex justify-center">
						<PaginationDots
							total={total}
							current={at + 1}
							onChange={(page) => go(page - 1)}
							size={size}
							framed
							labels={{ goTo: l.goTo }}
							aria-label={ariaLabel}
						/>
					</div>
					<span className="sr-only" aria-live="polite">
						{moved ? l.slideOf(at + 1, total) : ""}
					</span>
				</>
			) : null}
		</div>
	);
}
