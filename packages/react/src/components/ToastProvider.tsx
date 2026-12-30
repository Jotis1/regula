"use client";

import {
	createContext,
	type ReactNode,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { cx } from "../internal/cx.js";
import { useAboveLayerFooter } from "../internal/layer-footer.js";
import { FOLD, FOLD_INNER, FOLD_INNER_OPEN, FOLD_OPEN } from "../internal/motion.js";
import { useIsoLayoutEffect } from "../internal/use-width.js";
import { type NotificationProps, QueuedNotification } from "./Notification.js";
import { useMessages } from "./RegulaMessages.js";

/** Most notices on screen at once: the sixth pushes out the oldest. */
export const MAX_TOASTS = 5;

export interface ToastApi {
	/** Adds a notice to the region and returns its id. */
	show: (props: NotificationProps) => string;
	/**
	 * Changes the props it gets of a notice that is on screen, and its time starts again. If it is no longer there, it
	 * does nothing.
	 */
	update: (id: string, props: Partial<NotificationProps>) => void;
	/** Removes the notice with that id; if it is no longer there, it does nothing. */
	dismiss: (id: string) => void;
}

/** The texts that the component brings, to replace or translate them. */
export interface ToastProviderLabels {
	/** Name of the region where the notices appear. @default "Avisos" */
	region: string;
}

export interface ToastProviderProps {
	/** The app, or the part that can launch notices. Only one is needed, at the root. */
	children?: ReactNode;
	/** Texts the component brings, to replace them. */
	labels?: Partial<ToastProviderLabels>;
	/**
	 * Classes of the region. By default it is fixed at the bottom right; the screenshots put it in its place with
	 * `static`.
	 */
	className?: string;
}

interface Toast {
	/** What `show` returns and `dismiss` takes. */
	id: string;
	/** The notice, just as it came. */
	props: NotificationProps;
	/** How many times it has changed. */
	version: number;
	/** It is leaving: it no longer counts towards the maximum and is removed when it finishes folding. */
	leaving?: boolean;
}

/** A notice with its gap, which opens on entering and folds on leaving so that the others move into place. */
function ToastItem({
	toast: { id, props, version, leaving },
	dismiss,
	giveFocus,
	remove,
}: {
	toast: Toast;
	dismiss: (id: string) => void;
	/** Takes the focus out of a notice that is leaving. */
	giveFocus: (from: HTMLElement) => void;
	remove: (id: string) => void;
}) {
	const ref = useRef<HTMLDivElement>(null);
	// Before the browser takes the focus off what is now inert
	useIsoLayoutEffect(() => {
		if (leaving && ref.current?.contains(document.activeElement)) giveFocus(ref.current);
	}, [leaving, giveFocus]);
	useEffect(() => {
		if (!leaving) return;
		// It is removed when it finishes leaving, not with a timer. Without animation (reduced motion), at once
		const running = ref.current?.getAnimations?.() ?? [];
		if (running.length) Promise.allSettled(running.map((a) => a.finished)).then(() => remove(id));
		else remove(id);
	}, [leaving, id, remove]);
	return (
		<div
			ref={ref}
			inert={leaving}
			className={cx(
				FOLD,
				"motion-safe:transition-[grid-template-rows,opacity,translate]",
				leaving
					? "translate-x-6 opacity-0"
					: [
							FOLD_OPEN,
							"[--regula-rise:12px] motion-safe:animate-[regula-open_260ms_cubic-bezier(.2,.7,.2,1)]",
						],
			)}
		>
			<div className={cx(FOLD_INNER, !leaving && [FOLD_INNER_OPEN, "starting:overflow-hidden"])}>
				{/* The spacing goes inside what folds: outside there would be a remainder that disappears all at once */}
				<div className="flex justify-end pt-3">
					<QueuedNotification
						{...props}
						restart={version}
						// What it tells is not over yet
						autoClose={props.autoClose ?? ((props.progress ?? 100) < 100 ? false : undefined)}
						className={cx("pointer-events-auto", props.className)}
						onClose={() => {
							// Its timer goes on while it leaves
							if (leaving) return;
							props.onClose?.();
							dismiss(id);
						}}
					/>
				</div>
			</div>
		</div>
	);
}

const ToastContext = createContext<ToastApi | null>(null);

/**
 * Queue of notices of the app: it renders the `Notification`s launched with `useToast` in a fixed region at the bottom
 * right, stacked, with a maximum of five. With a `Modal` or a `Slideout` open, they move up so as not to cover its
 * buttons. Each notice closes on its own or with its button, like `Notification`.
 */
export function ToastProvider({ children, labels, className }: ToastProviderProps) {
	const m = useMessages();
	const [toasts, setToasts] = useState<Toast[]>([]);
	const next = useRef(0);
	const region = useRef<HTMLElement>(null);
	useAboveLayerFooter(region);
	// Who had the focus before it went into the region
	const before = useRef<HTMLElement | null>(null);
	const giveFocus = useCallback((from: HTMLElement) => {
		const open = (
			el: Element | null | undefined,
			step: "nextElementSibling" | "previousElementSibling",
		) => {
			let other = el?.[step];
			while (other?.hasAttribute("inert")) other = other[step];
			return other;
		};
		const other = open(from, "nextElementSibling") ?? open(from, "previousElementSibling");
		// Its X is the last of its buttons
		const close = other ? [...other.querySelectorAll("button")].at(-1) : undefined;
		if (close) close.focus();
		else if (before.current?.isConnected) before.current.focus();
	}, []);

	const dismiss = useCallback(
		(id: string) => setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t))),
		[],
	);
	const remove = useCallback((id: string) => setToasts((list) => list.filter((t) => t.id !== id)), []);
	const show = useCallback((props: NotificationProps) => {
		next.current += 1;
		const id = `toast-${next.current}`;
		setToasts((list) => {
			const all: Toast[] = [...list, { id, props, version: 0 }];
			// The ones already leaving do not count
			const oldest = all.filter((t) => !t.leaving).slice(0, -MAX_TOASTS);
			return all.map((t) => (oldest.includes(t) ? { ...t, leaving: true } : t));
		});
		return id;
	}, []);
	const update = useCallback(
		(id: string, props: Partial<NotificationProps>) =>
			setToasts((list) =>
				list.map((t) =>
					t.id === id && !t.leaving
						? { ...t, props: { ...t.props, ...props }, version: t.version + 1 }
						: t,
				),
			),
		[],
	);
	// Stable value: components that only launch notices do not re-render when one arrives
	const api = useMemo(() => ({ show, update, dismiss }), [show, update, dismiss]);

	return (
		<ToastContext.Provider value={api}>
			{children}
			<section
				ref={region}
				aria-label={labels?.region ?? m.toasts}
				// An open Modal does not hide it, and a press on it does not close the Modal: it is over the layers, which are z-50
				data-react-aria-top-layer=""
				onFocus={(e) => {
					const from = e.relatedTarget;
					if (from instanceof HTMLElement && !region.current?.contains(from)) before.current = from;
				}}
				className={cx(
					// Reversed, it starts at its end, with the newest in view. The padding leaves room for the shadows it clips
					"pointer-events-none fixed right-0 bottom-0 left-0 z-60 flex max-h-dvh flex-col-reverse overflow-x-hidden overflow-y-auto px-4 pb-4 motion-safe:transition-[bottom] motion-safe:duration-160 sm:left-auto sm:w-[min(calc(var(--width-md)+32px),100vw)]",
					className,
				)}
			>
				<div className="flex flex-col">
					{toasts.map((toast) => (
						<ToastItem
							key={toast.id}
							toast={toast}
							dismiss={dismiss}
							giveFocus={giveFocus}
							remove={remove}
						/>
					))}
				</div>
			</section>
		</ToastContext.Provider>
	);
}

/** `show`, `update` and `dismiss` of the queue of notices. Only inside `ToastProvider`. */
export function useToast(): ToastApi {
	const api = useContext(ToastContext);
	if (!api) throw new Error("useToast needs a ToastProvider above it: wrap the app in <ToastProvider>.");
	return api;
}
