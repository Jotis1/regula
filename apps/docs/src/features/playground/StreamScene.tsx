// StreamScene en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
// The headline is an `<h2>` here: the page of the guide already has its `<h1>` (SEO-004). The code of the example does
// not show it: in a scene for OBS, the headline keeps its `<h1>`.
import { ChatBox, StreamScene, type StreamSceneProps } from "@jotis-me/react";
import { DEMO_CHAT, DEMO_EMOTES } from "../../lib/chat-demo";
import type { Tweak } from "../../lib/playground";
import { data, node } from "./lib/options";

export function Component(props: StreamSceneProps) {
	return <StreamScene headingLevel={2} {...props} />;
}

export const tweaks: Record<string, Tweak> = {
	aside: {
		kind: "content",
		options: [
			node(
				"El chat",
				<ChatBox messages={DEMO_CHAT} emotes={DEMO_EMOTES} size="lg" width="100%" height="100%" />,
				'<ChatBox messages={[{ user: "TioBigotes", text: "Bienvenidos todos." }]} size="lg" width="100%" height="100%" />',
				["ChatBox"],
			),
		],
	},
	facts: {
		kind: "content",
		options: [
			data("Tres datos", [
				{ label: "Hoy jugamos a", value: "Cuatro paredes" },
				{ label: "Próximo directo", value: "Jueves a las 22:00" },
				{ label: "Sígueme en", value: "twitch.tv/tucanal" },
			]),
			data("Un dato", [{ label: "Próximo directo", value: "Jueves a las 22:00" }]),
		],
	},
};
