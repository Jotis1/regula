/** How far one has to go in one direction for it to count, in px: less is a finger that trembles. */
const FAR = 8;
/** How much of the top of the screen the header covers. What sticks to the top adds it to its place. */
const COVERS = "--header-nav-height";

/**
 * Hides a header when the page goes down and brings it back when it goes up a little. Without React, for a header that is
 * only HTML: `HeaderNav` does it on its own with `revealOnScrollUp`. Gives back how to stop it.
 *
 * It sticks to the top, moved up by its own height while it is hidden: at the start of the page it is in its place, and
 * the content never moves.
 */
export function revealOnScrollUp(header: HTMLElement): () => void {
	const root = document.documentElement;
	const calm = matchMedia("(prefers-reduced-motion: reduce)");
	const stop = new AbortController();
	const { signal } = stop;
	let shown = false;
	let last = 0;
	/** Where the current direction started. */
	let turn = 0;
	let jumping: ReturnType<typeof setTimeout> | undefined;

	/** Between the start and the end: Safari goes past both and comes back. */
	const place = () => Math.min(Math.max(0, scrollY), Math.max(0, root.scrollHeight - innerHeight));
	const show = (next: boolean) => {
		const height = header.offsetHeight;
		header.style.top = next ? "0px" : `${-height}px`;
		// Only the one that shows writes it: a page can have one for each width
		if (next) root.style.setProperty(COVERS, `${height}px`);
		else if (shown) root.style.removeProperty(COVERS);
		if (next === shown) return;
		shown = next;
		header.style.transition = calm.matches ? "none" : "top 200ms cubic-bezier(.2,.7,.2,1)";
	};
	// A button that was pressed keeps the focus: only the one of the keyboard counts
	const inUse = () => !!header.querySelector(":focus-visible, [aria-expanded=true]");
	const land = () => {
		clearTimeout(jumping);
		// A jump can take several steps: it has ended when none comes for a moment
		jumping = setTimeout(() => {
			jumping = undefined;
			last = turn = place();
		}, 150);
	};
	const jump = () => {
		if (!inUse()) show(false);
		land();
	};

	const onScroll = () => {
		const now = place();
		if (jumping !== undefined) return jump();
		if (now > last !== last > turn) turn = last;
		last = now;
		// At the start it is in its own place, and another width may hide it whole
		if (now === 0 || !header.offsetHeight) show(false);
		else if (Math.abs(now - turn) >= FAR && !(now > turn && inUse())) show(now < turn);
	};
	const onClick = (e: MouseEvent) => {
		const link = e.target instanceof Element ? e.target.closest("a") : null;
		if (link?.hash && link.href.split("#")[0] === location.href.split("#")[0]) jump();
	};

	const onFocus = ({ target }: FocusEvent) => {
		if (!(target instanceof Element) || !target.matches(":focus-visible")) return;
		if (header.contains(target)) show(true);
		// What the keyboard goes to is never left under the header, whether the page has to move or not
		else if (target.getBoundingClientRect().top < header.getBoundingClientRect().bottom) jump();
		else land();
	};

	header.style.position = "sticky";
	header.style.zIndex = "30";
	last = turn = place();
	show(false);
	addEventListener("scroll", onScroll, { passive: true, signal });
	addEventListener("resize", () => show(shown && header.offsetHeight > 0), { signal });
	// Back and forward to a section are a jump too
	addEventListener("popstate", jump, { signal });
	document.addEventListener("click", onClick, { signal });
	document.addEventListener("focusin", onFocus, { signal });
	return () => {
		stop.abort();
		clearTimeout(jumping);
		show(false);
		for (const name of ["position", "z-index", "top", "transition"]) header.style.removeProperty(name);
	};
}
