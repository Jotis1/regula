// Slideout en el ejemplo interactivo (un fichero por componente: design D4): las acciones y lo que va al pie a la
// izquierda son nodos, que se eligen entre opciones preparadas. It is painted inside the canvas: its code does not
// say so, because in an app it covers the page.
import { Button, DataList, Input, Slideout, type SlideoutProps } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";

export function Component(props: SlideoutProps) {
	return <Slideout contained {...props} />;
}

const GUARDAR_Y_CANCELAR = [
	"<>",
	'\t<Button hierarchy="secondary">Cancelar</Button>',
	"\t<Button>Guardar</Button>",
	"</>",
].join("\n");

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			{
				label: "Detalle",
				value: (
					<DataList
						items={[
							{ label: "Importe", value: "650,00 €" },
							{ label: "Fecha", value: "1 de octubre" },
							{ label: "Categoría", value: "Casa" },
						]}
					/>
				),
				code: [
					"<DataList",
					"\titems={[",
					'\t\t{ label: "Importe", value: "650,00 €" },',
					'\t\t{ label: "Fecha", value: "1 de octubre" },',
					'\t\t{ label: "Categoría", value: "Casa" },',
					"\t]}",
					"/>",
				].join("\n"),
				imports: ["DataList"],
			},
			{
				label: "Formulario",
				value: (
					<div className="flex flex-col gap-4">
						<Input label="Concepto" defaultValue="Alquiler" />
						<Input label="Importe" defaultValue="650,00" />
					</div>
				),
				code: [
					'<div className="flex flex-col gap-4">',
					'\t<Input label="Concepto" defaultValue="Alquiler" />',
					'\t<Input label="Importe" defaultValue="650,00" />',
					"</div>",
				].join("\n"),
				imports: ["Input"],
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Guardar y cancelar",
				value: (
					<>
						<Button hierarchy="secondary">Cancelar</Button>
						<Button>Guardar</Button>
					</>
				),
				code: GUARDAR_Y_CANCELAR,
				imports: ["Button"],
			},
			{
				label: "Solo guardar",
				value: <Button>Guardar</Button>,
				code: "<Button>Guardar</Button>",
				imports: ["Button"],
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
		],
	},
};
