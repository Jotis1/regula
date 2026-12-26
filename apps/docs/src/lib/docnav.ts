// Filtro de la navegación lateral (SideNav.astro), en el navegador. Se activa sobre cada `[data-docnav]`: la del
// lateral al cargar y la del menú móvil al abrirse, que hasta entonces no está en la página. El campo es el `search`
// del `SidebarNav`, a la vista desde el primer pintado para que el menú no se mueva.
import { fold } from "./fold";

/** Texto extra por el que se encuentra cada enlace (`href` a texto sin tildes), de la etiqueta JSON de SideNav. */
function readKeywords(root: HTMLElement): Record<string, string> {
	try {
		return JSON.parse(root.querySelector("[data-docnav-keywords]")?.textContent || "{}");
	} catch {
		return {};
	}
}

/** Hace funcionar el filtro. Llamarla dos veces sobre la misma navegación no hace nada. */
export function initDocNav(root: HTMLElement) {
	if (root.dataset.docnavReady) return;
	const input = root.querySelector<HTMLInputElement>("nav input");
	const empty = root.querySelector<HTMLElement>("[data-docnav-empty]");
	if (!input || !empty) return;
	root.dataset.docnavReady = "true";
	input.setAttribute("aria-keyshortcuts", "/");
	input.autocomplete = "off";
	const keywords = readKeywords(root);
	// Cada enlace con su fila (`<li>`) y lo que se busca en él: su texto y las palabras extra
	const links = [...root.querySelectorAll<HTMLAnchorElement>("nav a[href]")].map((a) => ({
		a,
		row: (a.closest("li") ?? a) as HTMLElement,
		words: fold(`${a.textContent ?? ""} ${keywords[a.getAttribute("href") ?? ""] ?? ""}`),
	}));
	const groups = [...root.querySelectorAll<HTMLDetailsElement>("nav details")].map((details) => ({
		details,
		row: (details.closest("li") ?? details) as HTMLElement,
		links: links.filter((l) => details.contains(l.a)),
	}));
	// Lo que el usuario abrió o cerró sin filtrar se recupera al vaciar el filtro
	let opened = groups.map((g) => g.details.open);

	input.addEventListener("focus", () => {
		if (!input.value) opened = groups.map((g) => g.details.open);
	});
	input.addEventListener("input", () => {
		const q = fold(input.value.trim());
		// Every word, in any order, as the component index and the site search do; no text is one empty word
		const needles = q.split(/\s+/);
		let shown = 0;
		for (const l of links) {
			const hit = needles.every((w) => l.words.includes(w));
			l.row.hidden = !hit;
			if (hit) shown++;
		}
		groups.forEach((g, i) => {
			const hits = g.links.some((l) => !l.row.hidden);
			g.row.hidden = !hits;
			g.details.open = q ? hits : (opened[i] as boolean);
		});
		empty.hidden = shown > 0;
	});
	// Typed, or restored by the browser, before this script arrived
	if (input.value) input.dispatchEvent(new Event("input"));
	listenShortcut();
}

let listening = false;
/** "/" lleva al filtro de la navegación que se ve, salvo que se esté escribiendo en otro campo. */
function listenShortcut() {
	if (listening) return;
	listening = true;
	document.addEventListener("keydown", (e) => {
		if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
		if ((e.target as HTMLElement | null)?.closest("input, textarea, select, [contenteditable]")) return;
		const input = [...document.querySelectorAll<HTMLInputElement>("[data-docnav-ready] nav input")].find(
			(i) => i.checkVisibility(),
		);
		if (!input) return;
		e.preventDefault();
		input.focus();
	});
}
