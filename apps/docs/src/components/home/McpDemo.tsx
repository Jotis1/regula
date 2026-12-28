// Three questions to the MCP server, for the home: a session with an agent that whoever visits walks through, part by part.
// The answers are the server's own, taken at build time (`lib/home-mcp.ts`); what the agent does with them is the example.
// Only this logo: the module with all of them weighs 19 kB
import claude from "@jotis-me/assets/logos/integration/claude.svg?url";
import { Button, PaginationDots, Tabs, Terminal, type TerminalItem } from "@jotis-me/react";
import { PauseCircle, PlayCircle } from "@untitledui/icons";
import { useEffect, useRef, useState } from "react";
import type { Asked, HomeAnswers } from "../../lib/home-mcp";

interface Found {
	components: { name: string; description: string }[];
}
interface Rule {
	id: string;
	title: string;
	statement: string;
}
interface Changes {
	from: string;
	latest: string;
	breaking: string[];
	versions: { version: string; changes: { kind: string; breaking: boolean; text: string }[] }[];
}

/** The first line of a Markdown text, without its marks. */
const plain = (text: string) => (text.split("\n")[0] ?? "").replace(/`|\*\*/g, "");
/** The first sentence of a change, short enough for the console to be as tall with any version. */
export function brief(text: string): string {
	const sentence = plain(text)
		.replace(/^Cambio que rompe: /, "")
		.replace(/([.:])\s.*$/, "$1");
	return sentence.length > 90 ? `${sentence.slice(0, 90).replace(/[\s,;:]+\S*$/, "")}…` : sentence;
}
const name = (output: string): TerminalItem => ({ output: `  ${output}`, highlight: true });
const said = (output: string): TerminalItem => ({ output: `  ${output}` });

/** What happens in each part of the session, in order. */
const STEPS = [
	"Pides lo que quieres, con tus palabras. No hace falta nombrar Regula.",
	"Antes de escribir código, tu agente pregunta al servidor MCP.",
	"Regula responde con lo que está publicado en esta web.",
	"Con la respuesta delante, tu agente hace el cambio.",
];
/** Time to read one part before the next, what it takes to be written included. */
const STEP_MS = 6000;

interface Case {
	id: string;
	label: string;
	/** What the person asks the agent for. */
	wish: string;
	/** What the agent says before it asks. */
	first: string;
	asked: Asked;
	/** The answer, as it is read in a console. */
	reads: TerminalItem[];
	/** What the agent does with it. */
	does: string;
	file: string;
	diff: string;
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
			reads: [
				{ result: `${found.components.length} componentes` },
				...found.components.flatMap((c) => [name(c.name), said(plain(c.description))]),
			],
			does: "Ya hay un DatePicker. Lo uso en vez de hacer otro.",
			file: "Pedido.tsx",
			diff: '+ import { DatePicker } from "@jotis-me/react";\n+ <DatePicker label="Fecha de entrega" />',
		},
		{
			id: "standard",
			label: "Una norma",
			wish: "Añade un botón para publicar al lado de guardar.",
			first: "Miro qué dice la norma de los botones.",
			asked: standard,
			reads: [{ result: rule.id }, name(rule.title), said(plain(rule.statement))],
			does: "Publicar es la acción principal, así que Guardar pasa a secundario.",
			file: "Editor.tsx",
			diff: '- <Button>Guardar</Button>\n+ <Button hierarchy="secondary">Guardar</Button>\n+ <Button>Publicar</Button>',
		},
		{
			id: "version",
			label: "Una versión",
			wish: `Actualiza Regula. Estamos en la ${changes.from}.`,
			first: "Miro qué ha cambiado desde entonces.",
			asked: version,
			reads: [
				{ result: `De la ${changes.from} a la ${changes.latest}` },
				breaks
					? { warning: `Rompe algo: ${changes.breaking.join(", ")}` }
					: { success: "Nada que rompa" },
				...changes.versions
					.flatMap((v) => v.changes)
					.sort((a, b) => Number(b.breaking) - Number(a.breaking))
					.slice(0, 3)
					.map((c) => said(brief(c.text))),
			],
			does: breaks
				? `La ${changes.breaking.join(" y la ")} cambia algo que usas. Lo adapto y después subo la versión.`
				: "Nada rompe: subo la versión sin tocar tu código.",
			file: "package.json",
			diff: `- "@jotis-me/react": "${changes.from}"\n+ "@jotis-me/react": "${changes.latest}"`,
		},
	];
}

export function McpDemo({ answers }: { answers: HomeAnswers }) {
	const [id, setId] = useState("component");
	const [step, setStep] = useState(0);
	const [playing, setPlaying] = useState(false);
	const [seen, setSeen] = useState(false);
	/** The part writes itself when it comes on its own; asked for while it is stopped, it is there at once. */
	const [typing, setTyping] = useState(true);
	const root = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = root.current;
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
	const stopped = !playing || !seen;
	const go = (next: number, moving = playing) => {
		setTyping(moving);
		setStep(next);
	};
	/** It goes through the parts once and stops at the end. */
	const advance = () => (last ? setPlaying(false) : go(step + 1));
	const toggle = () => {
		if (!playing && last) go(0, true);
		setPlaying(!playing);
	};
	const parts: TerminalItem[][] = [
		[{ ask: shown.wish }],
		[{ agent: shown.first }, { tool: `regula ${shown.asked.call}` }],
		shown.reads,
		[{ agent: shown.does }, { file: shown.file, diff: shown.diff }],
	];

	return (
		<div ref={root} data-mcp>
			<Terminal
				title="tu agente"
				agentIcon={<img src={claude} alt="" />}
				step={step}
				typing={typing}
				paused={stopped}
				lines={parts.map((lines, i) => ({ note: STEPS[i], lines }))}
				className="min-h-224 min-[360px]:min-h-212 sm:min-h-165 xl:min-h-153"
				toolbar={
					<div className="border-b border-secondary px-3 pt-3 sm:px-5">
						<Tabs
							aria-label="Casos"
							size="sm"
							items={cases.map((c) => ({ id: c.id, label: c.label }))}
							value={id}
							onChange={(next) => {
								setId(next);
								// It had reached the end: the new case plays too
								const again = playing || last;
								go(0, again);
								setPlaying(again);
							}}
						/>
					</div>
				}
				footer={
					<div className="flex items-center justify-between gap-3 border-t border-secondary bg-secondary px-3 py-3 sm:px-5">
						<PaginationDots
							variant="line"
							total={STEPS.length}
							current={step + 1}
							onChange={(page) => go(page - 1)}
							onFilled={advance}
							fillMs={STEP_MS}
							paused={stopped}
							aria-label="Partes de la sesión"
							labels={{ goTo: (n, total) => `Ir a la parte ${n} de ${total}` }}
						/>
						<Button
							hierarchy="tertiary"
							size="sm"
							iconLeading={playing ? PauseCircle : PlayCircle}
							onClick={toggle}
						>
							{playing ? "Pausar" : last ? "Repetir" : "Seguir"}
						</Button>
					</div>
				}
			/>
		</div>
	);
}
