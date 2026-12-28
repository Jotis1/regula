// BlogPostCard en el ejemplo interactivo (un fichero por componente: design D4): la imagen es un nodo, que se elige
// entre opciones preparadas.
import { BlogPostCard, type BlogPostCardProps } from "@jotis-me/react";
import type { Tweak } from "../../lib/playground";
import { data } from "./lib/options";
import { HARBOUR, HILLS, PORTRAIT, photo } from "./lib/photos";

/** In a page, the vertical cards go in columns, and the horizontal one takes the whole row. */
export function Component(props: BlogPostCardProps) {
	return (
		<div className={`mx-auto ${props.orientation === "horizontal" ? "" : "max-w-96"}`}>
			<BlogPostCard {...props} />
		</div>
	);
}

const AUTHOR = { name: "Arthur Dent", date: "29 oct 2026" };

export const tweaks: Record<string, Tweak> = {
	image: {
		kind: "content",
		options: [
			photo("Portada", HARBOUR, "/blog/puerto.jpg"),
			photo("Otra portada", HILLS, "/blog/sierra.jpg"),
		],
	},
	author: {
		kind: "content",
		options: [
			data("Con iniciales", AUTHOR),
			{
				label: "Con foto",
				value: { ...AUTHOR, avatar: PORTRAIT },
				code: '{ name: "Arthur Dent", avatar: "/equipo/arthur.jpg", date: "29 oct 2026" }',
			},
		],
	},
	tags: {
		kind: "content",
		options: [
			data("Una etiqueta", [{ label: "Ahorro", color: "brand" }]),
			data("Tres etiquetas", [
				{ label: "Ahorro", color: "brand" },
				{ label: "Sueldo", color: "blue" },
				{ label: "Hábitos", color: "pink" },
			]),
		],
	},
};
