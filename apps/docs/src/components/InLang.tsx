// The language of what an island paints: every island whose components bring texts goes inside. The server waits for
// the download and paints the same, so nothing changes on arrival.
import { type ComponentType, lazy, type ReactNode, Suspense } from "react";
import type { Lang } from "../lib/i18n";

const English = lazy(() => import("./English").then((m) => ({ default: m.English })));

export function InLang({ lang, children }: { lang: Lang; children: ReactNode }) {
	if (lang === "es") return children;
	return (
		<Suspense fallback={null}>
			<English>{children}</English>
		</Suspense>
	);
}

/** A drawing that an .astro page paints on the server. Its texts cannot wait inside a slot, which has no context. */
export const Drawn = ({ lang, of: Drawing }: { lang: Lang; of: ComponentType<{ lang: Lang }> }) => (
	<InLang lang={lang}>
		<Drawing lang={lang} />
	</InLang>
);
