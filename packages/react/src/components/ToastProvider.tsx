"use client";

import { createContext, type ReactNode, useCallback, useContext, useMemo, useRef, useState } from "react";
import { cx } from "../internal/cx.js";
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

const ToastContext = createContext<ToastApi | null>(null);

/**
 * Cola de avisos de la app: pinta las `Notification` que se lanzan con `useToast` en una región fija abajo a la
 * derecha, apiladas, con un máximo de cinco. Cada aviso se cierra solo o con su botón, como `Notification`.
 */
export function ToastProvider({ children, labels, className }: ToastProviderProps) {
	const m = useMessages();
	const [toasts, setToasts] = useState<{ id: string; props: NotificationProps }[]>([]);
	const next = useRef(0);

	const dismiss = useCallback((id: string) => setToasts((list) => list.filter((t) => t.id !== id)), []);
	const show = useCallback((props: NotificationProps) => {
		next.current += 1;
		const id = `toast-${next.current}`;
		setToasts((list) => [...list, { id, props }].slice(-MAX_TOASTS));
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
					"pointer-events-none fixed right-4 bottom-4 left-4 z-50 flex flex-col items-end gap-3 sm:left-auto",
					className,
				)}
			>
				{toasts.map(({ id, props }) => (
					<Notification
						key={id}
						{...props}
						className={cx("pointer-events-auto", props.className)}
						onClose={() => {
							props.onClose?.();
							dismiss(id);
						}}
					/>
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
