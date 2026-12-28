// Modal en el ejemplo interactivo (un fichero por componente: design D4): las acciones son nodos, que se eligen entre
// opciones preparadas. It is painted inside the canvas: its code does not say so, because in an app it covers the page.
import { Button, Checkbox, Input, Modal, type ModalProps, Textarea } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export function Component(props: ModalProps) {
	return <Modal contained {...props} />;
}

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			{
				label: "Formulario corto",
				value: (
					<div className="flex flex-col gap-4">
						<Input label="Nombre" placeholder="Reforma de la cocina" />
						<Textarea label="Notas" placeholder="Qué quieres controlar" />
					</div>
				),
				code: [
					'<div className="flex flex-col gap-4">',
					'\t<Input label="Nombre" placeholder="Reforma de la cocina" />',
					'\t<Textarea label="Notas" placeholder="Qué quieres controlar" />',
					"</div>",
				].join("\n"),
				imports: ["Input", "Textarea"],
			},
			{
				label: "Una casilla",
				value: <Checkbox label="Borrar también sus archivos" />,
				code: '<Checkbox label="Borrar también sus archivos" />',
				imports: ["Checkbox"],
			},
		],
	},
	media: {
		kind: "content",
		options: [
			{
				label: "Portada",
				value: <div className="h-32 rounded-lg bg-brand-solid" />,
				code: '<div className="h-32 rounded-lg bg-brand-solid" />',
			},
		],
	},
	footerStart: {
		kind: "content",
		options: [
			{
				label: "Ayuda",
				value: <Button hierarchy="link-color">Ayuda</Button>,
				code: '<Button hierarchy="link-color">Ayuda</Button>',
				imports: ["Button"],
			},
			{
				label: "No volver a mostrar",
				value: <Checkbox label="No volver a mostrar" />,
				code: '<Checkbox label="No volver a mostrar" />',
				imports: ["Checkbox"],
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Cancelar y eliminar",
				value: (
					<>
						<Button hierarchy="secondary">Cancelar</Button>
						<Button destructive>Eliminar</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary">Cancelar</Button>',
					"\t<Button destructive>Eliminar</Button>",
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
			{
				label: "Cancelar y guardar",
				value: (
					<>
						<Button hierarchy="secondary">Cancelar</Button>
						<Button>Guardar</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary">Cancelar</Button>',
					"\t<Button>Guardar</Button>",
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
			{
				label: "Solo aceptar",
				value: <Button>Aceptar</Button>,
				code: "<Button>Aceptar</Button>",
				imports: ["Button"],
			},
		],
	},
};
