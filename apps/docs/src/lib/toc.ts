// Índice «En esta página» (design D1 de redesign-docs-site-v2): `Tabs` vertical `line` con `href` de ancla, que el
// servidor pinta como una `<nav>` de enlaces. Sin JavaScript queda como lista de enlaces con el primero marcado; con
// él, `initToc` mueve `aria-current="location"` al de la sección que se lee. Lo usan las páginas de normas y de
// componente.

/** Slides the mark from one link to the other, as `Tabs` does when React moves it (here nothing hydrates). */
export function slide(from: HTMLElement, to: HTMLElement): void {
	if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
	to.querySelector(":scope > [aria-hidden]")?.animate(
		{
			translate: [`${from.offsetLeft - to.offsetLeft}px ${from.offsetTop - to.offsetTop}px`, "0 0"],
			// Only the marks as wide as their tab change size: the bar of a vertical one stays as it is
			...(from.offsetWidth === to.offsetWidth
				? {}
				: { width: [`${from.offsetWidth}px`, `${to.offsetWidth}px`] }),
		},
		{ duration: 200, easing: "cubic-bezier(.2,.7,.2,1)" },
	);
}

/**
 * Marca en cada `[data-toc]` la sección que se lee con `aria-current="location"`: la última cuyo título ya ha pasado
 * del 30 % superior de la ventana, o la última de todas al llegar al final (si no, la última sección corta no se
 * marcaría nunca). Los enlaces son los de ancla (`href="#…"`) del índice; los demás (relacionados) no se tocan.
 */
export function initToc(): void {
	for (const toc of document.querySelectorAll<HTMLElement>("[data-toc]")) {
		const links = [...toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
		const targets = links
			.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
			.filter((el): el is HTMLElement => !!el);
		if (!targets.length) continue;
		let frame = 0;
		const mark = () => {
			frame = 0;
			let current: HTMLElement | undefined = targets[0];
			for (const t of targets) if (t.getBoundingClientRect().top < innerHeight * 0.3) current = t;
			if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = targets.at(-1);
			const next = links.find((a) => decodeURIComponent(a.hash.slice(1)) === current?.id);
			const before = links.find((a) => a.hasAttribute("aria-current"));
			if (!next || next === before) return;
			before?.removeAttribute("aria-current");
			next.setAttribute("aria-current", "location");
			if (before) slide(before, next);
			// An index taller than the window follows the reading
			toc.scrollTop = next.offsetTop - toc.clientHeight / 2;
		};
		addEventListener(
			"scroll",
			() => {
				if (!frame) frame = requestAnimationFrame(mark);
			},
			{ passive: true },
		);
		mark();
	}
}
