// Message en el ejemplo interactivo (un fichero por componente: design D4): lo que enseña cada tipo se elige entre
// opciones preparadas.
import { FileIcon } from "@untitledui/file-icons";
import { prepared, type Tweak } from "../../lib/playground";
import { PHOTOS } from "./lib/landscapes";

export { Message as Component } from "@jotis-me/react";

const PHOTO = PHOTOS[0]?.src;

export const tweaks: Record<string, Tweak> = {
	file: {
		kind: "content",
		options: [
			{
				label: "Con archivo",
				value: { name: "Presupuesto.pdf", size: "240 KB", icon: <FileIcon type="pdf" /> },
				code: '{ name: "Presupuesto.pdf", size: "240 KB", icon: <FileIcon type="pdf" /> }',
				imports: { "@untitledui/file-icons": ["FileIcon"] },
			},
		],
	},
	reply: { kind: "content", options: [prepared("Respuesta", "¿Hay algo por debajo de 200 €?")] },
	audio: { kind: "content", options: [prepared("Una nota de voz", { duration: "00:28" })] },
	media: {
		kind: "content",
		options: [
			{
				// For an image and for a video: the address without its ending is good for both
				label: "Un recuerdo del puerto",
				value: {
					src: PHOTO,
					poster: PHOTO,
					alt: "El puerto al amanecer",
					name: "Puerto",
					size: "2,4 MB",
				},
				code: [
					"{",
					'\tsrc: "/chat/puerto",',
					'\tposter: "/fotos/puerto.jpg",',
					'\talt: "El puerto al amanecer",',
					'\tname: "Puerto",',
					'\tsize: "2,4 MB",',
					"}",
				].join("\n"),
			},
		],
	},
	link: {
		kind: "content",
		options: [
			{
				label: "La web de Regula",
				value: {
					url: "https://regula.jotis.me",
					title: "Regula",
					description: "El sistema de diseño de jotis.me",
					image: PHOTO,
				},
				code: [
					"{",
					'\turl: "https://regula.jotis.me",',
					'\ttitle: "Regula",',
					'\tdescription: "El sistema de diseño de jotis.me",',
					'\timage: "/fotos/puerto.jpg",',
					"}",
				].join("\n"),
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			prepared("Copiar, editar y borrar", [
				{ icon: "Copy01", label: "Copiar" },
				{ icon: "Edit02", label: "Editar" },
				{ icon: "Trash01", label: "Borrar" },
			]),
		],
	},
};
