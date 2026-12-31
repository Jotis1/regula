// The specimens of an example card of the component page, painted from the data of the start (`examples` in
// src/lib/starts/). It is always painted on the server, without `client:*`: that is why it can import the whole package
// without adding weight to the page. It is `inert`: it shows how it looks, it does nothing, and so its buttons add no
// tab stops and its notices are not announced.
// biome-ignore lint/performance/noNamespaceImport: looks exports up by name, so it needs the whole module
import * as Regula from "@jotis-me/react";
import { type ComponentType, createElement, type ReactNode } from "react";
import type { Lang } from "../lib/i18n";
import type { ExampleSide, Specimen } from "../lib/playground";
import { resolveIcons } from "../lib/playground-icons";
import { InLang } from "./InLang";

const COMPONENTS = Regula as unknown as Record<string, ComponentType<Record<string, unknown>>>;

const isSpecimen = (v: unknown): v is Specimen =>
	typeof v === "object" && v !== null && typeof (v as Specimen).component === "string";

/** A prop as it is, or the node it describes if it is a specimen or a list of them (`actions`). */
function propOf(value: unknown, fallback: string): unknown {
	if (isSpecimen(value)) return nodeOf(value, fallback);
	if (Array.isArray(value) && value.length > 0 && value.every(isSpecimen))
		return value.map((v, i) => nodeOf(v, fallback, i));
	return value;
}

function nodeOf(specimen: Specimen, fallback: string, key?: number): ReactNode {
	const Component = COMPONENTS[specimen.component ?? fallback];
	if (!Component) return null;
	const props = Object.fromEntries(
		Object.entries(resolveIcons(specimen.props ?? {})).map(([k, v]) => [k, propOf(v, fallback)]),
	);
	return createElement(Component, { key, ...props }, specimen.children);
}

interface Props {
	/** The component of the page: the one of the specimens that do not name another. */
	name: string;
	side: ExampleSide;
	lang: Lang;
}

export function Specimens({ name, side, lang }: Props) {
	const { specimens, width, frame } = side;
	return (
		<InLang lang={lang}>
			<div
				inert
				className={
					frame
						? "relative w-full overflow-hidden rounded-lg"
						: "flex w-full flex-wrap items-center justify-center gap-3"
				}
				style={frame ? { height: frame } : undefined}
			>
				{specimens.map((s, i) =>
					width ? (
						// biome-ignore lint/suspicious/noArrayIndexKey: fixed list, never reordered
						<div key={i} className="w-full" style={{ maxWidth: width }}>
							{nodeOf(s, name)}
						</div>
					) : (
						nodeOf(s, name, i)
					),
				)}
			</div>
		</InLang>
	);
}
