// Puertos de las vistas previas de Stream de la guía (reference/components/*/preview.html). Todas ponen la página
// entera en oscuro (`data-theme="dark"` en <html>): la página de comparación hace lo mismo (`DARK_PREVIEWS`).

import {
	Button,
	CamFrame,
	ChannelBanner,
	ChannelPanel,
	ChatBadge,
	type ChatBadgeType,
	ChatBox,
	type ChatMessage,
	NowPlaying,
	StreamAlert,
	StreamCountdown,
	StreamCounter,
	type StreamEventItem,
	StreamEvents,
	StreamGoal,
	StreamMeter,
	StreamPinnedMessage,
	StreamPoll,
	StreamScene,
	StreamStatus,
	TransparencyGrid,
} from "@jotis-me/react";
import { ArrowRight, Calendar, ShieldTick, User01, Zap } from "@untitledui/icons";
import { useState } from "react";
import { DEMO_CHAT, DEMO_EMOTES } from "../../../lib/chat-demo";

export function StreamAlertExample() {
	const [n, setN] = useState(0);
	const state = n ? "enter" : undefined;
	return (
		<div>
			{/* From the quietest to the loudest: a pill, cards and the big one. The key plays the entrance again */}
			<div key={n} className="flex flex-col items-start gap-4">
				<div className="flex flex-wrap gap-4">
					<StreamAlert user="lucia_pixel" platform="twitch" state={state} />
					<StreamAlert type="subscriber" user="Ford Retro" platform="youtube" state={state} />
					<StreamAlert type="redemption" user="fordXL" reward="Hidratarse" state={state} />
				</div>
				<div className="flex flex-wrap items-start gap-4">
					<StreamAlert
						type="sub"
						user="fordXL"
						tier={1}
						message="Primera vez que me suscribo a algo que no es una plataforma de series."
						state={state}
					/>
					<StreamAlert
						type="superChat"
						user="Zaphod en Directo"
						amount={5}
						message="Para el café. Que se note la ojera."
						platform="youtube"
						state={state}
					/>
				</div>
				<StreamAlert type="raid" user="TioBigotes" amount={1284} platform="twitch" state={state} />
				<div className="flex w-[320px] flex-col gap-4">
					<StreamAlert type="follow" user="un_nombre_de_25_letras_xx" platform="twitch" />
					<StreamAlert type="gift" user="un_nombre_de_25_letras_xx" amount={5} />
					<StreamAlert
						type="donation"
						user="un_nombre_de_25_letras_xx"
						amount={12345.5}
						message="Y otra más."
					/>
				</div>
			</div>
			<div className="mt-4">
				<Button hierarchy="secondary" size="sm" onClick={() => setN(n + 1)}>
					Repetir entrada
				</Button>
			</div>
		</div>
	);
}

const EVENTS: StreamEventItem[] = [
	{ type: "follow", user: "lucia_pixel", time: "ahora" },
	{ type: "superChat", user: "Zaphod en Directo", amount: 50, time: "2 min", platform: "youtube" },
	{ type: "raid", user: "TioBigotes", amount: 1284, time: "9 min", platform: "twitch" },
	{ type: "resub", user: "fordXL", months: 14, time: "12 min" },
	{ type: "gift", user: "ElSilencioso", amount: 5, time: "20 min" },
	{ type: "bits", user: "Pixel_Panda", amount: 500, time: "31 min" },
	{ type: "sub", user: "cafeconleche", time: "40 min" },
];

// Estas tres vistas previas usan 24px de margen; la página de comparación pone 16.
export function StreamEventsExample() {
	return (
		<div className="flex items-start gap-6 p-2 max-sm:flex-wrap">
			<StreamEvents items={EVENTS} max={7} animate />
			<StreamEvents title="Hoy" items={EVENTS.slice(0, 3)} width={300} />
		</div>
	);
}

export function StreamStatusExample() {
	return (
		<div className="flex flex-col items-start gap-4 p-2">
			<StreamStatus status="live" viewers={1284} uptime="2:14:05" category="Just Chatting" />
			<StreamStatus viewers={{ twitch: 842, youtube: 516 }} uptime="2:14:05" />
			<StreamStatus status="rerun" category="Reemisión del jueves" />
			<StreamStatus status="offline" />
		</div>
	);
}

// Channel, support, moments and platform
const BADGES: ChatBadgeType[][] = [
	["broadcaster", "verified", "mod", "leadMod", "vip", "artist"],
	["sub", "founder", "member", "gifter", "giftLeader", "bits", "bitsLeader", "hype", "charity"],
	["predictions", "moments", "anniversary"],
	[
		"prime",
		"turbo",
		"noAudio",
		"noVideo",
		"bot",
		"developer",
		"extension",
		"staff",
		"admin",
		"globalMod",
		"ambassador",
	],
];

export function ChatBadgeExample() {
	return (
		<div className="p-2 text-sm text-secondary">
			{BADGES.map((family) => (
				<div key={family[0]} className="mb-4 flex flex-wrap gap-3">
					{family.map((type) => (
						<ChatBadge key={type} type={type} size={28} />
					))}
				</div>
			))}
			{[18, 20, 28].map((size) => (
				<div key={size} className="mb-4 flex items-center gap-3">
					<span className="w-[72px] text-tertiary">{size} px</span>
					{(["broadcaster", "mod", "vip", "sub", "bits"] as const).map((type) => (
						<ChatBadge key={type} type={type} size={size} />
					))}
				</div>
			))}
		</div>
	);
}

const CHAT: ChatMessage[] = [
	{
		user: "TioBigotes",
		tone: "sky",
		badges: ["mod"],
		text: "Bienvenidos todos, el sillón de la derecha es mío.",
	},
	{
		user: "lucia_pixel",
		tone: "pink",
		badges: ["sub", "vip"],
		text: "Esa jugada la he visto yo en un tutorial.",
	},
	{ user: "fordXL", tone: "emerald", badges: ["sub"], text: "Cuenta atrás para el primer susto." },
	{
		user: "Zaphod_en_Directo",
		tone: "purple",
		badges: ["bits"],
		text: "Cien bits para el café, que hace falta.",
	},
	{
		user: "ElSilencioso",
		tone: "neutral",
		text: "Llego tarde. El clip del susto está en https://jotis.me/clips.",
	},
	{
		user: "TioBigotes",
		tone: "sky",
		badges: ["mod", "sub", "vip"],
		text: "Recordad las normas, que luego me toca a mí: nada de spoilers del final, nada de mandar al streamer a la puerta equivocada y nada de gritar antes del susto.",
	},
];

// Chat seleccionable, como en un panel de control (clarify-chat-selection): uno elegido y un bot que no se puede elegir.
const SELECTABLE: ChatMessage[] = [
	{
		id: "s1",
		user: "fordXL",
		tone: "emerald",
		badges: ["sub"],
		text: "Cuenta atrás para el primer susto.",
	},
	{ id: "s2", user: "Nightbot", text: "Normas del canal en el panel.", selectable: false },
	{ id: "s3", user: "lucia_88", tone: "pink", badges: ["sub"], text: "¿Has mirado detrás del cuadro?" },
	{
		id: "s4",
		user: "TioBigotes",
		tone: "sky",
		badges: ["mod"],
		text: "Sin spoilers del final, por favor. Y nada de mandarle a la puerta equivocada, que luego nos toca a los mods.",
	},
];

export function ChatBoxExample() {
	return (
		<div className="flex flex-col gap-6 p-2">
			<div className="flex items-start gap-6 max-sm:flex-wrap">
				<ChatBox messages={CHAT} height={440} animate />
				{/* Fondo de juego de mentira, para ver la transparencia (como la vista previa) */}
				<div
					className="rounded-2xl bg-secondary p-5"
					style={{
						backgroundImage:
							"repeating-linear-gradient(135deg, var(--bg-tertiary) 0 12px, var(--bg-quaternary) 12px 24px)",
					}}
				>
					<ChatBox messages={CHAT} height={400} width={400} translucent />
				</div>
			</div>
			<ChatBox
				messages={SELECTABLE}
				width={600}
				height={280}
				fade={false}
				onSelect={() => {}}
				selectedId="s3"
				aria-label="Chat del panel de control"
			/>
			<div className="flex flex-wrap items-start gap-6">
				<ChatBox
					messages={DEMO_CHAT}
					emotes={DEMO_EMOTES}
					height={780}
					fade={false}
					aria-label="Chat de dos plataformas"
				/>
				<ChatBox
					messages={DEMO_CHAT.map((m, id) => ({ ...m, id }))}
					emotes={DEMO_EMOTES}
					size="sm"
					height={780}
					fade={false}
					onSelect={() => {}}
					selectedId={4}
					aria-label="Chat pequeño, para elegir"
				/>
				<ChatBox
					messages={DEMO_CHAT}
					emotes={DEMO_EMOTES}
					size="lg"
					width={640}
					height={960}
					fade={false}
					aria-label="Chat grande"
				/>
			</div>
		</div>
	);
}

export function CamFrameExample() {
	return (
		<div className="p-2">
			<TransparencyGrid size="md" className="rounded-2xl p-6">
				<div className="flex items-end gap-6 max-sm:flex-wrap">
					<CamFrame ratio="16:9" width={400} live name="Tu canal" role="ella/él" />
					<CamFrame ratio="4:3" width={280} name="Invitada" />
					<CamFrame ratio="1:1" width={200} name="Mod" />
				</div>
			</TransparencyGrid>
		</div>
	);
}

export function StreamPollExample() {
	const [yes, setYes] = useState(12);
	return (
		<div className="flex flex-wrap items-start gap-6 p-2">
			<StreamPoll
				width={360}
				title="¿Abro la puerta?"
				seconds={42}
				options={[
					{ id: "si", label: "Sí", votes: yes },
					{ id: "no", label: "Ni loco", votes: 30 },
				]}
			/>
			<StreamPoll
				width={360}
				variant="prediction"
				state="locked"
				title="¿Muere antes del jefe?"
				options={[
					{ id: "si", label: "Sí, seguro", votes: 4200, users: 38 },
					{ id: "no", label: "Esta vez no", votes: 1850, users: 21 },
				]}
			/>
			<StreamPoll
				width={360}
				state="ended"
				winnerId="no"
				title="¿Abro la puerta?"
				options={[
					{ id: "si", label: "Sí", votes: 18 },
					{ id: "no", label: "Ni loco", votes: 41 },
				]}
			/>
			<Button size="sm" hierarchy="secondary" onClick={() => setYes(yes + 20)}>
				20 votos a «Sí»
			</Button>
		</div>
	);
}

export function StreamCounterExample() {
	const [deaths, setDeaths] = useState(37);
	return (
		<div className="flex flex-col items-start gap-6 p-2">
			<StreamCounter
				items={[
					{ label: "Muertes", value: deaths },
					{ label: "Sustos", value: 12 },
				]}
			/>
			<StreamCounter items={[{ label: "Intentos", value: 1284 }]} />
			<Button size="sm" hierarchy="secondary" onClick={() => setDeaths(deaths + 9)}>
				Morir 9 veces
			</Button>
		</div>
	);
}

export function StreamMeterExample() {
	return (
		<div className="flex flex-wrap items-start gap-6 p-3">
			<StreamMeter label="Nivel de miedo" value={64} />
			<StreamMeter label="Nivel de miedo" value={100} full />
		</div>
	);
}

export function StreamPinnedMessageExample() {
	return (
		<div className="flex flex-wrap items-start gap-6 p-2">
			<StreamPinnedMessage
				message={{
					user: "lucia_88",
					tone: "pink",
					badges: ["sub"],
					text: "¿Has mirado detrás del cuadro?",
				}}
			/>
			<StreamPinnedMessage
				message={{
					user: "TioBigotes",
					tone: "sky",
					badges: ["mod", "vip"],
					text: "Pista para el puzle: la clave está en el reloj del pasillo, mira https://jotis.me/guia.",
				}}
			/>
		</div>
	);
}

export function StreamGoalExample() {
	const [bits, setBits] = useState(1300);
	return (
		<div className="flex flex-wrap items-start gap-6 p-2">
			<StreamGoal
				label="Tren del hype"
				icon={Zap}
				level={2 + Math.floor(bits / 5000)}
				current={bits % 5000}
				goal={5000}
				unit="bits"
			/>
			<StreamGoal label="Meta de seguidores" current={1284} goal={2000} />
			<StreamGoal label="Suscripciones del mes" current={50} goal={50} unit="subs" />
			<StreamGoal label="Café para el directo" current={0} goal={40} currency="EUR" />
			<Button size="sm" hierarchy="secondary" onClick={() => setBits(bits + 650)}>
				Echar 650 bits
			</Button>
		</div>
	);
}

export function NowPlayingExample() {
	return (
		<div className="flex flex-wrap gap-6 p-2">
			<NowPlaying title="Cuatro paredes y un techo" artist="Los Vecinos del Quinto" progress={0.42} />
			<NowPlaying title="Silencio incómodo" artist="Banda sin nombre" progress={0.9} paused />
			<NowPlaying
				title="Una canción con un título bastante más largo de lo razonable para esta tarjeta"
				artist="Artista con nombre igual de largo que la canción"
				progress={0.15}
			/>
		</div>
	);
}

export function StreamCountdownExample() {
	return (
		<div className="flex items-end gap-16 p-2 max-sm:overflow-x-auto">
			<StreamCountdown size="md" seconds={125} paused label="Pausa" />
			<StreamCountdown size="lg" seconds={600} paused label="Empezamos en" />
			<StreamCountdown size="xl" seconds={3725} paused label="Falta una hora y pico" />
		</div>
	);
}

// Como la vista previa: sin `scale`, cada escena se ajusta a su columna (y la cuenta corre).
export function StreamSceneExample() {
	return (
		<div className="grid grid-cols-2 gap-4">
			<StreamScene variant="starting" seconds={300} countdownLabel="Para empezar" />
			<StreamScene variant="brb" seconds={480} countdownLabel="Vuelvo en" />
			<StreamScene variant="ending" next="Próximo directo: jueves, 20:00" />
			<StreamScene variant="offline" next="Lunes, miércoles y viernes - 20:00" />
			<StreamScene
				className="col-span-2"
				title="Vuelvo en"
				variant="brb"
				subtitle="Café, agua y seguimos donde estábamos."
				seconds={480}
				aside={
					<ChatBox size="lg" width="100%" height="100%" messages={DEMO_CHAT} emotes={DEMO_EMOTES} />
				}
				facts={[
					{ label: "Próximo directo", value: "Jueves a las 22:00" },
					{ label: "Último apoyo", value: "Zaphod_88, 20 subs regaladas" },
					{ label: "Me ves en", value: "Twitch y YouTube" },
				]}
			/>
		</div>
	);
}

export function ChannelPanelExample() {
	return (
		<div className="flex items-start gap-6 p-2">
			<ChannelPanel
				title="Sobre el canal"
				icon={User01}
				action={{ label: "Ver todos los enlaces", icon: ArrowRight, href: "#" }}
			>
				<p>Directos tranquilos, juegos a medias y conversación sin guion.</p>
				<p>Si es tu primera vez, siéntate. Hay sitio.</p>
			</ChannelPanel>
			<ChannelPanel
				title="Horario"
				icon={Calendar}
				rows={[
					{ label: "Lunes", value: "20:00" },
					{ label: "Miércoles", value: "20:00" },
					{ label: "Viernes", value: "22:00" },
				]}
			/>
			<ChannelPanel title="Normas" icon={ShieldTick}>
				<p>Respeto, sin spoilers y sin pedir que haga lo mismo que el streamer de ayer.</p>
				<p>Los moderadores tienen la última palabra y mucha paciencia.</p>
			</ChannelPanel>
		</div>
	);
}

export function ChannelBannerExample() {
	return (
		<ChannelBanner
			name="Tu canal"
			tagline="Directos tranquilos y conversación sin guion."
			schedule={[
				{ day: "Lunes", time: "20:00" },
				{ day: "Miércoles", time: "20:00" },
				{ day: "Viernes", time: "22:00" },
			]}
		/>
	);
}
