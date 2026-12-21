// ToastProvider en el ejemplo interactivo (un fichero por componente: design D4). Su punto de partida da en `children`
// el aviso elegido ({ button, notice }); aquí se convierte en el botón que lo lanza, porque el proveedor solo pinta la
// región. La región se pinta en su sitio en lugar de fija a la ventana.
import { Button, type NotificationProps, ToastProvider, useToast } from "@jotis-me/react";
import type { ComponentProps } from "react";

interface Choice {
	button: string;
	notice: NotificationProps;
}

function Launch({ button, notice }: Choice) {
	const { show } = useToast();
	return (
		<Button hierarchy="secondary" onClick={() => show(notice)}>
			{button}
		</Button>
	);
}

function ToastProviderInPlace({
	children,
	...props
}: Omit<ComponentProps<typeof ToastProvider>, "children"> & { children?: Choice }) {
	return (
		<div className="flex min-h-72 w-full flex-col items-start gap-4">
			<ToastProvider {...props} className="static items-start">
				{children ? <Launch {...children} /> : null}
			</ToastProvider>
		</div>
	);
}

export { ToastProviderInPlace as Component };
