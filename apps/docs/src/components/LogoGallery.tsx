// Gallery of third-party logos (`@jotis-me/assets/logos`): a row of filters (search by name, set and count), the grid
// of `IconTile` and the panel of the chosen logo with its color and gray versions and its code. It receives only names
// and URLs of the SVGs, not the 332 components: the island weighs the same as the icons one. The grays of a single
// color (currentColor) are painted with `mask-image`, because an <img> does not inherit the text color. The panel and
// the mobile bottom sheet are from `GalleryShell`.
import { ButtonGroup, IconTile, Input } from "@jotis-me/react";
import { SearchMd } from "@untitledui/icons";
import { useState } from "react";
import {
	type Chosen,
	focusTile,
	GalleryEmpty,
	GalleryShell,
	isCompact,
	TILE_GRID,
	tileFit,
	useSvg,
} from "./GalleryShell";

export type LogoSetName = "app" | "integration" | "social";
export interface LogoEntry {
	set: LogoSetName;
	/** Name of the file without `.svg` or `-gray`. */
	name: string;
	url: string;
	gray?: { url: string; mono: boolean };
}

const SET_LABELS: Record<LogoSetName, string> = {
	app: "Apps",
	integration: "Integraciones",
	social: "Redes",
};
const FILTERS = ["all", "app", "integration", "social"] as const;
type Filter = (typeof FILTERS)[number];

const pascal = (s: string) =>
	s
		.split("-")
		.map((p) => p.charAt(0).toUpperCase() + p.slice(1))
		.join("");
/** The same as `logoComponentName` of packages/icons/scripts/generate.ts. */
export const logoComponent = (set: LogoSetName, name: string, gray = false) =>
	`${pascal(set)}${pascal(name)}Logo${gray ? "Gray" : ""}`;

/** Decorative: the name of the logo is in the text of its tile or in the title of the panel. */
function LogoImage({ url, mono, size }: { url: string; mono?: boolean; size: number }) {
	if (mono)
		return (
			<span
				aria-hidden="true"
				className="inline-block bg-fg-primary"
				style={{
					width: size,
					height: size,
					maskImage: `url(${url})`,
					maskSize: "contain",
					maskRepeat: "no-repeat",
					maskPosition: "center",
				}}
			/>
		);
	return <img src={url} alt="" width={size} height={size} loading="lazy" decoding="async" />;
}

/**
 * The color logo on a light pill in both themes: there are black brands (GitHub, X, Apple) that could not be seen on
 * the dark background, and the Figma brings no dark version.
 */
function ColorChip({ url, size }: { url: string; size: number }) {
	return (
		<span className="inline-flex rounded-md bg-fg-white p-1.5 shadow-[inset_0_0_0_1px_var(--border-secondary)]">
			<LogoImage url={url} size={size} />
		</span>
	);
}

/** Height of the preview of the grid: the 28 px logo plus the padding of its pill. */
const TILE_HEIGHT = 40;

/**
 * The code of the logo: its components of `@jotis-me/assets/logos` (the color one and, if there is one, the gray one),
 * the imported SVG (Astro without React) and the raw SVG.
 */
export function logoCode(logo: LogoEntry, svg: string | null) {
	const components = [logoComponent(logo.set, logo.name)];
	if (logo.gray) components.push(logoComponent(logo.set, logo.name, true));
	const file = `${logo.set}/${logo.name}`;
	return [
		{
			label: "React",
			code: `import { ${components.join(", ")} } from "@jotis-me/assets/logos";\n\n${components.map((c) => `<${c} size={24} title="${logo.name}" />`).join("\n")}`,
		},
		{
			label: "Astro",
			code: `---\nimport logo from "@jotis-me/assets/logos/${file}.svg?raw";\n---\n\n<Fragment set:html={logo} />`,
		},
		{ label: "SVG", code: svg ?? "Cargando…" },
	];
}

/** What the panel of the chosen logo shows. */
function chosenOf(logo: LogoEntry, svg: string | null): Chosen {
	const samples = [{ label: "Color", node: <ColorChip url={logo.url} size={24} /> }];
	if (logo.gray)
		samples.push({
			label: "Gris",
			node: (
				<span className="inline-flex p-1.5">
					<LogoImage url={logo.gray.url} mono={logo.gray.mono} size={24} />
				</span>
			),
		});
	return {
		name: logo.name,
		badge: SET_LABELS[logo.set],
		big: <ColorChip url={logo.url} size={64} />,
		samplesLabel: "Variantes",
		samples,
		tabs: logoCode(logo, svg),
		note: (
			<>
				Cada marca es de su dueño: úsala para representar una integración o un perfil, sin cambiar su
				forma ni sus colores. En oscuro, una marca negra va en su versión gris (sigue el color del
				texto) o sobre un fondo claro. Sin <code className="font-mono">title</code> el logo es
				decorativo; si va solo, dale nombre.
			</>
		),
	};
}

export function LogoGallery({ logos }: { logos: LogoEntry[] }) {
	const [query, setQuery] = useState("");
	const [filter, setFilter] = useState<Filter>("all");
	const [selected, setSelected] = useState(
		() => logos.find((l) => l.name === "github" && l.set === "social") ?? logos[0],
	);
	const [sheetOpen, setSheetOpen] = useState(false);
	const svg = useSvg(selected?.url);
	const q = query.trim().toLowerCase();
	const visible = (l: LogoEntry) => (filter === "all" || l.set === filter) && l.name.includes(q);
	const shown = logos.filter(visible).length;
	const total = logos.length;
	const key = (l: LogoEntry) => `${l.set}/${l.name}`;

	const pick = (logo: LogoEntry) => {
		setSelected(logo);
		// On mobile the panel is not in view: it opens as a bottom sheet, and on closing the focus returns to the tile
		if (isCompact()) {
			focusTile("data-logo", key(logo));
			setSheetOpen(true);
		}
	};

	return (
		<GalleryShell
			idPrefix="logo"
			count={shown === total ? "" : `${shown} de ${total}`}
			asideLabel="Logo elegido"
			chosen={selected ? chosenOf(selected, svg) : undefined}
			sheetOpen={sheetOpen}
			onSheetClose={() => setSheetOpen(false)}
			filters={
				<>
					<div className="min-w-50 max-w-90 flex-[1_1_100%] sm:flex-1">
						<Input
							id="logo-search"
							aria-label="Buscar logo"
							iconLeading={SearchMd}
							type="search"
							autoComplete="off"
							placeholder="Buscar logo"
							value={query}
							onChange={(e) => setQuery(e.target.value)}
						/>
					</div>
					<ButtonGroup
						aria-label="Set de logos"
						value={filter}
						onChange={(v) => setFilter(v as Filter)}
						items={FILTERS.map((f) => ({
							value: f,
							label: f === "all" ? "Todos" : SET_LABELS[f],
						}))}
					/>
				</>
			}
		>
			<ul aria-label="Logos" className={TILE_GRID}>
				{logos.map((logo) => (
					<li key={key(logo)} data-logo={key(logo)} hidden={!visible(logo)}>
						<IconTile
							icon={<ColorChip url={logo.url} size={28} />}
							label={logo.name}
							selected={!!selected && key(logo) === key(selected)}
							onSelect={() => pick(logo)}
							className={tileFit(TILE_HEIGHT)}
						/>
					</li>
				))}
			</ul>
			{shown === 0 && (
				<GalleryEmpty
					query={query.trim()}
					description="Ningún logo se llama así en este set. Prueba con el nombre de la marca en minúsculas, o con todos los sets."
					onClear={() => {
						setQuery("");
						document.getElementById("logo-search")?.focus();
					}}
				/>
			)}
		</GalleryShell>
	);
}
