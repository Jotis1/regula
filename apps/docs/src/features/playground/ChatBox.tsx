// ChatBox en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
// Con `animate`, el chat del ejemplo recibe un mensaje cada 2,5 s en ventana deslizante de 8, como en un directo: si no
// entrara ninguno, la animación no se vería (design D9 de add-live-interaction-pieces). El temporizador es de la web y
// no del componente: el código del ejemplo sigue enseñando solo `<ChatBox messages={…} animate />`.
// `onSelect` es una función y no cruza de Astro: se elige como «Seleccionable», y el envoltorio guarda el elegido.
import { ChatBox, type ChatBoxProps, type ChatMessage } from "@jotis-me/react";
import { useEffect, useState } from "react";
import { DEMO_CHAT } from "../../lib/chat-demo";
import type { Tweak } from "../../lib/playground";
import { EMOTES } from "./lib/chat";
import { data } from "./lib/options";

const FEED_MS = 2500;
const WINDOW = 8;

function ChatBoxPlayground({
	onSelect,
	selectedId: _selectedId,
	...props
}: Omit<ChatBoxProps, "onSelect"> & { onSelect?: unknown }) {
	const { animate, messages } = props;
	const [extra, setExtra] = useState<ChatMessage[]>([]);
	const [selected, setSelected] = useState<string | number>();
	useEffect(() => {
		setExtra([]);
		if (!animate) return;
		let n = 0;
		const id = setInterval(() => {
			const next: ChatMessage = {
				...(DEMO_CHAT[n % DEMO_CHAT.length] as ChatMessage),
				id: `feed-${n}`,
			};
			n += 1;
			setExtra((prev) => [...prev, next].slice(-WINDOW));
		}, FEED_MS);
		return () => clearInterval(id);
	}, [animate]);
	return (
		<ChatBox
			{...props}
			messages={[...(messages ?? []), ...extra].slice(-WINDOW)}
			onSelect={onSelect != null ? (m) => setSelected(m.id) : undefined}
			selectedId={onSelect != null ? selected : undefined}
		/>
	);
}

export const tweaks: Record<string, Tweak> = {
	messages: {
		kind: "content",
		options: [
			data("Cuatro mensajes", [
				{ id: 1, user: "TioBigotes", tone: "sky", badges: ["mod"], text: "Bienvenidos todos." },
				{
					id: 2,
					user: "lucia_pixel",
					tone: "pink",
					badges: ["sub"],
					text: "Esa jugada la he visto yo.",
				},
				{
					id: 3,
					platform: "youtube",
					type: "superChat",
					user: "Zaphod en Directo",
					amount: 20,
					text: "Para el café.",
				},
				{
					id: 4,
					platform: "twitch",
					user: "fordXL",
					tone: "emerald",
					text: "La mejor jugada del año gatoHype",
					replyTo: { user: "lucia_pixel", text: "Esa jugada la he visto yo." },
				},
			]),
			data(
				"Un chat lleno",
				DEMO_CHAT.map((message, i) => ({ id: i + 1, ...message })),
			),
		],
	},
	emotes: { kind: "content", options: [EMOTES] },
	onSelect: {
		kind: "content",
		options: [{ label: "Seleccionable", value: true, code: "(message) => setSelected(message.id)" }],
	},
	selectedId: { kind: "hidden" },
};

export { ChatBoxPlayground as Component };
