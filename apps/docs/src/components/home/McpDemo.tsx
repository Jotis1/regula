// Three questions to the MCP server, for the home: a conversation that whoever visits walks through, part by part. The answers are the server's own, taken at build time
// (`lib/home-mcp.ts`); what the agent does with them is the example.
import {
	Badge,
	Button,
	CodeSnippet,
	Message,
	PaginationDots,
	Spotlight,
	Tabs,
	Toggle,
} from "@jotis-me/react";
import { PauseCircle, PlayCircle } from "@untitledui/icons";
import { lazy, type ReactNode, Suspense, useEffect, useRef, useState } from "react";
import type { Asked, HomeAnswers } from "../../lib/home-mcp";

const DatePicker = lazy(() => import("./HeavyFields").then((m) => ({ default: m.DatePicker })));

interface Found {
	components: { name: string; description: string }[];
}
interface Rule {
	id: string;
	title: string;
	statement: string;
	rationale: string;
}
interface Changes {
	from: string;
	latest: string;
	breaking: string[];
	versions: { version: string; changes: { kind: string; breaking: boolean; text: string }[] }[];
}

/** The first line of a Markdown text, without its marks. */
const plain = (text: string) => (text.split("\n")[0] ?? "").replace(/`|\*\*/g, "");

const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
	<div className={`rounded-xl border border-secondary bg-primary p-4 ${className}`}>{children}</div>
);

/** What happens in each part of the conversation, in order. */
const STEPS = [
	"Pides lo que quieres, con tus palabras. No hace falta nombrar Regula.",
	"Antes de escribir código, tu agente pregunta al servidor MCP.",
	"Regula responde con lo que está publicado en esta web.",
	"Con la respuesta delante, tu agente hace el cambio.",
];
/** Time to read one part before the next. */
const STEP_MS = 5000;
const AGENT = { author: "Tu agente", avatar: { initials: "IA" } };

interface Case {
	id: string;
	label: string;
	/** What the person asks the agent for. */
	wish: string;
	/** What the agent says before it asks. */
	first: string;
	asked: Asked;
	/** The answer, drawn. */
	reads: ReactNode;
	/** What the agent does with it. */
	does: string;
	result?: ReactNode;
}

function casesOf({ component, standard, version }: HomeAnswers): Case[] {
	const found: Found = JSON.parse(component.raw);
	const rule: Rule = JSON.parse(standard.raw);
	const changes: Changes = JSON.parse(version.raw);
	const breaks = changes.breaking.length > 0;
	return [
		{
			id: "component",
			label: "Un componente",
			wish: "Pon un campo para la fecha de entrega.",
			first: "Miro si ya hay uno.",
			asked: component,
			reads: (
				<ul className="m-0 flex list-none flex-col gap-2 p-0">
					{found.components.map((c) => (
						<li key={c.name}>
							<Card>
								<strong className="font-mono text-sm text-primary">{c.name}</strong>
								<p className="m-0 mt-1 text-sm text-tertiary">{plain(c.description)}</p>
							</Card>
						</li>
					))}
				</ul>
			),
			does: "Ya hay un DatePicker. Lo uso en vez de hacer otro.",
			result: (
				<Card className="w-80 max-w-full">
					<Suspense fallback={<div className="h-16.5" />}>
						<DatePicker label="Fecha de entrega" placeholder="Elige una fecha" />
					</Suspense>
				</Card>
			),
		},
		{
			id: "standard",
			label: "Una norma",
			wish: "Añade un botón para publicar al lado de guardar.",
			first: "Miro qué dice la norma de los botones.",
			asked: standard,
			reads: (
				<Card>
					<div className="flex flex-wrap items-center gap-2">
						<Badge color="gray">{rule.id}</Badge>
						<strong className="text-sm text-primary">{rule.title}</strong>
					</div>
					<p className="m-0 mt-2 text-sm text-tertiary">{plain(rule.statement)}</p>
					<p className="m-0 mt-2 text-sm text-tertiary">{plain(rule.rationale)}</p>
				</Card>
			),
			does: "Publicar es la acción principal, así que Guardar pasa a secundario.",
			result: (
				<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
					<Card className="flex flex-col gap-3">
						<Badge color="error" className="self-start">
							Lo que habría hecho
						</Badge>
						{/* Two main actions, on purpose: a picture of the mistake, not buttons to press */}
						<div className="flex flex-wrap gap-2" inert>
							<Button size="sm">Guardar</Button>
							<Button size="sm">Publicar</Button>
						</div>
					</Card>
					<Card className="flex flex-col gap-3">
						<Badge color="success" className="self-start">
							Lo que hace
						</Badge>
						<div className="flex flex-wrap gap-2" inert>
							<Button size="sm" hierarchy="secondary">
								Guardar
							</Button>
							<Button size="sm">Publicar</Button>
						</div>
					</Card>
				</div>
			),
		},
		{
			id: "version",
			label: "Una versión",
			wish: `Actualiza Regula. Estamos en la ${changes.from}.`,
			first: "Miro qué ha cambiado desde entonces.",
			asked: version,
			reads: (
				<Card>
					<div className="flex flex-wrap items-center gap-2">
						<strong className="text-sm text-primary">
							De la {changes.from} a la {changes.latest}
						</strong>
						<Badge color={breaks ? "error" : "success"}>
							{breaks ? "Hay cambios que rompen" : "Nada que rompa"}
						</Badge>
					</div>
					<ul className="m-0 mt-3 flex list-none flex-col gap-2 p-0">
						{changes.versions
							.flatMap((v) => v.changes)
							.map((c) => (
								<li key={c.text} className="flex items-start gap-2 text-sm text-tertiary">
									<Badge
										color={c.breaking ? "error" : c.kind === "patch" ? "gray" : "brand"}
										className="shrink-0"
									>
										{c.breaking ? "Rompe" : c.kind === "patch" ? "Arreglo" : "Novedad"}
									</Badge>
									<span>{plain(c.text)}</span>
								</li>
							))}
					</ul>
				</Card>
			),
			does: breaks
				? `La ${changes.breaking.join(" y la ")} cambia algo que usas. Lo adapto y después subo la versión.`
				: "Nada rompe: subo la versión sin tocar tu código.",
		},
	];
}

export function McpDemo({ answers }: { answers: HomeAnswers }) {
	const [id, setId] = useState("component");
	const [raw, setRaw] = useState(false);
	const [step, setStep] = useState(0);
	const [playing, setPlaying] = useState(false);
	const [seen, setSeen] = useState(false);
	/** The focus is on something of the conversation: whoever is trying it is not hurried. */
	const [busy, setBusy] = useState(false);
	const parts = useRef<HTMLOListElement>(null);

	useEffect(() => {
		const el = parts.current;
		if (!el) return;
		setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
		const view = new IntersectionObserver(([entry]) => setSeen(entry?.isIntersecting ?? false), {
			threshold: 0.5,
		});
		view.observe(el);
		return () => view.disconnect();
	}, []);

	const cases = casesOf(answers);
	const shown = cases.find((c) => c.id === id);
	if (!shown) return null;

	const last = step === STEPS.length - 1;
	const go = (next: number) => {
		setStep(next);
		// On a phone the conversation scrolls in its own box, so moving to a part never moves the page
		const box = parts.current;
		const part = box?.children[next] as HTMLElement | undefined;
		if (!box || !part) return;
		const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
		box.scrollTo({ top: part.offsetTop - 24, behavior: calm ? "instant" : "smooth" });
	};
	/** It goes through the parts once and stops at the end. */
	const advance = () => (last ? setPlaying(false) : go(step + 1));
	const toggle = () => {
		if (!playing && last) go(0);
		setPlaying(!playing);
	};
	const conversation = [
		<Message key="wish" sent>
			{shown.wish}
		</Message>,
		<Message
			key="call"
			{...AGENT}
			footer={
				<code className="self-start rounded-lg border border-secondary bg-secondary px-3 py-2 font-mono text-sm wrap-anywhere text-secondary">
					{shown.asked.call}
				</code>
			}
		>
			{shown.first}
		</Message>,
		<div key="answer" className="flex flex-col gap-3">
			<span className="text-sm font-medium text-secondary">Regula</span>
			{raw ? (
				<CodeSnippet language="json" lineNumbers={false} code={shown.asked.raw} maxHeight={280} />
			) : (
				shown.reads
			)}
			<Toggle size="sm" label="Ver la respuesta tal cual" checked={raw} onChange={setRaw} />
		</div>,
		<div key="end" className="flex flex-col gap-3">
			<Message {...AGENT}>{shown.does}</Message>
			{shown.result}
		</div>,
	];

	return (
		<div className="overflow-hidden rounded-2xl border border-secondary bg-primary" data-mcp>
			<div className="overflow-x-auto border-b border-secondary px-3 pt-3 sm:px-5">
				<Tabs
					aria-label="Casos"
					size="sm"
					items={cases.map((c) => ({ id: c.id, label: c.label }))}
					value={id}
					onChange={(next) => {
						setId(next);
						setRaw(false);
						go(0);
						// It had reached the end: the new case plays too
						if (last && !playing) setPlaying(true);
					}}
				/>
			</div>
			<ol
				ref={parts}
				onFocus={() => setBusy(true)}
				onBlur={() => setBusy(false)}
				className="relative mx-auto my-0 flex w-full max-w-200 list-none flex-col gap-8 px-5 py-8 max-sm:h-120 max-sm:overflow-y-auto sm:px-8"
			>
				{conversation.map((part, i) => (
					<li
						key={part.key}
						aria-current={i === step ? "step" : undefined}
						className={`flex ${i === 0 ? "justify-end" : ""}`}
					>
						<Spotlight
							active={i === step}
							// Narrower on a phone, where its box would cut it
							note={<span className="block max-sm:w-46">{STEPS[i]}</span>}
							notePlacement={i === STEPS.length - 1 ? "top" : "bottom"}
						>
							{part}
						</Spotlight>
					</li>
				))}
			</ol>
			<div className="flex items-center justify-between gap-3 border-t border-secondary bg-secondary px-5 py-3">
				<PaginationDots
					variant="line"
					total={STEPS.length}
					current={step + 1}
					onChange={(page) => go(page - 1)}
					onFilled={advance}
					fillMs={STEP_MS}
					paused={!playing || !seen || busy}
					aria-label="Partes de la conversación"
					labels={{ goTo: (n, total) => `Ir a la parte ${n} de ${total}` }}
				/>
				<Button
					hierarchy="tertiary"
					size="sm"
					iconLeading={playing ? PauseCircle : PlayCircle}
					onClick={toggle}
				>
					{playing ? "Pausar" : last ? "Volver a empezar" : "Seguir"}
				</Button>
			</div>
		</div>
	);
}
