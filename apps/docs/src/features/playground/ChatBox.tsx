// ChatBox in the interactive example: one file per component so that each page loads only its own (design D4).
// With `animate`, the chat of the example receives a message every 2.5 s in a sliding window of 8, as in a live stream:
// if none came in, the animation would not be seen (design D9 of add-live-interaction-pieces). The timer belongs to the
// site and not to the component: the code of the example still shows only `<ChatBox messages={…} animate />`.
// `onSelect` is a function and does not cross from Astro: it is chosen as «Seleccionable», and the wrapper keeps the
// chosen one.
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
		options: [{ label: "Seleccionable", value: true, code: "(message) => console.log(message.id)" }],
	},
	selectedId: { kind: "hidden" },
};

export { ChatBoxPlayground as Component };
