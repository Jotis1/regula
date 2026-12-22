import { Badge } from "@jotis-me/react";

export const accessibility = {
	"status-with-word": () => (
		<>
			<Badge color="success" dot>
				Pagado
			</Badge>
			<Badge color="error" dot>
				Vencido
			</Badge>
		</>
	),
	"status-only-color": () => (
		<>
			<span className="size-2.5 rounded-full bg-fg-success-primary" />
			<span className="size-2.5 rounded-full bg-fg-error-primary" />
		</>
	),
	"text-with-contrast": () => <p className="text-sm text-tertiary">Actualizado hace 5 minutos</p>,
	"text-without-contrast": () => (
		<p className="text-sm text-fg-quaternary opacity-50">Actualizado hace 5 minutos</p>
	),
};
