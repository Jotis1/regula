"use client";

import {
	ArrowLeft,
	ArrowNarrowLeft,
	ArrowNarrowRight,
	ArrowRight,
	ChevronLeft,
	ChevronRight,
} from "@untitledui/icons";
import { type KeyboardEvent, type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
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
	/**
	 * Flechas del Figma (`_Testimonial carousel arrow`): `button-chevron` (la de siempre) y `button-arrow` en un círculo,
	 * o `arrow` sola y larga, sin círculo. Sin ella, la de siempre.
	 */
	arrowStyle?: CarouselArrowStyle;
	/** Texts for assistive technology, to translate. */
	labels?: Partial<CarouselLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/**
	 * `slides` pasa de una en una con flechas y puntos. `strip` es una fila que se desplaza en horizontal con el dedo
	 * o la rueda, se detiene en cada diapositiva y deja ver parte de la siguiente: sin flechas y sin JavaScript para
	 * desplazarse (`index`, `defaultIndex`, `onChange` y `arrowStyle` no cuentan; de `labels`, solo `slideOf`).
	 * @default "slides"
	 */
	type?: CarouselType;
	/**
	 * Ancho de cada diapositiva en `strip`, en px. Nunca pasa del ancho del contenedor menos 48px, para que asome la
	 * siguiente.
	 * @default 300
	 */
	slideWidth?: number;
}

export type CarouselType = "slides" | "strip";

/** Lo que hay que arrastrar, en px, para que cuente como pasar de diapositiva. */
const SWIPE = 48;

const ARROW: Record<CarouselSize, string> = { md: "size-9", lg: "size-11" };

export type CarouselArrowStyle = "button-chevron" | "button-arrow" | "arrow";

/**
 * Pasa diapositivas con flechas, puntos, el teclado (← y → con el foco dentro) y deslizando el dedo. No da la vuelta
 * ni avanza solo.
 */
export function Carousel({ type = "slides", slideWidth, ...props }: CarouselProps) {
	return type === "strip" ? (
		<CarouselStrip {...props} slideWidth={slideWidth} />
	) : (
		<CarouselSlides {...props} />
	);
}

/**
 * La lista y el desplazamiento son HTML y CSS: se ven y funcionan sin hidratar. El `IntersectionObserver` solo mueve
 * los puntos, que sin él marcan la primera.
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
	const total = slides.length;
	// biome-ignore lint/correctness/useExhaustiveDependencies: se vuelve a observar si cambia el número de diapositivas
	useEffect(() => {
		const root = list.current;
		if (!root || typeof IntersectionObserver === "undefined") return;
		const ratios = new Map<Element, number>();
		const items = Array.from(root.children);
		const observer = new IntersectionObserver(
			(entries) => {
				for (const e of entries) ratios.set(e.target, e.intersectionRatio);
				let best = 0;
				let top = -1;
				items.forEach((el, i) => {
					const r = ratios.get(el) ?? 0;
					if (r > top) {
						top = r;
						best = i;
					}
				});
				setAt(best);
			},
			{ root, threshold: [0, 0.25, 0.5, 0.75, 1] },
		);
		for (const el of items) observer.observe(el);
		return () => observer.disconnect();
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
			<div className="flex justify-center">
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
	arrowStyle,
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
	const go = (next: number) => {
		const clamped = Math.max(0, Math.min(total - 1, next));
		if (clamped !== at) setIndex(clamped);
	};

	const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
		// Las flechas de un campo de texto o de un control interno son suyas
		const target = e.target as HTMLElement;
		if (target.closest("input, textarea, select, [contenteditable=true], [role=slider]")) return;
		if (e.key === "ArrowLeft") {
			e.preventDefault();
			go(at - 1);
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			go(at + 1);
		}
	};
	const onPointerDown = (e: PointerEvent<HTMLElement>) => {
		if (e.pointerType === "mouse" && e.button !== 0) return;
		start.current = { x: e.clientX, id: e.pointerId };
	};
	const onPointerUp = (e: PointerEvent<HTMLElement>) => {
		const s = start.current;
		start.current = null;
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
					arrowStyle === "arrow" &&
						"w-auto rounded-sm bg-transparent px-1 shadow-none hover:text-fg-secondary_hover",
				)}
			>
				{arrowStyle === "arrow" ? (
					prev ? (
						<ArrowNarrowLeft size={size === "lg" ? 48 : 40} />
					) : (
						<ArrowNarrowRight size={size === "lg" ? 48 : 40} />
					)
				) : (
					<DynIcon
						icon={
							arrowStyle === "button-arrow"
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
			<div
				onPointerDown={onPointerDown}
				onPointerUp={onPointerUp}
				onPointerCancel={() => {
					start.current = null;
				}}
				// Deslizar de lado es del carrusel; el desplazamiento vertical de la página, no
				className="touch-pan-y overflow-hidden"
			>
				<div
					className="flex transition-transform duration-300 ease-out motion-reduce:transition-none"
					style={{ transform: `translateX(-${at * 100}%)` }}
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
		</div>
	);
}
