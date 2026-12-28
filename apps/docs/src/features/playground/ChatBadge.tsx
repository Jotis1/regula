// ChatBadge en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
import type { Tweak } from "../../lib/playground";

export { ChatBadge as Component } from "@jotis-me/react";

// color-fijo: the badge of a channel is art, not interface
const OWN = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect width="72" height="72" rx="12" fill="#ff8a4c"/><path d="M14 16l14 9h16l14-9v24a22 18 0 0 1-44 0z" fill="#1a1626"/><circle cx="28" cy="38" r="4" fill="#fff"/><circle cx="44" cy="38" r="4" fill="#fff"/></svg>')}`;

export const tweaks: Record<string, Tweak> = {
	src: {
		kind: "content",
		options: [{ label: "La del canal", value: OWN, code: '"/insignias/12-meses.png"' }],
	},
};
