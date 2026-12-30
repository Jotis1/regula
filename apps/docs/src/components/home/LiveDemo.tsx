// A stream to try on the home: whoever visits sends an event and sees its alert, its line in the chat and the goal.
import {
	Button,
	CamFrame,
	ChatBox,
	type ChatMessage,
	StreamAlert,
	StreamGoal,
	StreamStatus,
} from "@jotis-me/react";
import { Heart, MessageHeartCircle, PauseCircle, PlayCircle, UsersRight } from "@untitledui/icons";
import { useCallback, useEffect, useRef, useState } from "react";
import camera from "../../assets/photos/camara.webp?url";
import game from "../../assets/photos/juego.webp?url";
import { fill } from "../../lib/i18n";
import type { HomeTexts } from "../../lib/i18n/es/home";
import type { EventId } from "./live";

const ICONS = { follow: Heart, raid: UsersRight, superChat: MessageHeartCircle };
const IDS = Object.keys(ICONS) as EventId[];
/** Lines kept in the chat: more than fit, so none is seen to go. */
const KEPT = 24;
const TALK_MS = 2200;
const ALERT_MS = 5000;
/** A little longer than the 200 ms that `StreamAlert` takes to leave. */
const LEAVE_MS = 220;

/** The width at which the scene is drawn. It is only scaled, so it is the same picture at any width. */
const BASE = 1280;

interface LiveDemoProps {
	texts: HomeTexts["live"];
	/** The scene keeps a width at which the chat is read, and on a phone it scrolls sideways. */
	large?: boolean;
}

export function LiveDemo({ texts, large = false }: LiveDemoProps) {
	const { events, talk, goal } = texts;
	const box = useRef<HTMLDivElement>(null);
	const count = useRef(talk.length);
	const [width, setWidth] = useState(0);
	const [seen, setSeen] = useState(false);
	const [playing, setPlaying] = useState(false);
	const [alert, setAlert] = useState<{ key: number; id: EventId; leaving?: boolean }>();
	const [chat, setChat] = useState<ChatMessage[]>(() => talk.map((line, id) => ({ ...line, id })));
	const [followers, setFollowers] = useState(842);

	useEffect(() => {
		const el = box.current;
		if (!el) return;
		setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
		const size = new ResizeObserver(() => setWidth(el.clientWidth));
		const view = new IntersectionObserver(([entry]) => setSeen(entry?.isIntersecting ?? false));
		size.observe(el);
		view.observe(el);
		return () => {
			size.disconnect();
			view.disconnect();
		};
	}, []);

	const say = useCallback((line: Omit<ChatMessage, "id">) => {
		const id = count.current++;
		setChat((lines) => [...lines, { ...line, id }].slice(-KEPT));
		return id;
	}, []);

	useEffect(() => {
		if (!playing || !seen) return;
		const timer = setInterval(() => {
			const line = talk[count.current % talk.length];
			if (line) say(line);
		}, TALK_MS);
		return () => clearInterval(timer);
	}, [playing, seen, say, talk]);

	useEffect(() => {
		if (!alert) return;
		const timer = setTimeout(
			() => setAlert(alert.leaving ? undefined : { ...alert, leaving: true }),
			alert.leaving ? LEAVE_MS : ALERT_MS,
		);
		return () => clearTimeout(timer);
	}, [alert]);

	const send = (id: EventId) => {
		setAlert({ key: say(events[id].line), id });
		if (id === "follow") setFollowers((n) => Math.min(n + 1, goal));
	};

	return (
		<div className="overflow-hidden rounded-2xl border border-secondary bg-secondary" data-live>
			<div
				className={
					large
						? "overflow-x-auto focus-visible:shadow-focus-ring focus-visible:outline-none"
						: undefined
				}
				{...(large && { role: "region", "aria-label": texts.region, tabIndex: 0 })}
			>
				<div
					ref={box}
					className={`dark-mode relative aspect-video overflow-hidden bg-primary ${large ? "portrait:min-w-225" : ""}`}
				>
					<img
						src={game}
						alt=""
						loading="lazy"
						className="absolute inset-0 size-full object-cover opacity-80"
					/>
					{/* It waits for the first measure, so it is never seen at another size */}
					{width > 0 && (
						<div
							className="absolute top-0 left-0 aspect-video origin-top-left"
							style={{ width: BASE, transform: `scale(${width / BASE})` }}
						>
							<div className="absolute top-6 left-6">
								<StreamStatus
									status="live"
									viewers={texts.watching}
									locale={texts.locale}
									uptime="2:14:07"
									labels={{
										live: texts.status,
										viewers: texts.viewers,
										uptime: texts.onAir,
									}}
								/>
							</div>
							<div className="absolute bottom-6 left-6">
								<StreamGoal
									label={texts.followers}
									current={followers}
									goal={goal}
									locale={texts.locale}
									width={380}
									labels={{
										done: texts.done,
										remaining: (n) => fill(texts.remaining, { n }),
									}}
								/>
							</div>
							<div className="absolute right-102 bottom-6">
								<CamFrame width={320} name={texts.channel}>
									<img
										src={camera}
										alt=""
										loading="lazy"
										className="absolute inset-0 size-full object-cover"
									/>
								</CamFrame>
							</div>
							<div className="absolute top-6 right-6 bottom-6 w-90">
								<ChatBox
									messages={chat}
									locale={texts.locale}
									aria-label={texts.chat}
									size="sm"
									width="100%"
									height="100%"
									translucent
									animate
								/>
							</div>
							<div className="absolute top-32.5 right-102 left-6 flex justify-center">
								{alert && (
									<StreamAlert
										key={alert.key}
										{...events[alert.id].alert}
										locale={texts.locale}
										labels={{
											follow: { name: texts.follower },
											raid: { name: texts.raid, unit: () => texts.viewers },
										}}
										motion={alert.leaving ? "exit" : "enter"}
									/>
								)}
							</div>
						</div>
					)}
				</div>
			</div>
			<div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">
				<div className="flex items-center justify-between gap-3">
					<span className="text-sm font-semibold text-secondary">{texts.send}</span>
					<Button
						hierarchy="tertiary"
						size="sm"
						iconLeading={playing ? PauseCircle : PlayCircle}
						onClick={() => setPlaying(!playing)}
					>
						{playing ? texts.pause : texts.resume}
					</Button>
				</div>
				<div className="grid grid-cols-3 gap-2 sm:flex sm:gap-3">
					{IDS.map((id) => (
						<Button
							key={id}
							hierarchy="secondary"
							size="sm"
							iconLeading={ICONS[id]}
							onClick={() => send(id)}
							className="max-sm:w-full max-sm:[&_svg]:hidden"
						>
							{events[id].name}
						</Button>
					))}
				</div>
			</div>
		</div>
	);
}
