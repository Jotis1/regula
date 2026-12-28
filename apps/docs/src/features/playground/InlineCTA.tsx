// InlineCTA en el ejemplo interactivo (un fichero por componente: design D4): las acciones y la imagen son nodos, que
// se eligen entre opciones preparadas.
import { Button } from "@jotis-me/react";
import { FileIcon } from "@untitledui/file-icons";
import type { Tweak } from "../../lib/playground";

export { InlineCTA as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	file: {
		kind: "content",
		options: [
			{
				label: "Recibo",
				value: { name: "Recibo_enero_2027.pdf", size: "200 KB", icon: <FileIcon type="pdf" /> },
				code: '{ name: "Recibo_enero_2027.pdf", size: "200 KB", icon: <FileIcon type="pdf" /> }',
				imports: { "@untitledui/file-icons": ["FileIcon"] },
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Ahora no y novedades",
				value: (
					<>
						<Button hierarchy="tertiary" size="sm">
							Ahora no
						</Button>
						<Button size="sm">Novedades</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="tertiary" size="sm">Ahora no</Button>',
					'\t<Button size="sm">Novedades</Button>',
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
			{
				label: "Mejorar plan",
				value: (
					<>
						<Button hierarchy="secondary" size="sm">
							Saber más
						</Button>
						<Button size="sm">Mejorar plan</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary" size="sm">Saber más</Button>',
					'\t<Button size="sm">Mejorar plan</Button>',
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
			{
				label: "Cambiar tarjeta",
				value: <Button size="sm">Cambiar tarjeta</Button>,
				code: '<Button size="sm">Cambiar tarjeta</Button>',
				imports: ["Button"],
			},
			{
				label: "Descargar",
				value: <Button size="sm">Descargar</Button>,
				code: '<Button size="sm">Descargar</Button>',
				imports: ["Button"],
			},
		],
	},
	image: {
		kind: "content",
		options: [
			{
				label: "Portada",
				value: <div className="size-full bg-brand-solid" />,
				code: '<div className="size-full bg-brand-solid" />',
			},
		],
	},
};
