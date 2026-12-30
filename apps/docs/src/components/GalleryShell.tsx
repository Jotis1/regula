// What the galleries of `/icons/` share (`AssetGallery` and `LogoGallery`): the row of filters, the grid next to the
// panel of the chosen one and the state with no results. On desktop the panel is fixed at the right, 320 px wide; below
// `lg` it is a `Slideout` `bottom` (bottom sheet: trapped focus, Escape, and focus back to the pressed tile).
import {
	Badge,
	Button,
	CodeSnippet,
	type CodeSnippetTab,
	EmptyState,
	Slideout,
	TransparencyGrid,
} from "@jotis-me/react";
import { Copy01, SearchLg } from "@untitledui/icons";
import { type ReactNode, useEffect, useState } from "react";
import { fill } from "../lib/i18n";
import type { IconsTexts } from "../lib/i18n/es/icons";

/** The texts that every gallery uses, in the language of the page. */
export type PanelTexts = IconsTexts["panel"];

/** The grid of tiles: a minimum of 76 px on mobile and 96 px from `sm`. */
export const TILE_GRID =
	"m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-2 p-0 sm:grid-cols-[repeat(auto-fill,minmax(96px,1fr))]";

/**
 * `IconTile` reserves a height of 24 px at most for the drawing. The taller previews (not flags, but files, cursors,
 * `md` payments and logos) stick out equally at the top and at the bottom: these classes give that space back to the
 * gap with the name and to the padding of the tile.
 */
export function tileFit(height: number): string | undefined {
	if (height <= 24) return undefined;
	return height <= 32 ? "gap-3 py-4" : "gap-4 py-5";
}

/** Below `lg` the panel is not in view: it opens as a bottom sheet. */
export const isCompact = () => matchMedia("(max-width: 1023px)").matches;

/** Moves the focus to the tile of an item of the grid, so that the sheet returns it there on closing. */
export function focusTile(attribute: string, value: string) {
	document.querySelector<HTMLElement>(`[${attribute}="${CSS.escape(value)}"] button`)?.focus();
}

/** The text of an SVG served by URL, for the «SVG» tab of the panel. While it arrives, `null`. */
export function useSvg(url: string | undefined, { svgCut, svgFailed }: PanelTexts): string | null {
	const [svg, setSvg] = useState<string | null>(null);
	useEffect(() => {
		setSvg(null);
		if (!url) return;
		let alive = true;
		fetch(url)
			.then((r) => r.text())
			.then((t) => {
				if (!alive) return;
				const text = t.trim();
				// The folders with texture carry a PNG of tens of kB in base64: it does not fit in a snippet
				setSvg(text.length > 4000 ? `${text.slice(0, 3000)}\n<!-- ${svgCut} -->` : text);
			})
			.catch(() => alive && setSvg(svgFailed));
		return () => {
			alive = false;
		};
	}, [url, svgCut, svgFailed]);
	return svg;
}

/** The chosen one, as the panel shows it. */
export interface Chosen {
	/** The name that is copied. */
	name: string;
	/** Readable name next to the name (the country of a flag). */
	subtitle?: string;
	/** Category or set, in a tag. */
	badge?: string;
	/** The large drawing, over the checkerboard. */
	big: ReactNode;
	/** What the list of samples is called: «Tamaños» or «Variantes». */
	samplesLabel: string;
	samples: { label: string; node: ReactNode }[];
	/** The code: the first tab is the React one, the one that «Copiar el código» copies. */
	tabs: CodeSnippetTab[];
	/** Between backticks, code. */
	note?: string;
}

function PanelBody({ chosen, nameId, texts }: { chosen: Chosen; nameId?: string; texts: PanelTexts }) {
	const name = (
		<>
			{chosen.name}
			{chosen.subtitle ? (
				<span className="ml-2 font-body font-normal text-tertiary">{chosen.subtitle}</span>
			) : null}
		</>
	);
	const nameClass = "m-0 min-w-0 break-words font-mono text-sm font-medium text-primary";
	return (
		<div className="flex flex-col gap-4">
			<TransparencyGrid size="sm" className="rounded-lg">
				<div className="flex h-36 items-center justify-center text-fg-primary">{chosen.big}</div>
			</TransparencyGrid>
			<div className="flex items-center gap-2">
				{/* In the sheet the title is already the name: here it is not repeated as a heading */}
				{nameId ? (
					<h2 id={nameId} className={nameClass}>
						{name}
					</h2>
				) : (
					<p className={nameClass}>{name}</p>
				)}
				{chosen.badge ? (
					<Badge color="gray" size="sm">
						{chosen.badge}
					</Badge>
				) : null}
				<span className="grow" />
				<Button
					hierarchy="tertiary"
					size="sm"
					iconOnly={Copy01}
					label={texts.copyName}
					data-copy={chosen.name}
				/>
			</div>
			{chosen.samples.length > 0 ? (
				<ul
					aria-label={chosen.samplesLabel}
					className="m-0 grid list-none gap-2 p-0"
					style={{ gridTemplateColumns: `repeat(${chosen.samples.length}, minmax(0, 1fr))` }}
				>
					{chosen.samples.map((s) => (
						<li
							key={s.label}
							className="flex flex-col items-center justify-end gap-1.5 rounded-lg border border-secondary px-1 py-2.5"
						>
							{s.node}
							<span className="text-xs text-quaternary">{s.label}</span>
						</li>
					))}
				</ul>
			) : null}
			<CodeSnippet lineNumbers={false} tabs={chosen.tabs} />
			{chosen.note ? (
				<p className="m-0 text-xs text-tertiary">
					{chosen.note.split("`").map((part, i) =>
						i % 2 ? (
							<code key={part} className="font-mono">
								{part}
							</code>
						) : (
							part
						),
					)}
				</p>
			) : null}
		</div>
	);
}

export interface GalleryShellProps {
	/** Prefix of the ids of the gallery (`icon`, `flag`, `logo`…). */
	idPrefix: string;
	/** The row of filters: search, category and size or variant. */
	filters: ReactNode;
	/** The count, which is announced when it changes. Empty without filters: the tab already says the total. */
	count: string;
	/** Name of the panel of the chosen one: «Icono elegido». */
	asideLabel: string;
	chosen: Chosen | undefined;
	/** The bottom sheet (mobile) is open. */
	sheetOpen: boolean;
	onSheetClose: () => void;
	texts: PanelTexts;
	/** The grid and what goes under it. */
	children: ReactNode;
}

export function GalleryShell({
	idPrefix,
	filters,
	count,
	asideLabel,
	chosen,
	sheetOpen,
	onSheetClose,
	texts,
	children,
}: GalleryShellProps) {
	const code = chosen?.tabs[0]?.code ?? "";
	return (
		<div className="flex flex-col gap-5">
			<div className="flex flex-wrap items-center gap-3">
				{filters}
				<span className="hidden grow sm:block" />
				<p
					id={`${idPrefix}-count`}
					role="status"
					aria-live="polite"
					className="m-0 text-sm text-tertiary tabular-nums"
				>
					{count}
				</p>
			</div>
			<div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
				<div className="min-w-0">{children}</div>
				<aside
					aria-label={asideLabel}
					className="sticky top-[calc(1.5rem+var(--header-nav-height))] hidden max-h-[calc(100dvh-3rem-var(--header-nav-height))] follows-header flex-col gap-4 overflow-y-auto rounded-xl border border-secondary p-4 lg:flex"
				>
					{chosen ? (
						<>
							<PanelBody chosen={chosen} nameId={`${idPrefix}-detail-name`} texts={texts} />
							<Button iconLeading={Copy01} data-copy={code} className="w-full">
								{texts.copyCode}
							</Button>
						</>
					) : null}
				</aside>
			</div>
			{chosen ? (
				<Slideout
					side="bottom"
					open={sheetOpen}
					title={chosen.name}
					description={chosen.subtitle ?? chosen.badge}
					onClose={onSheetClose}
					actions={
						<Button size="lg" iconLeading={Copy01} data-copy={code} className="w-full">
							{texts.copyCode}
						</Button>
					}
				>
					<PanelBody chosen={chosen} texts={texts} />
				</Slideout>
			) : null}
		</div>
	);
}

/** No results: says what was searched for and offers the way out. */
export function GalleryEmpty({
	query,
	description,
	onClear,
	texts,
}: {
	query: string;
	description: string;
	onClear: () => void;
	texts: PanelTexts;
}) {
	return (
		<div className="py-12">
			<EmptyState
				icon={SearchLg}
				title={query ? fill(texts.nothing, { query }) : texts.noResults}
				description={description}
				actions={
					<Button hierarchy="secondary" onClick={onClear}>
						{texts.clear}
					</Button>
				}
			/>
		</div>
	);
}
