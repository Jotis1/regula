// Index «En esta página» (design D1 of redesign-docs-site-v2): vertical `line` `Tabs` with an anchor `href`, which the
// server paints as a `<nav>` of links. Without JavaScript it stays as a list of links with the first one marked; with
// it, `initToc` moves `aria-current="location"` to the one of the section being read. The standards pages and the
// component pages use it.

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
 * Marks the section being read in each `[data-toc]` with `aria-current="location"`: the last one whose title has
 * already passed the top 30% of the window, or the very last one on reaching the end (otherwise, a short last section
 * would never be marked). The links are the anchor ones (`href="#…"`) of the index; the others (related) are not
 * touched.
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
