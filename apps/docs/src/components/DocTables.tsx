// The tables of the docs site, all on `Table` of the package. They are painted on the server, without `client:*`: the
// cells are functions, which cannot cross from an .astro file.
import { Button, Table, type TableColumn } from "@jotis-me/react";
import { Copy01 } from "@untitledui/icons";
import type { CSSProperties } from "react";
import {
	CONTRAST_EXCEPTIONS,
	type ContrastException,
	exceptionOver,
	exceptionRatio,
} from "../lib/contrast-exceptions";
import { fill } from "../lib/i18n";
import type { ComponentTexts } from "../lib/i18n/es/component";
import { CODE, descriptionParts, inline } from "../lib/inline";
import type { PropRow } from "../lib/props";
import { TypeText } from "./TypeText";

/** Text of the repo with its `code` and **bold**. */
const Rich = ({ html }: { html: string }) => (
	// biome-ignore lint/security/noDangerouslySetInnerHtml: text of this repo, escaped by `inline` or by the Markdown build
	<span dangerouslySetInnerHTML={{ __html: html }} />
);

/** A description of the JSDoc, with its list of values as a list. */
function Description({ text }: { text: string }) {
	const { lead, items } = descriptionParts(text);
	return (
		<>
			{lead ? <Rich html={inline(lead)} /> : null}
			{items.length ? (
				<ul className="m-0 mt-1 flex list-disc flex-col gap-1 pl-4">
					{items.map((item) => (
						<li key={item}>
							<Rich html={inline(item)} />
						</li>
					))}
				</ul>
			) : null}
		</>
	);
}

/** A table of text: the head and the cells are HTML of the repo. */
/** `name`: what a screen reader hears, with the titles of the columns in `{head}`. */
export function HtmlTable({ name, head, rows }: { name: string; head: string[]; rows: string[][] }) {
	const titles = head.map((h) => h.replace(/<[^>]+>/g, "")).join(", ");
	return (
		<Table<string[]>
			size="sm"
			aria-label={fill(name, { head: titles })}
			columns={head.map((h, i) => ({
				key: String(i),
				label: <Rich html={h} />,
				primary: i === 0,
				wrap: true,
				render: (row) => <Rich html={row[i] ?? ""} />,
			}))}
			rows={rows}
		/>
	);
}

const EXCEPTION_COLUMNS: TableColumn<ContrastException>[] = [
	{
		key: "name",
		label: "Token",
		primary: true,
		wrap: true,
		render: (e) => (
			<>
				<span className="font-mono text-code-xs whitespace-nowrap">{e.name}</span>
				{exceptionOver(e) ? (
					<span className="block text-xs font-normal text-quaternary">{exceptionOver(e)}</span>
				) : null}
			</>
		),
	},
	{ key: "light", label: "Claro", align: "right", render: (e) => exceptionRatio(e, "light") },
	{ key: "dark", label: "Oscuro", align: "right", render: (e) => exceptionRatio(e, "dark") },
	{ key: "how", label: "Cómo se usa", wrap: true, render: (e) => <Rich html={inline(e.how)} /> },
];

/**
 * Contrast exceptions of the guide: the data and the calculation, in lib/contrast-exceptions.ts (the artifact uses them
 * too).
 */
export function ContrastExceptions() {
	return (
		<div className="not-prose my-4">
			<Table<ContrastException>
				size="sm"
				aria-label="Tokens por debajo del contraste recomendado y cómo usarlos"
				columns={EXCEPTION_COLUMNS}
				rows={[...CONTRAST_EXCEPTIONS]}
			/>
		</div>
	);
}

/** What a row is: a prop, or a field of a type. */
export type PropKind = "prop" | "field";

/** `types`: the ones that the page explains, to link them. */
const propColumns = (t: ComponentTexts["props"], kind: PropKind, types: string[]): TableColumn<PropRow>[] => [
	{
		key: "name",
		label: t[kind].name,
		primary: true,
		render: (p) => (
			<>
				<code className={CODE}>{p.name}</code>
				{p.required ? (
					<span className="ml-1 text-xs font-medium text-brand-tertiary">{t[kind].required}</span>
				) : null}
			</>
		),
	},
	{ key: "type", label: t.type, wrap: true, render: (p) => <TypeText text={p.type} types={types} /> },
	{
		key: "defaultValue",
		label: t.default,
		render: (p) =>
			p.defaultValue === undefined ? (
				<span className="text-quaternary">-</span>
			) : (
				<code className={CODE}>{p.defaultValue}</code>
			),
	},
	{
		key: "description",
		label: t.description,
		wrap: true,
		render: (p) => <Description text={p.description} />,
	},
];

interface PropsDataTableProps {
	rows: PropRow[];
	label: string;
	kind: PropKind;
	types: string[];
	texts: ComponentTexts["props"];
}

export const PropsDataTable = ({ rows, label, kind, types, texts }: PropsDataTableProps) => (
	<Table<PropRow>
		size="sm"
		aria-label={fill(texts[kind].of, { label })}
		columns={propColumns(texts, kind, types)}
		rows={rows}
	/>
);

export interface TokenRow {
	/** What is read in the button. */
	name: string;
	/** What is copied on pressing it. */
	copy: string;
	/** The utility, next to the name, when the button copies something else or does not show it. */
	hint?: string;
	/** A sentence painted with the style of the token, under the name (typography). */
	text?: CSSProperties;
	/** The sample of the second column: its class (`spacer`, `radius-sample`, `shadow-sample`) and its style. */
	sample?: { class: string; style: CSSProperties };
	value?: string;
	usage: string;
}

/** The name of a token, that copies on click through the `CopyTooltip` of the page (`data-copy`). */
export const TokenCopy = ({ row }: { row: TokenRow }) => (
	<Button
		hierarchy="link-gray"
		size="sm"
		iconTrailing={Copy01}
		data-copy={row.copy}
		aria-label={`Copiar ${row.name}`}
		title={row.copy === row.name ? undefined : row.copy}
		className="font-mono [&_svg]:size-4"
	>
		{row.name}
	</Button>
);

export function TokenTable({
	title,
	head,
	rows,
}: {
	title: string;
	head: [string, string, string];
	rows: TokenRow[];
}) {
	return (
		<Table<TokenRow>
			size="sm"
			aria-label={title}
			columns={[
				{
					key: "name",
					label: head[0],
					primary: true,
					wrap: true,
					render: (row) => (
						<>
							<TokenCopy row={row} />
							{row.text ? (
								<p className="mt-2 text-primary" style={row.text}>
									Gasto de octubre
								</p>
							) : null}
							{row.hint ? (
								<span className="ml-2 text-xs text-quaternary">{row.hint}</span>
							) : null}
						</>
					),
				},
				{
					key: "value",
					label: head[1],
					render: (row) => (
						<>
							{row.sample ? (
								<span className={row.sample.class} style={row.sample.style} />
							) : null}
							{row.value ? <code className={CODE}>{row.value}</code> : null}
						</>
					),
				},
				{ key: "usage", label: head[2], wrap: true },
			]}
			rows={rows}
		/>
	);
}
