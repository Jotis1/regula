/**
 * Opens what holds the target of an anchor, on arrival and each time a link to it is pressed. A link to the anchor that
 * is already in the address fires no `hashchange`, so the presses are listened to as well.
 */
export function openTargets(open: (target: HTMLElement) => void): void {
	const go = (hash: string) => {
		const target = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
		if (!target) return;
		open(target);
		target.scrollIntoView();
	};
	addEventListener("hashchange", () => go(location.hash));
	document.addEventListener("click", (e) => {
		const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
		if (link && link.hash === location.hash) go(link.hash);
	});
	go(location.hash);
}
