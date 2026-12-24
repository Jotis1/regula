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
import { FOLD, FOLD_INNER, FOLD_INNER_OPEN, FOLD_OPEN } from "../internal/motion.js";
import { Notification, type NotificationProps } from "./Notification.js";
import { useMessages } from "./RegulaMessages.js";

/** Most notices on screen at once: the sixth pushes out the oldest. */
export const MAX_TOASTS = 5;

export interface ToastApi {
	/** Añade un aviso a la región y devuelve su id. */
	show: (props: NotificationProps) => string;
	/** Quita el aviso con ese id; si ya no está, no hace nada. */
	dismiss: (id: string) => void;
}

export interface ToastProviderLabels {
	/** @default "Avisos" */
	region: string;
}

export interface ToastProviderProps {
	/** La app, o la parte que puede lanzar avisos. Va uno solo, en la raíz. */
	children?: ReactNode;
	/** Textos que trae el componente, para sustituirlos. */
	labels?: Partial<ToastProviderLabels>;
	/** Clases de la región. Por defecto es fija abajo a la derecha; las capturas la ponen en su sitio con `static`. */
	className?: string;
}

interface Toast {
	/** Lo que devuelve `notify` y recibe `dismiss`. */
	id: string;
	/** El aviso, tal como llegó. */
	props: NotificationProps;
	/** Se está yendo: ya no cuenta para el máximo y se quita cuando acaba de plegarse. */
	leaving?: boolean;
}

/** Un aviso con su hueco, que se abre al entrar y se pliega al salir para que los demás se recoloquen. */
function ToastItem({
	toast: { id, props, leaving },
	dismiss,
	remove,
}: {
	toast: Toast;
	dismiss: (id: string) => void;
	remove: (id: string) => void;
}) {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		if (!leaving) return;
		// Se quita cuando acaba de irse, no con un temporizador. Sin animación (movimiento reducido), en el acto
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
				"motion-safe:transition-[grid-template-rows,opacity,translate] starting:translate-y-3 starting:grid-rows-[0fr] starting:opacity-0",
				leaving ? "translate-x-6 opacity-0" : FOLD_OPEN,
			)}
		>
			<div className={cx(FOLD_INNER, !leaving && [FOLD_INNER_OPEN, "starting:overflow-hidden"])}>
				{/* La separación va dentro de lo que se pliega: fuera quedaría un resto que desaparece de golpe */}
				<div className="flex justify-end pt-3">
					<Notification
						{...props}
						className={cx("pointer-events-auto", props.className)}
						onClose={() => {
							// Su temporizador sigue mientras se va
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
 * Cola de avisos de la app: pinta las `Notification` que se lanzan con `useToast` en una región fija abajo a la
 * derecha, apiladas, con un máximo de cinco. Cada aviso se cierra solo o con su botón, como `Notification`.
 */
export function ToastProvider({ children, labels, className }: ToastProviderProps) {
	const m = useMessages();
	const [toasts, setToasts] = useState<Toast[]>([]);
	const next = useRef(0);

	const dismiss = useCallback(
		(id: string) => setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t))),
		[],
	);
	const remove = useCallback((id: string) => setToasts((list) => list.filter((t) => t.id !== id)), []);
	const show = useCallback((props: NotificationProps) => {
		next.current += 1;
		const id = `toast-${next.current}`;
		setToasts((list) => {
			const all: Toast[] = [...list, { id, props }];
			// Los que ya se van no cuentan
			const oldest = all.filter((t) => !t.leaving).slice(0, -MAX_TOASTS);
			return all.map((t) => (oldest.includes(t) ? { ...t, leaving: true } : t));
		});
		return id;
	}, []);
	// Stable value: components that only launch notices do not re-render when one arrives
	const api = useMemo(() => ({ show, dismiss }), [show, dismiss]);

	return (
		<ToastContext.Provider value={api}>
			{children}
			<section
				aria-label={labels?.region ?? m.toasts}
				className={cx(
					"pointer-events-none fixed right-4 bottom-4 left-4 z-50 -mt-3 flex flex-col sm:left-auto sm:w-[min(var(--width-md),calc(100vw-32px))]",
					className,
				)}
			>
				{toasts.map((toast) => (
					<ToastItem key={toast.id} toast={toast} dismiss={dismiss} remove={remove} />
				))}
			</section>
		</ToastContext.Provider>
	);
}

/** `show` y `dismiss` de la cola de avisos. Solo dentro de `ToastProvider`. */
export function useToast(): ToastApi {
	const api = useContext(ToastContext);
	if (!api) throw new Error("useToast needs a ToastProvider above it: wrap the app in <ToastProvider>.");
	return api;
}
