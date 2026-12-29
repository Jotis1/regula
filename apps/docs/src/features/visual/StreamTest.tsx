// Countdown, chat and long texts for the test page `visual/stream-test`, in the three browsers.
import {
	ChannelPanel,
	ChatBadge,
	ChatBox,
	type ChatMessage,
	NowPlaying,
	StreamAlert,
	StreamCountdown,
	StreamGoal,
	StreamPinnedMessage,
	StreamStatus,
} from "@jotis-me/react";
import { useEffect, useState } from "react";

const MANY: ChatMessage[] = Array.from({ length: 30 }, (_, i) => ({
	id: i,
	user: `persona_${i}`,
	text: `Mensaje número ${i}`,
}));
const LONG = "unapalabralarguisimaquenotieneningunespacioynocabeenlacaja".repeat(2);

/** A page that is painted four times a second, with a new `Date` each time. */
function Busy() {
	const [end, setEnd] = useState<number>();
	const [, paint] = useState(0);
	useEffect(() => {
		setEnd(Date.now() + 60_000);
		const id = setInterval(() => paint((n) => n + 1), 250);
		return () => clearInterval(id);
	}, []);
	return end ? <StreamCountdown size="md" target={new Date(end)} /> : null;
}

export function StreamTest({ soon }: { soon: number }) {
	const [ends, setEnds] = useState(0);
	return (
		<div className="grid grid-cols-[minmax(0,1fr)] justify-items-start gap-6">
			<div data-case="countdown-past">
				<StreamCountdown size="md" target={soon} onEnd={() => setEnds((n) => n + 1)} />
				<output>{ends}</output>
			</div>
			<div data-case="countdown-busy" className="h-9">
				<Busy />
			</div>
			<div data-case="countdown-blocked">
				<StreamCountdown size="md" seconds={60} />
			</div>
			<div data-case="chat-many" className="max-w-full">
				<ChatBox messages={MANY} height={200} onSelect={() => {}} />
			</div>
			<div data-case="chat-odd" className="max-w-full bg-white">
				<ChatBox
					height={420}
					translucent
					emotes={{ gatoHype: { url: "/stream-test/missing.webp", width: 32, height: 32 } }}
					messages={[
						{ user: "\u202eatsil", text: "hola a todos" },
						{ user: LONG, badges: ["mod", "sub"], text: "nombre largo" },
						{ user: "ana", text: "mira gatoHype qué bien" },
						{ user: "ana", text: "sí", replyTo: { user: "lucia_88", text: "¿Vienes mañana?" } },
						{ user: "\u202eatsil", text: "se ha suscrito", type: "event", event: "sub" },
					]}
				/>
			</div>
			<div data-case="images" className="max-w-full">
				<NowPlaying title="Cuatro paredes" artist="Los Vecinos" cover="/stream-test/missing.jpg" />
				<ChatBadge src="/stream-test/missing.png" title="Fan" />
			</div>
			<div data-case="pinned" className="max-w-full">
				<StreamPinnedMessage
					message={{ user: "lucia_88", text: "", type: "superChat", amount: 50, currency: "EUR" }}
				/>
			</div>
			<div
				data-case="fits"
				className="grid w-full max-w-[480px] grid-cols-[minmax(0,1fr)] justify-items-start gap-4"
			>
				<StreamStatus
					viewers={1284}
					uptime="2:14:05"
					category="Un juego de mesa con un nombre larguísimo"
				/>
				<StreamStatus viewers={1284} category={LONG} />
				<ChannelPanel
					title={LONG}
					rows={[{ label: "Contacto", value: "un.correo.muy.largo.de.contacto@directo.example" }]}
				>
					{LONG}
				</ChannelPanel>
				<StreamAlert size="md" type="redemption" user="ana" reward={LONG} />
				<StreamAlert size="lg" type="redemption" user="ana" reward={LONG} />
				<StreamGoal label={LONG} current={50.3} goal={100} currency="EUR" />
			</div>
		</div>
	);
}
