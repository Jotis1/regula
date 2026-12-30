// Copy to the clipboard and notify the mounted `CopyTooltip`s, which put their bubble over the pressed element. A
// single shared module: `useCopy` (from React) and `CopyTooltip` with `copyAttribute` (from HTML without JavaScript)
// use it.

export interface CopyNotice {
	/** Whether the clipboard accepted the text. */
	ok: boolean;
	/** The pressed element, which the bubble goes over. */
	anchor: Element;
}

const listeners = new Set<(notice: CopyNotice) => void>();

/** Subscribes to the copy notices. Returns how to stop listening. */
export function onCopy(fn: (notice: CopyNotice) => void): () => void {
	listeners.add(fn);
	return () => {
		listeners.delete(fn);
	};
}

/** Whether a `CopyTooltip` is listening, and so tells the result of each copy. */
export const copyIsHeard = () => listeners.size > 0;

/** Gives notice of a copy that has failed in a component that copies on its own (`CodeSnippet`). */
export function reportCopyFailure(anchor: Element): void {
	listeners.values().next().value?.({ ok: false, anchor });
}

/**
 * Copies `text` and gives notice of the result. Returns whether it could. Even if there is no `CopyTooltip` mounted, it
 * copies all the same. It does not wait for anyone to show it: the notice never delays or changes what is copied. If
 * there are several `CopyTooltip`s mounted (the one of the page and the one of an example, for instance), it notifies
 * only the first one: that way a single bubble comes out.
 */
export async function copyText(text: string, anchor: Element): Promise<boolean> {
	let ok = true;
	try {
		await navigator.clipboard.writeText(text);
	} catch {
		ok = false;
	}
	listeners.values().next().value?.({ ok, anchor });
	return ok;
}
