// Search of the site: CommandMenu from @jotis-me/react with Ctrl+K / Cmd+K over pages, components, tokens and icons
// (its own index, /search-index.json) and the full text of the pages (Pagefind, only after the build).
import { CommandMenu, Kbd } from "@jotis-me/react";
import { SearchLg, Star01 } from "@untitledui/icons";
import { useEffect, useRef, useState } from "react";
import { InLang } from "../../components/InLang";
import type { Lang } from "../../lib/i18n";
import type { ShellTexts } from "../../lib/i18n/es/shell";
import { plain, type SearchEntry, searchGroups } from "./entries";

interface PagefindResult {
	url: string;
	excerpt: string;
	meta: { title?: string };
}
interface Pagefind {
	debouncedSearch: (q: string) => Promise<{ results: { data: () => Promise<PagefindResult> }[] } | null>;
}

// Outside Vite's graph: the Pagefind index is generated after `astro build` (in dev it does not exist)
const PAGEFIND = "/pagefind/pagefind.js";

interface SiteSearchProps {
	texts: ShellTexts["search"];
	lang: Lang;
}

export function SiteSearch({ texts, lang }: SiteSearchProps) {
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
		// The header paints desktop and mobile, and the mobile menu repeats its bar: only the one that is seen and not
		// covered responds
		const shown = () =>
			(trigger.current?.getClientRects().length ?? 0) > 0 &&
			!trigger.current?.closest("[inert], [aria-hidden=true]");
		const onKey = (e: KeyboardEvent) => {
			if (!shown()) return;
			if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setOpen((o) => !o);
			}
		};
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
		fetch(lang === "en" ? "/en/search-index.json" : "/search-index.json")
			.then((r) => r.json())
			.then(setEntries)
			.catch(() => {
				loaded.current = false;
			});
		pagefind.current ??= import(/* @vite-ignore */ PAGEFIND).catch(() => null);
	}, [open, lang]);

	const onQueryChange = async (q: string) => {
		setQuery(q);
		latest.current = q;
		if (q.trim().length < 2) return setText([]);
		const pf = await pagefind.current;
		const found = await pf?.debouncedSearch(q);
		if (!found) return; // without Pagefind (dev) or superseded by another search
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
		label: texts.groups[g.group],
		items: g.entries.map((e) => ({
			label: e.label,
			description: e.description,
			icon: e.group === "icons" ? Star01 : undefined,
			onSelect: () => location.assign(e.href),
		})),
	}));

	return (
		<InLang lang={lang}>
			{/* Trigger that looks like a field (rg-search in reference/docs-design/lib/regula.css). The design gives it
			    text-placeholder, but it is the label of a button, not a placeholder: text-quaternary has the same
			    values. */}
			<button
				ref={trigger}
				type="button"
				onClick={() => setOpen(true)}
				aria-keyshortcuts="Control+K Meta+K"
				// 44px icon button up to xl (HeaderM.dc.html; the 300px field does not fit at 1024); from xl,
				// the field
				className="flex size-11 items-center justify-center gap-2 rounded-lg text-left text-sm text-quaternary transition-colors duration-100 hover:bg-primary_hover focus-visible:shadow-focus-ring focus-visible:outline-none xl:h-10 xl:w-75 xl:justify-start xl:border xl:border-primary xl:bg-primary xl:pr-2 xl:pl-3 xl:shadow-xs"
			>
				<SearchLg size={20} className="shrink-0 text-fg-quaternary" />
				<span className="sr-only min-w-0 grow truncate xl:not-sr-only">{texts.title}</span>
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
					shortcut={mac ? "⌘K" : "Ctrl K"}
					placeholder={texts.placeholder}
					labels={{
						dialog: texts.title,
						search: texts.title,
						noResultsHint: entries.length ? texts.nothing : texts.loading,
					}}
				/>
			) : null}
		</InLang>
	);
}
