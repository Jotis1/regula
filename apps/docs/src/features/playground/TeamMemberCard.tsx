// TeamMemberCard en el ejemplo interactivo (un fichero por componente: design D4): la foto y las redes son nodos, que
// se eligen entre opciones preparadas.
import { TeamMemberCard, type TeamMemberCardProps } from "@jotis-me/react";
import arthur from "../../assets/photos/arthur.webp?url";
import face from "../../assets/photos/arthur-avatar.webp?url";
import type { Tweak } from "../../lib/playground";
import { photo } from "./lib/photos";
import { SOCIAL } from "./lib/social";

/** In a page, the cards go in columns. Only the one with the photo on the left is wide. */
export function Component(props: TeamMemberCardProps) {
	return (
		<div className={`mx-auto ${props.variant === "image-left" ? "max-w-160" : "max-w-80"}`}>
			<TeamMemberCard {...props} />
		</div>
	);
}

export const tweaks: Record<string, Tweak> = {
	avatar: {
		kind: "content",
		options: [{ label: "Con foto", value: face, code: '"/equipo/arthur.jpg"' }],
	},
	image: {
		kind: "content",
		options: [photo("Foto", arthur, "/equipo/arthur.jpg", "Arthur Dent")],
	},
	socials: { kind: "content", options: [SOCIAL] },
	href: {
		kind: "content",
		options: [{ label: "Con enlace", value: "#", code: '"/equipo/arthur/"' }],
	},
};
