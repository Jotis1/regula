// Data of the asset galleries: line icons, flags and file types of Untitled UI, and payments and cursors of
// `@jotis-me/assets`. It is pure code, without `fs`: the Astro page passes it the URLs of the SVGs (the ones of
// Untitled UI are written by the endpoint `/icons/svg/`; the ones of assets are copied by Vite with `import.meta.glob`)
// and the `AssetGallery` island receives the entries already grouped. The logos have their own gallery (`LogoGallery`).

export type GalleryKind = "icons" | "flags" | "payments" | "files" | "cursors";

export interface GalleryVariant {
	/** Key of the variant: `circle`, `md`, `gray`, `open`… (`icon` if the asset has only one). */
	key: string;
	/** Name of the SVG file without extension (`spain-circle`). */
	slug: string;
	url: string;
}

export interface GalleryEntry {
	/**
	 * Name that is searched and copied: the one of the icon (`SearchLg`), the code of the flag (`es`), the method, the
	 * file type…
	 */
	name: string;
	/** Readable name that is searched too (the country in Spanish). */
	title?: string;
	/** Categories it belongs to (almost always one). */
	groups: string[];
	variants: GalleryVariant[];
}

export const pascal = (s: string) =>
	s
		.split("-")
		.map((p) => p.charAt(0).toUpperCase() + p.slice(1))
		.join("");

/** `SearchLg` → `search-lg`: how it would be written with hyphens, so that the search field accepts both forms. */
export const kebab = (s: string) =>
	s
		.replace(/([a-z])([A-Z])/g, "$1-$2")
		.replace(/([a-zA-Z])(\d)/g, "$1-$2")
		.toLowerCase();

/** What is searched in an entry: its name in both forms and its title, without accents or capitals. */
export function searchText(e: GalleryEntry): string {
	return [e.name, kebab(e.name), e.title ?? ""]
		.join(" ")
		.normalize("NFD")
		.replace(/\p{M}/gu, "")
		.toLowerCase();
}
export const searchQuery = (q: string) => q.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** The single component of an asset. In the line icons the file name is already the one of the component. */
export function componentName(kind: GalleryKind, slug: string): string {
	switch (kind) {
		case "icons":
			return slug;
		case "flags":
			return `Flag${pascal(slug)}`;
		case "payments":
			return `Payment${pascal(slug)}`;
		case "cursors":
			return `Cursor${pascal(slug)}`;
		case "files":
			return "FileIcon";
	}
}

/** The file icons are painted with a single component: `<FileIcon type="pdf" variant="gray" />`. */
export function fileIconTag(type: string, key: string, extra = ""): string {
	return `<FileIcon type="${type}"${key === "default" ? "" : ` variant="${key}"`}${extra} />`;
}

/** Where the components of each set are imported from. */
export const importPath = (kind: GalleryKind) =>
	kind === "icons"
		? "@untitledui/icons"
		: kind === "flags"
			? "@untitledui/country-flags"
			: kind === "files"
				? "@untitledui/file-icons"
				: `@jotis-me/assets/${kind}`;

/** Path of the SVG inside `@jotis-me/assets`, to import it with `?raw` in Astro (only payments and cursors). */
export const svgModule = (kind: GalleryKind, slug: string) => `@jotis-me/assets/${kind}/${slug}.svg`;

/** The assets that are an SVG file of the package `@jotis-me/assets` (the others are components of Untitled UI). */
export const hasSvgModule = (kind: GalleryKind) => kind === "payments" || kind === "cursors";

const VARIANT_LABELS: Record<string, string> = {
	icon: "Icono",
	circle: "Círculo",
	square: "Cuadrado",
	rectangle: "Rectángulo",
	sm: "sm",
	md: "md",
	default: "Default",
	gray: "Gray",
	solid: "Solid",
	closed: "Cerrada",
	open: "Abierta",
};
export const variantLabel = (key: string) => VARIANT_LABELS[key] ?? key;

/** Categories of the line icons: the ones of the Figma, in Spanish. */
export const ICON_CATEGORIES: Record<string, string> = {
	layout: "Maquetación",
	charts: "Gráficas",
	security: "Seguridad",
	education: "Educación",
	development: "Desarrollo",
	arrows: "Flechas",
	finance: "Finanzas y comercio",
	general: "General",
	alerts: "Alertas y avisos",
	shapes: "Formas",
	users: "Usuarios",
	media: "Medios y dispositivos",
	images: "Imágenes",
	communication: "Comunicación",
	editor: "Editor",
	time: "Tiempo",
	files: "Archivos",
	maps: "Mapas y viajes",
	weather: "Clima",
};

/** Categories of the file and folder icons. */
export const FILE_CATEGORIES: Record<string, string> = {
	generic: "Genéricos",
	document: "Documentos",
	image: "Imágenes",
	media: "Audio y vídeo",
	design: "Diseño",
	development: "Desarrollo",
	archive: "Comprimidos",
};

/**
 * Types that `FileIcon` accepts (the list of the package, which does not export it at runtime), with their category.
 */
export const FILE_GROUP: Record<string, string> = {
	audio: "media",
	mp3: "media",
	wav: "media",
	video: "media",
	"video-01": "media",
	"video-02": "media",
	avi: "media",
	mkv: "media",
	mp4: "media",
	mpeg: "media",
	image: "image",
	img: "image",
	gif: "image",
	jpeg: "image",
	jpg: "image",
	png: "image",
	svg: "image",
	tiff: "image",
	webp: "image",
	document: "document",
	doc: "document",
	docx: "document",
	pdf: "document",
	"pdf-simple": "document",
	ppt: "document",
	pptx: "document",
	txt: "document",
	spreadsheets: "document",
	csv: "document",
	xls: "document",
	xlsx: "document",
	aep: "design",
	ai: "design",
	eps: "design",
	fig: "design",
	indd: "design",
	psd: "design",
	code: "development",
	css: "development",
	html: "development",
	java: "development",
	js: "development",
	json: "development",
	rss: "development",
	sql: "development",
	xml: "development",
	dmg: "development",
	exe: "development",
	rar: "archive",
	zip: "archive",
	empty: "generic",
	folder: "generic",
};

export const CURSOR_CATEGORIES: Record<string, string> = {
	classic: "Clásicos",
	macos: "macOS 26",
};

/**
 * The name of the SVG without path or extension, and without the hash that Vite adds when it copies it
 * (`spain-circle.D8x2k.svg`).
 */
const slugOf = (path: string) => path.replace(/^.*\//, "").split(".")[0] as string;

/**
 * The SVGs as a single string: it is what travels to the island, much shorter than one object per entry. The first line
 * is the prefix that all the URLs share; each of the others, `name<TAB>rest of the URL`. The name comes from the key
 * (the path of the file), not from the URL: Vite joins identical SVGs into a single file (eight icons have the same
 * drawing as another) and that URL has the name of the first one.
 */
export function encodeUrls(urls: Record<string, string>): string {
	const list = Object.values(urls);
	let prefix = list[0] ?? "";
	for (const u of list) while (!u.startsWith(prefix)) prefix = prefix.slice(0, -1);
	prefix = prefix.slice(0, prefix.lastIndexOf("/") + 1);
	return [
		prefix,
		...Object.entries(urls).map(([path, url]) => `${slugOf(path)}\t${url.slice(prefix.length)}`),
	].join("\n");
}
export function decodeUrls(s: string): Record<string, string> {
	const [prefix = "", ...lines] = s.split("\n");
	return Object.fromEntries(
		lines.map((line) => {
			const [slug = "", rest = ""] = line.split("\t");
			return [slug, prefix + rest];
		}),
	);
}

/** The categories of the line icons (category → names) as text: `layout:a,b,c` per line. */
export const encodeCategories = (c: Record<string, string[]>) =>
	Object.entries(c)
		.map(([k, names]) => `${k}:${names.join(",")}`)
		.join("\n");
export const decodeCategories = (s: string): Record<string, string[]> =>
	Object.fromEntries(
		s.split("\n").map((line) => {
			const i = line.indexOf(":");
			return [line.slice(0, i), line.slice(i + 1).split(",")];
		}),
	);
/** The names of the flags (code → country) as text: `es:España` per line. */
export const encodeTitles = (t: Record<string, string>) =>
	Object.entries(t)
		.map(([k, v]) => `${k}:${v}`)
		.join("\n");
export const decodeTitles = (s: string): Record<string, string> =>
	Object.fromEntries(
		s.split("\n").map((line) => {
			const i = line.indexOf(":");
			return [line.slice(0, i), line.slice(i + 1)];
		}),
	);
const byName = (a: GalleryEntry, b: GalleryEntry) => a.name.localeCompare(b.name);

/** Groups `[slug, url]` into entries with `split(slug) → { name, key }`; the variants follow the order of `order`. */
function group(
	files: [string, string][],
	split: (slug: string) => { name: string; key: string; groups: string[]; title?: string },
	order: string[],
): GalleryEntry[] {
	const entries = new Map<string, GalleryEntry>();
	for (const [slug, url] of files) {
		const { name, key, groups, title } = split(slug);
		const entry = entries.get(name) ?? { name, groups, variants: [], ...(title ? { title } : {}) };
		entry.variants.push({ key, slug, url });
		entries.set(name, entry);
	}
	for (const e of entries.values()) e.variants.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
	return [...entries.values()].sort(byName);
}

/**
 * The entries of a gallery from the URLs of its SVGs (`import.meta.glob` with `?no-inline`, or any map of path to URL).
 * `categories` are the categories of the line icons: category → names.
 */
export function buildEntries(
	kind: GalleryKind,
	urls: Record<string, string>,
	categories?: Record<string, string[]>,
	titles?: Record<string, string>,
): GalleryEntry[] {
	const files = Object.entries(urls).map(([path, url]) => [slugOf(path), url] as [string, string]);
	switch (kind) {
		case "icons": {
			const groupsOf = new Map<string, string[]>();
			for (const [cat, names] of Object.entries(categories ?? {}))
				for (const n of names) groupsOf.set(n, [...(groupsOf.get(n) ?? []), cat]);
			return group(files, (slug) => ({ name: slug, key: "icon", groups: groupsOf.get(slug) ?? [] }), [
				"icon",
			]);
		}
		case "flags":
			return group(
				files,
				(slug) => ({ name: slug, key: "circle", groups: [], title: titles?.[slug] }),
				["circle"],
			);
		case "payments":
			return group(
				files,
				(slug) => {
					const m = slug.match(/^(.*)-(sm|md)$/) as RegExpMatchArray;
					return { name: m[1] as string, key: m[2] as string, groups: [] };
				},
				["sm", "md"],
			);
		case "files":
			return group(
				files,
				(slug) => {
					const m = slug.match(/^(.*?)(?:-(gray|solid))?$/) as RegExpMatchArray;
					return {
						name: m[1] as string,
						key: (m[2] as string | undefined) ?? "default",
						groups: [FILE_GROUP[m[1] as string] ?? "generic"],
					};
				},
				["default", "gray", "solid"],
			);
		case "cursors":
			return group(
				files,
				(slug) => ({
					name: slug,
					key: "icon",
					groups: [slug.startsWith("macos-") ? "macos" : "classic"],
				}),
				["icon"],
			);
	}
}

/** The categories that the filter of a gallery offers, in their order and with their counts. */
export function groupOptions(
	entries: GalleryEntry[],
	labels: Record<string, string>,
): { value: string; label: string }[] {
	return Object.entries(labels)
		.map(([value, label]) => ({
			value,
			label,
			n: entries.filter((e) => e.groups.includes(value)).length,
		}))
		.filter((g) => g.n > 0)
		.map((g) => ({ value: g.value, label: `${g.label} (${g.n})` }));
}

/** A set of `/icons/`: the five galleries of `AssetGallery` and the one of logos. */
export type IconSet = GalleryKind | "logos";

/** The six sets, in the order of their navigation, each at its URL. */
export const ICON_SETS: { id: IconSet; label: string; href: string }[] = [
	{ id: "icons", label: "De línea", href: "/icons/" },
	{ id: "logos", label: "Logos", href: "/icons/logos/" },
	{ id: "flags", label: "Banderas", href: "/icons/flags/" },
	{ id: "payments", label: "Pagos", href: "/icons/payments/" },
	{ id: "files", label: "Archivos", href: "/icons/files/" },
	{ id: "cursors", label: "Cursores", href: "/icons/cursors/" },
];

/** The items of the navigation of sets (`Tabs` with `href`), each with its count. */
export const setTabs = (counts: Record<IconSet, number>) =>
	ICON_SETS.map((s) => ({ ...s, count: counts[s.id] }));

/**
 * How many logos the gallery shows among the SVGs of `@jotis-me/assets/logos`: the ones of apps, integrations and
 * social networks (the store badges, `store`, belong to `AppStoreBadge`), and the gray version of a logo does not count
 * separately.
 */
export const countLogos = (paths: string[]) =>
	new Set(
		paths.flatMap((p) => {
			const m = p.match(/logos\/(app|integration|social)\/(.+?)(-gray)?\.svg$/);
			return m ? [`${m[1]}/${m[2]}`] : [];
		}),
	).size;

/** The readable name of the categories of each gallery (without count), for the label of the panel. */
export const CATEGORY_LABELS: Partial<Record<GalleryKind, Record<string, string>>> = {
	icons: ICON_CATEGORIES,
	files: FILE_CATEGORIES,
	cursors: CURSOR_CATEGORIES,
};
