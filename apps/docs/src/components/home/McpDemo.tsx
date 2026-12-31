// Three questions to the MCP server, for the home: a session with an agent that whoever visits walks through, part by part.
// The answers are the server's own, taken at build time (`lib/home-mcp.ts`); what the agent does with them is the example.
// Only this logo: the module with all of them weighs 19 kB
import claude from "@jotis-me/assets/logos/integration/claude.svg?url";
import { Button, PaginationDots, Tabs, Terminal, type TerminalItem } from "@jotis-me/react";
import { PauseCircle, PlayCircle } from "@untitledui/icons";
import { useEffect, useRef, useState } from "react";
import type { Asked, HomeAnswers } from "../../lib/home-mcp";
import { fill, type Lang } from "../../lib/i18n";
import type { HomeTexts } from "../../lib/i18n/es/home";
import { InLang } from "../InLang";

type McpTexts = HomeTexts["mcp"];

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
		.replace(/^(Cambio que rompe|Breaking change): /, "")
		.replace(/([.:])\s.*$/, "$1");
	return sentence.length > 60 ? `${sentence.slice(0, 60).replace(/[\s,;:]+\S*$/, "")}…` : sentence;
}
const name = (output: string): TerminalItem => ({ output: `  ${output}`, highlight: true });
const said = (output: string): TerminalItem => ({ output: `  ${output}` });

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

function casesOf({ component, standard, version }: HomeAnswers, texts: McpTexts): Case[] {
	const found: Found = JSON.parse(component.raw);
	const rule: Rule = JSON.parse(standard.raw);
	const changes: Changes = JSON.parse(version.raw);
	const breaks = changes.breaking.length > 0;
	const n = found.components.length;
	const { from, latest } = changes;
	return [
		{
			id: "component",
			...texts.component,
			asked: component,
			reads: [
				{ result: fill(texts.component.found[n === 1 ? "one" : "other"], { n }) },
				...found.components.flatMap((c) => [name(c.name), said(plain(c.description))]),
			],
		},
		{
			id: "standard",
			...texts.standard,
			asked: standard,
			reads: [{ result: rule.id }, name(rule.title), said(plain(rule.statement))],
		},
		{
			id: "version",
			label: texts.version.label,
			wish: fill(texts.version.wish, { from }),
			first: texts.version.first,
			asked: version,
			reads: [
				{ result: fill(texts.version.range, { from, latest }) },
				breaks
					? { warning: fill(texts.version.breaks, { versions: changes.breaking.join(", ") }) }
					: { success: texts.version.safe },
				...changes.versions
					.flatMap((v) => v.changes)
					.sort((a, b) => Number(b.breaking) - Number(a.breaking))
					.slice(0, 3)
					.map((c) => said(brief(c.text))),
			],
			does: breaks
				? fill(texts.version.adapt, { versions: changes.breaking.join(texts.version.and) })
				: texts.version.bump,
			file: "package.json",
			diff: `- "@jotis-me/react": "${from}"\n+ "@jotis-me/react": "${latest}"`,
		},
	];
}

interface McpDemoProps {
	answers: HomeAnswers;
	texts: McpTexts;
	lang: Lang;
}

/** `InLang` goes outside: it can wait for its texts, and the effects of the session need it in the page. */
export const McpDemo = ({ lang, ...props }: McpDemoProps) => (
	<InLang lang={lang}>
		<Session {...props} />
	</InLang>
);

function Session({ answers, texts }: Omit<McpDemoProps, "lang">) {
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

	const cases = casesOf(answers, texts);
	const shown = cases.find((c) => c.id === id);
	if (!shown) return null;

	const last = step === texts.steps.length - 1;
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
				title={texts.agent}
				agentIcon={<img src={claude} alt="" />}
				step={step}
				typing={typing}
				paused={stopped}
				lines={parts.map((lines, i) => ({ note: texts.steps[i], lines }))}
				className="min-h-232 min-[360px]:min-h-212 sm:min-h-165 xl:min-h-153"
				toolbar={
					<div className="border-b border-secondary px-3 pt-3 sm:px-5">
						<Tabs
							aria-label={texts.cases}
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
							total={texts.steps.length}
							current={step + 1}
							onChange={(page) => go(page - 1)}
							onFilled={advance}
							fillMs={STEP_MS}
							paused={stopped}
							aria-label={texts.parts}
							labels={{ goTo: (n, total) => fill(texts.goTo, { n, total }) }}
						/>
						<Button
							hierarchy="tertiary"
							size="sm"
							iconLeading={playing ? PauseCircle : PlayCircle}
							onClick={toggle}
						>
							{playing ? texts.pause : last ? texts.repeat : texts.resume}
						</Button>
					</div>
				}
			/>
		</div>
	);
}
