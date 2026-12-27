// The theme before the first paint. The script leaves the choice and its key on <html> (`data-theme-choice` and
// `data-theme-key`), where `useTheme` and the app's CSS read them, and follows the system and the other tabs.

/** The text of the script `ThemeScript` writes, for a CSP that allows scripts by their hash. */
export function themeScript(storageKey = "theme"): string {
	// `<` escaped, so no key can close the tag
	const key = JSON.stringify(storageKey).replaceAll("<", "\\u003c");
	return `(()=>{const k=${key},r=document.documentElement,m=matchMedia("(prefers-color-scheme: dark)"),apply=()=>{let v=null;try{v=localStorage.getItem(k)}catch{}const c=v==="light"||v==="dark"?v:"system";r.dataset.themeChoice=c;r.classList.toggle("dark-mode",c==="system"?m.matches:c==="dark");dispatchEvent(new Event("regula:theme"))};r.dataset.themeKey=k;apply();m.addEventListener("change",()=>{if(r.dataset.themeChoice==="system")apply()});addEventListener("storage",e=>{if(e.key===k||e.key===null)apply()})})()`;
}

export interface ThemeScriptProps {
	/**
	 * The `localStorage` key that keeps the choice. Each app of a domain needs its own.
	 * @default "theme"
	 */
	storageKey?: string;
	/** The nonce of the page's Content Security Policy, if it uses one. */
	nonce?: string;
}

/** Sets the theme before the first paint. It goes in the `<head>` of every page. */
export function ThemeScript({ storageKey, nonce }: ThemeScriptProps) {
	return (
		<script
			nonce={nonce}
			// Browsers hide the nonce once read, so React would see another value
			suppressHydrationWarning
			// biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed text; its only variable is escaped above
			dangerouslySetInnerHTML={{ __html: themeScript(storageKey) }}
		/>
	);
}
