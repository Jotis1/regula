// Resource gallery: line icons, flags and file types of Untitled UI, and payment methods and cursors of
// `@jotis-me/assets`. A single island for the five: a row of filters (search by name, category, size or variant of the
// preview, and count), the grid of `IconTile` and the panel of the chosen one with its sizes or variants and its code
// (React component, imported SVG when the resource is from assets, and raw SVG). The panel and the mobile bottom sheet
// are from `GalleryShell`.
//
// It carries no drawing inside: it receives the URLs of the SVGs that the build copies as files and paints them as lazy
// `<img>` (the node that `IconTile` receives), so the island weighs the same with 50 resources as with 1,181. The grid
// shows the first ones and «Mostrar más» adds more: neither the HTML nor the requests grow with the set. The line icons
// are black (`currentColor` does not reach an `<img>`): in dark they are inverted.
import { Button, ButtonGroup, IconTile, Input, Select } from "@jotis-me/react";
import { SearchMd } from "@untitledui/icons";
import { useEffect, useMemo, useState } from "react";
import {
	buildEntries,
	componentName,
	decodeCategories,
	decodeTitles,
	decodeUrls,
	fileIconTag,
	type GalleryEntry,
	type GalleryKind,
	type GalleryVariant,
	groupOptions,
	hasSvgModule,
	importPath,
	searchQuery,
	searchText,
	svgModule,
	variantLabel,
} from "../lib/gallery";
import { fill, type Lang } from "../lib/i18n";
import {
	type Chosen,
	focusTile,
	GalleryEmpty,
	GalleryShell,
	isCompact,
	type PanelTexts,
	TILE_GRID,
	tileFit,
	useSvg,
} from "./GalleryShell";
import { InLang } from "./InLang";

/** How many resources the grid shows at first and how many more «Mostrar más» adds. */
const FIRST = 96;
const MORE = 240;

/**
 * A line icon is chosen by its drawing, so its name is not written under it: it is in the panel, on hover and in the
 * accessible name of the tile, which is then a square.
 */
const DRAWINGS_GRID =
	"m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(56px,1fr))] gap-2 p-0 sm:grid-cols-[repeat(auto-fill,minmax(64px,1fr))]";
const DRAWING_TILE = "aspect-square min-h-0 p-0 [&>span:last-child]:sr-only";

const ICON_SIZES = [16, 20, 24] as const;
type IconSize = (typeof ICON_SIZES)[number];

/** The texts of a gallery, in the language of the page. */
interface AssetGalleryTexts extends PanelTexts {
	/** Name of the grid. */
	list: string;
	search: string;
	empty: string;
	chosen: string;
	note: string;
	/** Name of the picker of size or style of the preview. */
	preview?: string;
	/** Only with categories: the name of the filter, its "all" option and the name of each category, in order. */
	filter?: string;
	filterAll?: string;
	categories?: Record<string, string>;
}

interface Config {
	idPrefix: string;
	/** Variants that can be chosen for the preview of the grid. */
	previews?: string[];
	/** Height of the image in the grid. */
	tileHeight: (variant: GalleryVariant, size: number) => number;
	/** Height of each variant in the list of the panel; with a single variant, the sizes it is shown in. */
	panelHeight: (variant: GalleryVariant) => number;
	sizes: number[];
}

const CONFIG: Record<GalleryKind, Config> = {
	icons: {
		idPrefix: "icon",
		tileHeight: (_v, size) => size,
		panelHeight: () => 24,
		sizes: [16, 20, 24, 32],
	},
	flags: {
		idPrefix: "flag",
		tileHeight: () => 24,
		panelHeight: () => 24,
		sizes: [16, 20, 24, 32],
	},
	payments: {
		idPrefix: "payment",
		previews: ["sm", "md"],
		tileHeight: (v) => (v.key === "sm" ? 24 : 32),
		panelHeight: (v) => (v.key === "sm" ? 24 : 32),
		sizes: [],
	},
	files: {
		idPrefix: "file",
		previews: ["default", "gray", "solid"],
		tileHeight: () => 40,
		panelHeight: () => 40,
		sizes: [],
	},
	cursors: {
		idPrefix: "cursor",
		tileHeight: () => 32,
		panelHeight: () => 32,
		sizes: [20, 32, 40],
	},
};

/** A decorative image: the name is in the text of the tile or in the title of the panel. */
function Img({
	url,
	height,
	line,
}: {
	url: string;
	height: number;
	/** Line icon: black at the source, so in dark it is inverted. */
	line?: boolean;
}) {
	return (
		<img
			src={url}
			alt=""
			height={height}
			loading="lazy"
			decoding="async"
			className={line ? "opacity-90 [.dark-mode_&]:invert" : undefined}
			style={{ height, width: "auto", maxWidth: "100%" }}
		/>
	);
}

/**
 * The code of the resource: the component (of Untitled UI or of assets), the imported SVG (only assets) and the raw
 * SVG.
 */
export function assetCode(
	kind: GalleryKind,
	entry: GalleryEntry,
	svg: string | null,
	preview: GalleryVariant,
	texts: PanelTexts,
) {
	const components = entry.variants.map((v) => componentName(kind, v.slug));
	const first = components[0] as string;
	const label = entry.title ?? entry.name;
	let react: string;
	if (kind === "icons") {
		react = `import { ${first} } from "${importPath(kind)}";\n\n<${first} size={20} />\n\n// ${texts.named}\n<${first} size={20} role="img" aria-label="${entry.name}" aria-hidden={undefined} />`;
	} else if (kind === "files") {
		react = `import { FileIcon } from "${importPath(kind)}";\n\n${entry.variants.map((v) => fileIconTag(entry.name, v.key, " size={40}")).join("\n")}`;
	} else if (kind === "flags") {
		react = `import { ${first} } from "${importPath(kind)}";\n\n<${first} size={24} />\n\n// ${texts.named}\n<${first} size={24} role="img" aria-label="${label}" aria-hidden={undefined} />`;
	} else {
		const tag = (c: string) => `<${c} size={24} title="${entry.name}" />`;
		react = `import { ${[...new Set(components)].join(", ")} } from "${importPath(kind)}";\n\n${components.map(tag).join("\n")}`;
	}
	const mod = hasSvgModule(kind) ? svgModule(kind, preview.slug) : "";
	const tabs = [{ label: "React", code: react }];
	if (hasSvgModule(kind))
		tabs.push({
			label: "Astro",
			code: `---\nimport svg from "${mod}?raw";\n---\n\n<Fragment set:html={svg} />`,
		});
	tabs.push({ label: "SVG", code: svg ?? texts.loading });
	if (kind === "cursors")
		tabs.push({
			label: "CSS",
			code: `/* ${texts.hotspot} */\n.${texts.draggable} {\n  cursor: url("${mod}") 6 4, grab;\n}`,
		});
	return tabs;
}

/**
 * What the panel of the chosen one shows: the large drawing, its sizes or variants, the code and the note of the set.
 */
function chosenOf(
	kind: GalleryKind,
	entry: GalleryEntry,
	preview: GalleryVariant,
	svg: string | null,
	texts: AssetGalleryTexts,
): Chosen {
	const c = CONFIG[kind];
	const line = kind === "icons";
	const group = entry.groups[0];
	const variants = entry.variants.length > 1;
	return {
		name: entry.name,
		subtitle: entry.title,
		badge: group ? texts.categories?.[group] : undefined,
		big: <Img url={preview.url} height={64} line={line} />,
		samplesLabel: variants ? texts.variants : texts.sizes,
		samples: variants
			? entry.variants.map((v) => ({
					label: variantLabel(v.key),
					node: <Img url={v.url} height={c.panelHeight(v)} />,
				}))
			: c.sizes.map((s) => ({
					label: `${s} px`,
					node: <Img url={preview.url} height={s} line={line} />,
				})),
		tabs: assetCode(kind, entry, svg, preview, texts),
		note: texts.note,
	};
}

export interface AssetGalleryProps {
	kind: GalleryKind;
	/** The URLs of the SVGs, one per line (`encodeUrls`): the island does not receive an object per resource. */
	urls: string;
	/** Only for `icons`: category → names, encoded (`encodeCategories`). */
	categories?: string;
	/** Only for `flags`: the name of each country, encoded (`encodeTitles`). */
	titles?: string;
	/** Name chosen at first. */
	initial?: string;
	texts: AssetGalleryTexts;
	lang: Lang;
}

export function AssetGallery(props: AssetGalleryProps) {
	return (
		<InLang lang={props.lang}>
			<Gallery {...props} />
		</InLang>
	);
}

function Gallery({ kind, urls, categories, titles, initial, texts }: AssetGalleryProps) {
	const c = CONFIG[kind];
	const entries = useMemo(
		() =>
			buildEntries(
				kind,
				decodeUrls(urls),
				categories ? decodeCategories(categories) : undefined,
				titles ? decodeTitles(titles) : undefined,
			),
		[kind, urls, categories, titles],
	);
	const groups = useMemo(
		() => texts.categories && groupOptions(entries, texts.categories),
		[entries, texts.categories],
	);
	const [query, setQuery] = useState("");
	const [group, setGroup] = useState("all");
	const [size, setSize] = useState<IconSize>(24);
	const [previewKey, setPreviewKey] = useState(c.previews?.[0] ?? "");
	const [limit, setLimit] = useState(FIRST);
	const [selected, setSelected] = useState(
		() => entries.find((e) => e.name === initial) ?? (entries[0] as GalleryEntry),
	);
	const [sheetOpen, setSheetOpen] = useState(false);
	const q = searchQuery(query);
	// A new search or category starts from the top of the list again. Adjusted while rendering and not in an effect:
	// an effect also runs on mount, after the first paint, and undid a «Mostrar más» pressed before it.
	const filter = `${group}\n${q}`;
	const [limitFilter, setLimitFilter] = useState(filter);
	if (limitFilter !== filter) {
		setLimitFilter(filter);
		setLimit(FIRST);
	}
	const matches = entries.filter(
		(e) => (group === "all" || e.groups.includes(group)) && searchText(e).includes(q),
	);
	const shown = matches.slice(0, limit);
	const total = entries.length;
	const searchId = `${c.idPrefix}-search`;

	// `/icons/?icon=calendar`: it comes from the search (Ctrl+K) with the icon already filtered and chosen
	useEffect(() => {
		const wanted = new URLSearchParams(location.search).get("icon");
		const hit = wanted ? entries.find((e) => e.name === wanted) : undefined;
		if (hit) {
			// A flag's name is its two-letter code, which filters almost nothing: its title does
			setQuery(hit.title ?? hit.name);
			setSelected(hit);
		}
	}, [entries]);

	const variantOf = (e: GalleryEntry, key: string) =>
		e.variants.find((v) => v.key === key) ?? (e.variants[0] as GalleryVariant);
	const pick = (e: GalleryEntry) => {
		setSelected(e);
		// On mobile the panel is not in view: it opens as a bottom sheet, and on closing the focus returns to the tile
		if (isCompact()) {
			focusTile("data-item", e.name);
			setSheetOpen(true);
		}
	};
	const preview = variantOf(selected, previewKey);
	const svg = useSvg(preview.url, texts);
	const hasMore = shown.length < matches.length;

	return (
		<GalleryShell
			idPrefix={c.idPrefix}
			count={matches.length === total ? "" : fill(texts.count, { n: matches.length, total })}
			texts={texts}
			asideLabel={texts.chosen}
			chosen={chosenOf(kind, selected, preview, svg, texts)}
			sheetOpen={sheetOpen}
			onSheetClose={() => setSheetOpen(false)}
			filters={
				<>
					<div className="min-w-50 max-w-90 flex-[1_1_100%] sm:flex-1">
						<Input
							id={searchId}
							aria-label={texts.search}
							iconLeading={SearchMd}
							type="search"
							autoComplete="off"
							placeholder={texts.search}
							value={query}
							onChange={(e) => setQuery(e.target.value)}
						/>
					</div>
					{groups ? (
						<div className="w-full sm:w-55">
							<Select
								aria-label={texts.filter}
								options={[{ value: "all", label: texts.filterAll }, ...groups]}
								value={group}
								onChange={setGroup}
							/>
						</div>
					) : null}
					{c.previews ? (
						<ButtonGroup
							className="max-sm:hidden"
							aria-label={texts.preview}
							value={previewKey}
							onChange={setPreviewKey}
							items={c.previews.map((k) => ({ value: k, label: variantLabel(k) }))}
						/>
					) : null}
					{kind === "icons" ? (
						<ButtonGroup
							className="max-sm:hidden"
							aria-label={texts.preview}
							value={String(size)}
							onChange={(v) => setSize(Number(v) as IconSize)}
							items={ICON_SIZES.map((s) => ({ value: String(s), label: String(s) }))}
						/>
					) : null}
				</>
			}
		>
			<ul aria-label={texts.list} className={kind === "icons" ? DRAWINGS_GRID : TILE_GRID}>
				{shown.map((e) => {
					const v = variantOf(e, previewKey);
					const height = c.tileHeight(v, size);
					return (
						<li key={e.name} data-item={e.name}>
							<IconTile
								icon={<Img url={v.url} height={height} line={kind === "icons"} />}
								label={e.name}
								size={kind === "icons" ? size : 24}
								selected={e.name === selected.name}
								onSelect={() => pick(e)}
								className={kind === "icons" ? DRAWING_TILE : tileFit(height)}
							/>
						</li>
					);
				})}
			</ul>
			{matches.length === 0 && (
				<GalleryEmpty
					query={query.trim()}
					texts={texts}
					description={texts.empty}
					onClear={() => {
						setQuery("");
						document.getElementById(searchId)?.focus();
					}}
				/>
			)}
			{hasMore && (
				<div className="flex flex-col items-center gap-2 pt-8">
					<p className="m-0 text-sm text-tertiary tabular-nums">
						{matches.length === total
							? fill(texts.first, { n: shown.length })
							: fill(texts.showing, { n: shown.length, total: matches.length })}
					</p>
					<Button
						hierarchy="secondary"
						id={`${c.idPrefix}-more`}
						onClick={() => setLimit((n) => n + MORE)}
					>
						{texts.more}
					</Button>
				</div>
			)}
		</GalleryShell>
	);
}
