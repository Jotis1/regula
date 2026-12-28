// ToastProvider en el ejemplo interactivo (un fichero por componente: design D4). Su punto de partida da en `children`
// el aviso elegido ({ button, notice }); aquí se convierte en el botón que lo lanza, porque el proveedor solo pinta la
// región. La región se pinta en su sitio en lugar de fija a la ventana.
import { Button, type NotificationProps, ToastProvider, useToast } from "@jotis-me/react";
import { type ComponentProps, useEffect, useRef } from "react";

interface Choice {
	button: string;
	notice: NotificationProps;
	/** How the notice ends, once its progress gets to 100. */
	done?: Partial<NotificationProps>;
}

function Launch({ button, notice, done }: Choice) {
	const { show, update } = useToast();
	const timers = useRef(new Set<ReturnType<typeof setInterval>>());
	useEffect(() => {
		const running = timers.current;
		return () => running.forEach(clearInterval);
	}, []);
	const launch = () => {
		const id = show(notice);
		if (!done) return;
		let progress = notice.progress ?? 0;
		const timer = setInterval(() => {
			progress += 20;
			update(id, progress < 100 ? { progress } : { ...done, progress });
			if (progress >= 100) clearInterval(timer);
		}, 600);
		timers.current.add(timer);
	};
	return (
		<Button hierarchy="secondary" onClick={launch}>
			{button}
		</Button>
	);
}

function ToastProviderInPlace({
	children,
	...props
}: Omit<ComponentProps<typeof ToastProvider>, "children"> & { children?: Choice }) {
	return (
		<div className="flex min-h-72 w-full flex-col items-center gap-4">
			<ToastProvider {...props} className="static items-center overflow-visible p-0">
				{children ? <Launch {...children} /> : null}
			</ToastProvider>
		</div>
	);
}

export { ToastProviderInPlace as Component };
