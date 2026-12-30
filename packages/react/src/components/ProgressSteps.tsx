import { Check } from "@untitledui/icons";
import { type CSSProperties, type ReactNode, useId } from "react";
import { cx } from "../internal/cx.js";
import type { IconProp } from "../internal/icon.js";
import { SweepList } from "../internal/sweep-list.js";
import { es } from "../messages/es.js";
import { FeaturedIcon } from "./FeaturedIcon.js";

export type ProgressStepsVariant =
	"icons-centered" | "icons-text" | "text-line" | "minimal" | "minimal-connected";
export type ProgressStepsMarker = "check" | "number" | "featured";
export type ProgressStepsSize = "sm" | "md";
export type ProgressStepsOrientation = "horizontal" | "vertical";

/** A step of the process. */
export interface ProgressStep {
	/** The name of the step. */
	title: ReactNode;
	/** Supporting text under the title. */
	description?: ReactNode;
	/** Icon of the `featured` marker. Without it, that step shows its number. */
	icon?: IconProp;
}

/** The texts that the component brings, to replace or translate them. */
export interface ProgressStepsLabels {
	/** Text for a step that is done. */
	complete: string;
	/** Text for the step that is in progress. */
	current: string;
	/** Text for a step that has not started. */
	pending: string;
	/** "Paso 3 de 4", in the minimal types. */
	stepOf: (n: number, total: number) => string;
}

export interface ProgressStepsProps {
	/** The steps, in order. */
	steps: ProgressStep[];
	/** Index of the current step, from 0. The ones before it are complete and the ones after it are pending. */
	current: number;
	/**
	 * How each step is seen.
	 * - `icons-centered`: joined marks, with the text centred below each one.
	 * - `icons-text`: a column, with the mark on the left and the text on the right. For steps with a long text.
	 * - `text-line`: a line over the text of each step, with no marks.
	 * - `minimal`: only the marks, after "Paso 3 de 4". For a small place.
	 * - `minimal-connected`: only the marks, joined by lines and with no text.
	 * @default "icons-centered"
	 */
	variant?: ProgressStepsVariant;
	/**
	 * Marker: `check` (dot, ring and check in the brand colour) - `number` (its number; the complete ones, a green
	 * check) - `featured` (the `icon` of each step in a square).
	 * @default "check"
	 */
	marker?: ProgressStepsMarker;
	/**
	 * Size: `sm` (24px marker) or `md` (32px).
	 * @default "md"
	 */
	size?: ProgressStepsSize;
	/**
	 * In vertical, the text of each step goes to the right of its marker and the line that joins them is vertical.
	 * @default "horizontal"
	 */
	orientation?: ProgressStepsOrientation;
	/** Texts: the state of each step for screen readers and the "Paso n de N" of the minimal types. */
	labels?: Partial<ProgressStepsLabels>;
	/**
	 * Makes the steps navigable: each one (marker and text) is a button whose name is the title and that calls
	 * `onChange` with its index, the pending ones too. To block them, do not pass `onChange` or ignore the call. The
	 * component does not keep the current step: `current` still belongs to whoever uses it.
	 */
	onChange?: (index: number) => void;
	/**
	 * Content of the current step, which gets its index. In vertical it goes inside the `<li>` of the current one,
	 * under its text; in horizontal, in a block under the list (and then `className` goes on the wrapper of both). It
	 * goes in an `aria-live="polite"` region.
	 */
	children?: (current: number) => ReactNode;
	/** Name of the list ("Sign-up steps"). */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

type State = "complete" | "current" | "pending";

const MARK: Record<ProgressStepsSize, string> = { sm: "size-6", md: "size-8" };
const CHECK: Record<ProgressStepsSize, number> = { sm: 12, md: 16 };

/** El marcador de un paso: decorativo, el estado lo dice el texto para lectores. */
function Marker({
	marker,
	size,
	state,
	index,
	icon,
}: {
	marker: ProgressStepsMarker;
	size: ProgressStepsSize;
	state: State;
	index: number;
	icon?: IconProp;
}) {
	const base = cx("relative flex flex-none items-center justify-center rounded-full", MARK[size]);
	if (marker === "featured" && icon)
		return (
			<span
				aria-hidden="true"
				className={cx(
					"inline-flex motion-safe:transition-opacity motion-safe:duration-100",
					MARK_TURN,
					state === "pending" && "opacity-50",
				)}
			>
				<FeaturedIcon variant="modern" color="gray" icon={icon} size={size === "sm" ? "md" : "lg"} />
			</span>
		);
	const numbered = marker === "number" || marker === "featured";
	// One look over another: the one on top appears or fades, and nothing is swapped. The current one stays under the
	// check, so going back only takes the check away.
	return (
		<span
			aria-hidden="true"
			className={cx(
				base,
				"bg-primary shadow-[inset_0_0_0_1px_var(--border-primary)]",
				numbered && ["font-body font-medium", size === "sm" ? "text-xs" : "text-sm"],
				numbered && (state === "current" ? "text-primary" : "text-quaternary"),
			)}
		>
			{numbered ? (
				// Under the check too: going back, it is there when the check leaves
				index + 1
			) : (
				<>
					<span
						className={cx("rounded-full bg-fg-quaternary", size === "sm" ? "size-1.5" : "size-2")}
					/>
					{/* Anillo de marca, un hueco y un disco de marca con un punto claro: el doble anillo del Figma */}
					<span
						className={cx(
							OVER,
							"bg-primary shadow-[inset_0_0_0_2px_var(--border-brand)]",
							state === "pending" && HIDDEN,
						)}
					>
						<span
							className={cx(
								"flex items-center justify-center rounded-full bg-brand-solid",
								size === "sm" ? "size-4" : "size-6",
							)}
						>
							<span
								className={cx(
									"rounded-full bg-fg-white",
									size === "sm" ? "size-1.5" : "size-2",
								)}
							/>
						</span>
					</span>
				</>
			)}
			<span
				className={cx(
					OVER,
					"text-white",
					numbered ? "bg-success-solid" : "bg-brand-solid",
					state !== "complete" && HIDDEN,
				)}
			>
				<Check size={CHECK[size]} strokeWidth={2} />
			</span>
		</span>
	);
}

// When each one has its turn in a jump: `SweepList` gives the numbers
const MARK_TURN = "motion-safe:delay-[calc(var(--i)*var(--turn)+var(--mark))]";
const LINE_TURN = "motion-safe:delay-[calc(var(--i)*var(--turn)+var(--line))]";

// The line is a background that grows over the grey one: it needs no other element. The mark of the step it leads to
// waits for it.
const GROW = `bg-quaternary bg-no-repeat motion-safe:transition-[background-size] motion-safe:duration-(--each) motion-safe:ease-linear ${LINE_TURN}`;
const FILL = {
	brand: `${GROW} bg-[linear-gradient(var(--bg-brand-solid),var(--bg-brand-solid))]`,
	gray: `${GROW} bg-[linear-gradient(var(--fg-secondary),var(--fg-secondary))]`,
};

const OVER = `absolute inset-0 flex items-center justify-center rounded-full motion-safe:transition-[opacity,scale] motion-safe:duration-100 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)] ${MARK_TURN}`;
const HIDDEN = "scale-80 opacity-0";

/** Color del texto de un paso: el actual en marca (en oscuro la marca es el gris de los hechos: va más claro); los pendientes, atenuados salvo con el marcador `check`. */
const titleColor = (state: State, marker: ProgressStepsMarker) =>
	state === "current"
		? "text-brand-secondary dark:text-primary"
		: state === "pending" && marker !== "check"
			? "text-quaternary"
			: "text-secondary";
const descColor = (state: State, marker: ProgressStepsMarker) =>
	state === "current"
		? "text-brand-tertiary dark:text-secondary"
		: state === "pending" && marker !== "check"
			? "text-quaternary"
			: "text-tertiary";

// Steps in a row with less than 96 px each: only the text of the current one is seen, as wide as the list. Each step is a
// container, so `100cqi` is its width; `--gap` is what there is between two. The size it says it has is for a list that
// takes the width of what is inside.
const STEP_BOX = "@container/step [contain-intrinsic-inline-size:8rem]";
const ROW_WIDTH = "@max-[96px]/step:w-[calc(var(--n)*(100cqi+var(--gap))-var(--gap))]";
const NARROW_CENTER = `${ROW_WIDTH} @max-[96px]/step:relative @max-[96px]/step:left-[calc(((var(--n)-1)/2-var(--i))*(100cqi+var(--gap)))]`;
const NARROW_START = `${ROW_WIDTH} @max-[96px]/step:ms-[calc(var(--i)*-1*(100cqi+var(--gap)))]`;

/** Botón de un paso navegable: sin borde ni fondo, con el anillo de foco del sistema. */
const STEP_BUTTON =
	"cursor-pointer border-0 bg-transparent p-0 text-left outline-none focus-visible:shadow-focus-ring";

/** Pasos de un proceso con su estado: completo, actual o pendiente, en cinco tipos y dos orientaciones. */
export function ProgressSteps({
	steps,
	current,
	variant = "icons-centered",
	marker = "check",
	size = "md",
	orientation = "horizontal",
	labels,
	onChange,
	children,
	"aria-label": ariaLabel,
	className,
}: ProgressStepsProps) {
	const uid = useId();
	const l: ProgressStepsLabels = {
		complete: labels?.complete ?? es.stepComplete,
		current: labels?.current ?? es.stepCurrent,
		pending: labels?.pending ?? es.stepPending,
		stepOf: labels?.stepOf ?? es.stepOf,
	};
	const total = steps.length;
	const at = Math.max(0, Math.min(total, current));
	const stateOf = (i: number): State => (i < at ? "complete" : i === at ? "current" : "pending");
	const minimal = variant === "minimal" || variant === "minimal-connected";
	// `icons-text` siempre va en columna; en los mínimos, la orientación no cambia nada
	const vertical = variant === "icons-text" || (!minimal && orientation === "vertical");
	const kind = minimal && marker === "featured" ? "check" : marker;
	const sm = size === "sm";
	const markPx = sm ? 24 : 32;
	const stepOf = l.stepOf(Math.min(at + 1, total), total);
	const interactive = onChange != null;
	// Con `children` en horizontal, el contenido va en un bloque bajo la lista y `className` pasa a envolver ambos
	const below = children != null && !vertical;
	const listClass = below ? undefined : className;

	// El estado de cada paso, en texto solo para lectores, antes del título
	const state = (s: State) => <span className="sr-only">{`${l[s]}: `}</span>;
	const narrow = (s: State) =>
		vertical || minimal
			? undefined
			: s !== "current"
				? "@max-[96px]/step:sr-only"
				: variant === "text-line"
					? NARROW_START
					: NARROW_CENTER;
	const row = { "--n": total, "--gap": variant === "text-line" ? "16px" : "0px" } as CSSProperties;
	const sizes = variant === "icons-centered" ? (sm ? "text-xs" : "text-sm") : sm ? "text-sm" : "text-md";
	const desc = (step: ProgressStep, s: State, i: number, style?: CSSProperties) =>
		step.description != null ? (
			<span
				id={interactive ? `${uid}-d${i}` : undefined}
				className={cx("font-normal", descColor(s, kind), interactive && [sizes, narrow(s)])}
				style={style}
			>
				{step.description}
			</span>
		) : null;
	// Con `onChange`, solo el título: la descripción va fuera del botón (`hit`), para que su texto visible sea su nombre
	const text = (step: ProgressStep, s: State, i: number, align = "") => (
		<span className={cx("flex min-w-0 flex-col", align, sizes, narrow(s))}>
			<span
				id={interactive ? `${uid}-t${i}` : undefined}
				className={cx("font-semibold", titleColor(s, kind))}
			>
				{interactive ? null : state(s)}
				{step.title}
			</span>
			{interactive ? null : desc(step, s, i)}
		</span>
	);
	// Con `onChange`, el marcador y el título de un paso son un botón cuyo nombre es el título, y la descripción va
	// debajo, fuera del botón, como su descripción accesible (WCAG 2.5.3); sin él, van sueltos. `wrap` agrupa el botón
	// y la descripción; `descStyle`, en vertical, la sangra hasta la columna del título.
	const hit = (
		i: number,
		step: ProgressStep,
		s: State,
		cls: string,
		kids: ReactNode,
		wrap = "",
		descStyle?: CSSProperties,
	) =>
		interactive ? (
			<span className={cx("flex flex-col", wrap)}>
				<button
					type="button"
					aria-labelledby={`${uid}-t${i}`}
					aria-describedby={step.description != null ? `${uid}-d${i}` : undefined}
					onClick={() => onChange?.(i)}
					className={cx(STEP_BUTTON, "rounded-md", cls)}
				>
					{kids}
				</button>
				{desc(step, s, i, descStyle)}
			</span>
		) : (
			kids
		);
	// En vertical, cada paso lleva su región: solo la del actual tiene contenido, y así se anuncia al cambiar
	const live = (i: number, style?: CSSProperties) =>
		children != null && vertical ? (
			<div aria-live="polite" className={style ? "mt-3" : "mt-2"} style={style}>
				{i === at ? children(at) : null}
			</div>
		) : null;
	// Línea que sale de un paso hacia el siguiente: de marca si el paso está completo, y punteada con números
	const line = (i: number, axis: "x" | "y") =>
		cx(
			kind === "number"
				? [axis === "x" ? "border-t-2" : "border-l-2", "border-dotted border-secondary"]
				: [
						axis === "x" ? "h-0.5" : "w-0.5",
						kind === "featured" ? FILL.gray : FILL.brand,
						i < at
							? "bg-size-[100%_100%]"
							: axis === "x"
								? "bg-size-[0%_100%]"
								: "bg-size-[100%_0%]",
					],
		);

	let list: ReactNode;
	if (variant === "text-line")
		list = (
			<SweepList
				at={at}
				aria-label={ariaLabel}
				className={cx(
					"m-0 flex list-none gap-4 p-0 font-body",
					vertical ? "flex-col" : "min-w-0 flex-row",
					listClass,
				)}
				style={vertical ? undefined : row}
			>
				{steps.map((step, i) => {
					const s = stateOf(i);
					return (
						<li
							// biome-ignore lint/suspicious/noArrayIndexKey: los pasos se identifican por su posición
							key={i}
							aria-current={s === "current" ? "step" : undefined}
							style={{ "--i": i } as CSSProperties}
							className={cx("flex min-w-0 flex-col gap-2", !vertical && ["flex-1", STEP_BOX])}
						>
							{interactive ? state(s) : null}
							{hit(
								i,
								step,
								s,
								"flex w-full flex-col gap-2",
								<>
									<span
										aria-hidden="true"
										// The line of a step is the one that leads to it, so its turn is the one before
										style={{ "--i": i - 1 } as CSSProperties}
										className={cx(
											"block h-1 w-full",
											FILL.brand,
											s === "pending" ? "bg-size-[0%_100%]" : "bg-size-[100%_100%]",
										)}
									/>
									{text(step, s, i)}
								</>,
							)}
							{live(i)}
						</li>
					);
				})}
			</SweepList>
		);
	else if (minimal)
		list = (
			<div className={cx("inline-flex items-center gap-3 font-body", listClass)}>
				{variant === "minimal" ? (
					<span className={cx("font-medium text-secondary", sm ? "text-xs" : "text-sm")}>
						{stepOf}
					</span>
				) : (
					<span className="sr-only">{stepOf}</span>
				)}
				<SweepList
					at={at}
					aria-label={ariaLabel}
					className={cx(
						"m-0 flex list-none items-center p-0",
						variant === "minimal" ? "gap-2" : "gap-0",
					)}
				>
					{steps.map((step, i) => {
						const s = stateOf(i);
						const mark = <Marker marker={kind} size={size} state={s} index={i} />;
						return (
							<li
								// biome-ignore lint/suspicious/noArrayIndexKey: los pasos se identifican por su posición
								key={i}
								aria-current={s === "current" ? "step" : undefined}
								style={{ "--i": i } as CSSProperties}
								className="flex items-center"
							>
								{interactive ? (
									<>
										{state(s)}
										<button
											type="button"
											onClick={() => onChange?.(i)}
											className={cx(STEP_BUTTON, "inline-flex rounded-full")}
										>
											<span className="sr-only">{step.title}</span>
											{mark}
										</button>
									</>
								) : (
									<>
										<span className="sr-only">
											{state(s)}
											{step.title}
										</span>
										{mark}
									</>
								)}
								{variant === "minimal-connected" && i < total - 1 ? (
									<span
										aria-hidden="true"
										className={cx("block", sm ? "w-5" : "w-6", line(i, "x"))}
									/>
								) : null}
							</li>
						);
					})}
				</SweepList>
			</div>
		);
	else {
		// icons-centered e icons-text
		const gap = sm ? "gap-3" : "gap-4";
		list = (
			<SweepList
				at={at}
				aria-label={ariaLabel}
				className={cx(
					"m-0 flex list-none p-0 font-body",
					vertical ? "flex-col" : "min-w-0 flex-row",
					listClass,
				)}
				style={vertical ? undefined : row}
			>
				{steps.map((step, i) => {
					const s = stateOf(i);
					const last = i === total - 1;
					const mark = <Marker marker={kind} size={size} state={s} index={i} icon={step.icon} />;
					const markHeight = kind === "featured" && step.icon ? (sm ? 40 : 48) : markPx;
					if (vertical && interactive)
						// La línea sale del botón: va suelta en el `<li>` y llega hasta el siguiente paso
						return (
							<li
								// biome-ignore lint/suspicious/noArrayIndexKey: los pasos se identifican por su posición
								key={i}
								aria-current={s === "current" ? "step" : undefined}
								style={
									{
										"--i": i,
										minHeight: markHeight + (last ? 0 : sm ? 24 : 32),
									} as CSSProperties
								}
								className={cx("relative flex flex-col", !last && (sm ? "pb-6" : "pb-8"))}
							>
								{state(s)}
								{hit(
									i,
									step,
									s,
									cx("group flex items-start focus-visible:shadow-none", gap),
									<>
										{/* It takes no height: the button is as tall as its title, and the description comes right
										    after. The focus ring goes around the mark. */}
										<span className="h-0 flex-none">
											<span
												className={cx(
													"flex group-focus-visible:shadow-focus-ring",
													kind === "featured" ? "rounded-lg" : "rounded-full",
												)}
											>
												{mark}
											</span>
										</span>
										<span className="min-w-0 pt-0.5">{text(step, s, i)}</span>
									</>,
									"",
									// A margin and not a padding: over the mark it would take its clicks
									{ marginInlineStart: markHeight + (sm ? 12 : 16) },
								)}
								{last ? null : (
									<span
										aria-hidden="true"
										className={cx("absolute block", line(i, "y"))}
										style={{ top: markHeight + 4, bottom: 0, left: markHeight / 2 - 1 }}
									/>
								)}
								{live(i, { marginInlineStart: markHeight + (sm ? 12 : 16) })}
							</li>
						);
					if (vertical)
						return (
							<li
								// biome-ignore lint/suspicious/noArrayIndexKey: los pasos se identifican por su posición
								key={i}
								aria-current={s === "current" ? "step" : undefined}
								style={{ "--i": i } as CSSProperties}
								className={cx("flex items-stretch", gap)}
							>
								<span className="flex flex-none flex-col items-center gap-1">
									{mark}
									{last ? null : (
										<span
											aria-hidden="true"
											className={cx("block min-h-6 flex-1", line(i, "y"))}
										/>
									)}
								</span>
								<span className={cx("min-w-0 pt-0.5", !last && (sm ? "pb-6" : "pb-8"))}>
									{text(step, s, i)}
									{live(i)}
								</span>
							</li>
						);
					return (
						<li
							// biome-ignore lint/suspicious/noArrayIndexKey: los pasos se identifican por su posición
							key={i}
							aria-current={s === "current" ? "step" : undefined}
							style={{ "--i": i } as CSSProperties}
							className={cx(
								"relative flex min-w-0 flex-1 flex-col items-center gap-3 text-center",
								STEP_BOX,
							)}
						>
							{interactive ? state(s) : null}
							{last ? null : (
								<span
									aria-hidden="true"
									className={cx("absolute block", line(i, "x"))}
									style={{
										top: markHeight / 2 - 1,
										left: `calc(50% + ${markHeight / 2 + 4}px)`,
										right: `calc(-50% + ${markHeight / 2 + 4}px)`,
									}}
								/>
							)}
							{hit(
								i,
								step,
								s,
								"flex max-w-full flex-col items-center gap-3 text-center",
								<>
									{mark}
									{text(step, s, i, "items-center")}
								</>,
								"w-full items-center text-center",
							)}
						</li>
					);
				})}
			</SweepList>
		);
	}

	if (!below) return list;
	return (
		<div className={cx("flex flex-col gap-6", className)}>
			{list}
			<div aria-live="polite">{children(at)}</div>
		</div>
	);
}
