import { type CSSProperties, type ReactElement, useId } from "react";
import { cx } from "../internal/cx.js";

export type BackgroundPatternName = "grid" | "grid-dot" | "grid-check" | "tech-grid" | "circles" | "squares";
export type BackgroundPatternMask =
	"radial" | "radial-down" | "radial-up" | "linear-down" | "linear-up" | "none";

export interface BackgroundPatternProps {
	/**
	 * `grid` rejilla - `grid-dot` puntos - `grid-check` rejilla con casillas - `tech-grid` matriz de puntos pequeños
	 * que aparecen y se apagan al azar, como una pantalla de datos - `circles` y `squares`
	 * concéntricos.
	 * @default "grid"
	 */
	pattern?: BackgroundPatternName;
	/**
	 * Celda de 80/96/128px en las rejillas, 24/32/40px en `grid-dot` y 8/12/16px en `tech-grid`; lado de 336/480/768px
	 * en los concéntricos.
	 * @default "md"
	 */
	size?: "sm" | "md" | "lg";
	/**
	 * Desvanecido hacia los bordes.
	 * @default "radial"
	 */
	mask?: BackgroundPatternMask;
	/** Ancho del área de la rejilla en px. Sin `width` ni `height`, la rejilla llena su contenedor. */
	width?: number;
	/** Alto del área de la rejilla en px. */
	height?: number;
	/** Reparto de las casillas en `grid-check` y de los puntos en `tech-grid`. @default 7 */
	seed?: number;
	/** Extra classes, merged with the component's own. */
	className?: string;
	/** Inline styles, merged with the component's own. */
	style?: CSSProperties;
}

const CONCENTRIC = { sm: 336, md: 480, lg: 768 } as const;
const GRID_CELL = { sm: 80, md: 96, lg: 128 } as const;
const DOT_CELL = { sm: 24, md: 32, lg: 40 } as const;
const TECH_CELL = { sm: 8, md: 12, lg: 16 } as const;

// Máscaras con negro y transparente: solo cuenta el alfa, no es un color de la interfaz.
const MASK: Record<Exclude<BackgroundPatternMask, "none">, string> = {
	radial: "radial-gradient(closest-side, black, transparent)",
	"radial-down": "radial-gradient(ellipse 60% 100% at 50% 0, black, transparent)",
	"radial-up": "radial-gradient(ellipse 60% 100% at 50% 100%, black, transparent)",
	"linear-down": "linear-gradient(black, transparent)",
	"linear-up": "linear-gradient(transparent, black)",
};

// tech-grid: from as dense as it is at the top to less than half at the bottom
const THIN = "linear-gradient(black, transparent 167%)";
/** Dots at each side of the piece of tech-grid that repeats. */
const TILE = 24;
/** Px from the center to each side, when it fills its container. shortcut: raise it if a section is ever over 20000 px */
const FAR = 10000;

const LINE = {
	stroke: "var(--border-secondary)",
	strokeWidth: 1,
	fill: "none",
	vectorEffect: "non-scaling-stroke",
} as const;

/**
 * Fondo decorativo detrás de cabeceras, estados vacíos o tarjetas de bienvenida. Ocupa todo su contenedor
 * (`absolute inset-0`): el padre necesita `relative` y el contenido, su propio `relative` para quedar encima.
 * Lleva `aria-hidden`.
 */
export function BackgroundPattern({
	pattern = "grid",
	size = "md",
	mask = "radial",
	width,
	height,
	seed = 7,
	className,
	style,
}: BackgroundPatternProps) {
	const pid = `jm-bgp${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
	let w: number;
	let h: number;
	const kids: ReactElement[] = [];
	const concentric = pattern === "circles" || pattern === "squares";
	// Without sizes the drawing repeats all around its center, that is the one of the container, whatever this measures
	const fill = !concentric && width === undefined && height === undefined;
	const areaWidth = width ?? 1536;
	const areaHeight = height ?? 960;
	// A seed of 0 gives always 0
	let s = Math.abs(seed) % 2147483647 || 1;
	const rnd = () => {
		s = (s * 16807) % 2147483647;
		return s / 2147483647;
	};
	const tile = (size: number, drawing: ReactElement | ReactElement[]) =>
		kids.push(
			<defs key="defs">
				<pattern id={pid} width={size} height={size} patternUnits="userSpaceOnUse">
					{drawing}
				</pattern>
			</defs>,
			fill ? (
				<rect key="fill" x={-FAR} y={-FAR} width={FAR * 2} height={FAR * 2} fill={`url(#${pid})`} />
			) : (
				<rect key="dots" width={w} height={h} fill={`url(#${pid})`} />
			),
		);

	if (concentric) {
		w = h = CONCENTRIC[size];
		const scale = w / 480;
		const c = w / 2;
		for (const d of [96, 160, 224, 288, 352, 416, 480]) {
			const r = (d * scale) / 2 - 0.5;
			kids.push(
				pattern === "circles" ? (
					<circle key={d} cx={c} cy={c} r={r} {...LINE} />
				) : (
					<rect key={d} x={c - r} y={c - r} width={r * 2} height={r * 2} rx={2} {...LINE} />
				),
			);
		}
	} else if (pattern === "tech-grid") {
		// Un trozo de 24 × 24 puntos con huecos y opacidades al azar (reparto determinista), que se repite
		const pitch = TECH_CELL[size];
		w = Math.ceil(areaWidth / pitch) * pitch;
		h = Math.ceil(areaHeight / pitch) * pitch;
		// Un solo trazo por nivel de opacidad; cada punto es una línea sin largo, con los extremos redondos
		const levels = ["", "", ""];
		for (let y = 0; y < TILE; y++)
			for (let x = 0; x < TILE; x++) {
				if (rnd() > 0.75) continue;
				levels[Math.floor(rnd() * 3)] += `M${x * pitch + pitch / 2} ${y * pitch + pitch / 2}h0`;
			}
		tile(
			TILE * pitch,
			[0.35, 0.6, 1].map((opacity, i) => (
				<path
					key={opacity}
					d={levels[i]}
					stroke="var(--utility-neutral-200)"
					strokeWidth={{ sm: 3, md: 4, lg: 5 }[size]}
					strokeLinecap="round"
					opacity={opacity}
				/>
			)),
		);
	} else {
		const cell = (pattern === "grid-dot" ? DOT_CELL : GRID_CELL)[size];
		const cols = Math.ceil(areaWidth / cell);
		const rows = Math.ceil(areaHeight / cell);
		w = cols * cell;
		h = rows * cell;
		if (pattern === "grid-dot") {
			tile(cell, <circle cx={cell / 2} cy={cell / 2} r={1.5} fill="var(--utility-neutral-300)" />);
		} else {
			if (pattern === "grid-check") {
				// Reparto determinista, cargado hacia el centro para que la máscara no lo esconda
				const left = fill ? -Math.round(cols / 2) : 0;
				const top = fill ? -Math.round(rows / 2) : 0;
				const n = Math.round(cols * rows * 0.09);
				for (let i = 0; i < n; i++) {
					const x = Math.floor(cols / 2 + ((rnd() + rnd() - 1) * cols) / 2);
					const y = Math.floor(rows / 2 + ((rnd() + rnd() - 1) * rows) / 2);
					kids.push(
						<rect
							key={`c${i}`}
							x={(x + left) * cell}
							y={(y + top) * cell}
							width={cell}
							height={cell}
							fill="var(--bg-secondary)"
						/>,
					);
				}
			}
			if (fill) tile(cell, <path d={`M.5 0V${cell}M0 .5H${cell}`} {...LINE} />);
			else {
				let d = "";
				for (let gx = 0; gx <= cols; gx++) d += `M${gx * cell + 0.5} 0V${h}`;
				for (let gy = 0; gy <= rows; gy++) d += `M0 ${gy * cell + 0.5}H${w}`;
				kids.push(<path key="grid" d={d} {...LINE} />);
			}
		}
	}

	// `tech-grid` thins out towards the bottom, as in the Figma: a piece that repeats cannot do it by itself
	const masks = [mask !== "none" && MASK[mask], pattern === "tech-grid" && THIN].filter(Boolean);
	const maskImage = masks.join(", ") || undefined;
	const both = masks.length > 1 && { maskComposite: "intersect", WebkitMaskComposite: "source-in" };
	return (
		<div
			aria-hidden="true"
			className={cx("pointer-events-none absolute inset-0 z-0 overflow-hidden", className)}
			style={maskImage ? { maskImage, WebkitMaskImage: maskImage, ...both, ...style } : style}
		>
			<svg
				aria-hidden="true"
				width={fill ? 1 : w}
				height={fill ? 1 : h}
				viewBox={fill ? undefined : `0 0 ${w} ${h}`}
				className={cx(
					"absolute top-1/2 left-1/2 block max-w-none",
					fill ? "overflow-visible" : "-translate-1/2",
				)}
			>
				{kids}
			</svg>
		</div>
	);
}
