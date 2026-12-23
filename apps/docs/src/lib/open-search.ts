/**
 * Opens the site search from a page script, with `term` already typed. The search is an island that hydrates when the
 * browser is idle: until it takes the request (`preventDefault`), it is sent again, so an early click is not lost.
 *
 * @param term - What to search for; without it the search opens empty.
 */
export function openSearch(term?: string, tries = 100): void {
	const request = new CustomEvent("regula:search", { detail: term, cancelable: true });
	if (window.dispatchEvent(request) && tries > 0) setTimeout(openSearch, 100, term, tries - 1);
}
