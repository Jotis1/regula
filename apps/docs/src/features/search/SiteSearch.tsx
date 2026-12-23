// Búsqueda de la web: CommandMenu de @jotis-me/react con Ctrl+K / Cmd+K sobre páginas, componentes, tokens e
// iconos (índice propio, /search-index.json) y el texto completo de las páginas (Pagefind, solo tras el build).
import { CommandMenu, Kbd } from "@jotis-me/react";
import { SearchLg, Star01 } from "@untitledui/icons";
import { useEffect, useRef, useState } from "react";
import { plain, type SearchEntry, searchGroups } from "./entries";

interface PagefindResult {
	url: string;
	excerpt: string;
	meta: { title?: string };
}
interface Pagefind {
	debouncedSearch: (q: string) => Promise<{ results: { data: () => Promise<PagefindResult> }[] } | null>;
}

// Fuera del grafo de Vite: el índice de Pagefind se genera después de `astro build` (en dev no existe)
const PAGEFIND = "/pagefind/pagefind.js";

export function SiteSearch() {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [seed, setSeed] = useState<string>();
	const [entries, setEntries] = useState<SearchEntry[]>([]);
	const [text, setText] = useState<SearchEntry[]>([]);
	const [mac, setMac] = useState(false);
	const pagefind = useRef<Promise<Pagefind | null> | null>(null);
	const loaded = useRef(false);
	const latest = useRef("");
	const trigger = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		setMac(/Mac|iPhone|iPad/.test(navigator.platform));
		// La cabecera pinta escritorio y móvil, cada uno con su isla: solo responde la que se ve
		const shown = () => (trigger.current?.getClientRects().length ?? 0) > 0;
		const onKey = (e: KeyboardEvent) => {
			if (!shown()) return;
			if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setOpen((o) => !o);
			}
		};
		// El menú móvil abre la búsqueda con este evento (no comparte estado con esta isla)
		// The home page sends a term with its frequent searches: the search opens with it already typed
		const onOpen = (e: Event) => {
			if (!shown()) return;
			e.preventDefault(); // taken: `openSearch` stops asking
			const term = (e as CustomEvent<unknown>).detail;
			setSeed(typeof term === "string" ? term : undefined);
			setOpen(true);
		};
		window.addEventListener("keydown", onKey);
		window.addEventListener("regula:search", onOpen);
		return () => {
			window.removeEventListener("keydown", onKey);
			window.removeEventListener("regula:search", onOpen);
		};
	}, []);

	useEffect(() => {
		if (!open || loaded.current) return;
		loaded.current = true;
		fetch("/search-index.json")
			.then((r) => r.json())
			.then(setEntries)
			.catch(() => {
				loaded.current = false;
			});
		pagefind.current ??= import(/* @vite-ignore */ PAGEFIND).catch(() => null);
	}, [open]);

	const onQueryChange = async (q: string) => {
		setQuery(q);
		latest.current = q;
		if (q.trim().length < 2) return setText([]);
		const pf = await pagefind.current;
		const found = await pf?.debouncedSearch(q);
		if (!found) return; // sin Pagefind (dev) o superada por otra búsqueda
		const data = await Promise.all(found.results.slice(0, 6).map((r) => r.data()));
		// Pagefind only drops a search superseded by another search: a shorter query or a closed menu never reach it
		if (latest.current !== q) return;
		setText(
			data.map((d) => ({
				group: "text",
				label: d.meta.title ?? d.url,
				description: plain(d.excerpt),
				href: d.url,
			})),
		);
	};

	const close = () => {
		setOpen(false);
		setQuery("");
		latest.current = "";
		setText([]);
	};

	const groups = searchGroups(entries, query, text).map((g) => ({
		label: g.label,
		items: g.entries.map((e) => ({
			label: e.label,
			description: e.description,
			icon: e.group === "icons" ? Star01 : undefined,
			onSelect: () => location.assign(e.href),
		})),
	}));

	return (
		<>
			{/* Disparador con aspecto de campo (rg-search en reference/docs-design/lib/regula.css). El diseño le pone
			    text-placeholder, pero es la etiqueta de un botón, no un placeholder, y en oscuro se queda en 4,2:1:
			    text-quaternary es el mismo #737373 en claro y en oscuro pasa a 7,7:1. */}
			<button
				ref={trigger}
				type="button"
				onClick={() => setOpen(true)}
				aria-keyshortcuts="Control+K Meta+K"
				// Botón de icono de 44px hasta xl (HeaderM.dc.html; con seis secciones, el campo de 300px no cabe a 1024); desde xl, el campo
				className="flex size-11 items-center justify-center gap-2 rounded-lg text-left text-sm text-quaternary transition-colors duration-100 hover:bg-primary_hover focus-visible:shadow-focus-ring focus-visible:outline-none xl:h-10 xl:w-75 xl:justify-start xl:border xl:border-primary xl:bg-primary xl:pr-2 xl:pl-3 xl:shadow-xs"
			>
				<SearchLg size={20} className="shrink-0 text-fg-quaternary" />
				<span className="sr-only min-w-0 grow truncate xl:not-sr-only">Buscar en Regula</span>
				<Kbd variant="field" className="hidden shrink-0 whitespace-nowrap xl:inline-flex">
					{mac ? "⌘ K" : "Ctrl K"}
				</Kbd>
			</button>
			{open ? (
				<CommandMenu
					onClose={close}
					filter={false}
					defaultQuery={seed}
					onQueryChange={onQueryChange}
					groups={groups}
					placeholder="Busca páginas, componentes, tokens o iconos"
					emptyText={
						entries.length
							? "Nada por aquí. Prueba con lo que hace (borrar, fecha) en vez de cómo se llama."
							: "Cargando el índice…"
					}
					labels={{ dialog: "Buscar en Regula", search: "Buscar en Regula" }}
				/>
			) : null}
		</>
	);
}
