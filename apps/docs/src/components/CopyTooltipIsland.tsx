// `CopyTooltip` as an island of the site, for the same reason as `CodeSnippetIsland`. If a copy fails (the browser does
// not allow the use of the clipboard), instead of the bubble there is an error notice that says what happened and how
// to go on, and it does not close by itself (design D8). The notice is loaded only when it is needed: it adds no weight
// to the pages where nothing fails.
import { CopyTooltip, type CopyTooltipProps } from "@jotis-me/react";
import { lazy, Suspense, useState } from "react";

const CopyError = lazy(() => import("./CopyError").then((m) => ({ default: m.CopyError })));

export function CopyTooltipIsland(props: CopyTooltipProps) {
	const [failed, setFailed] = useState(false);
	return (
		<>
			<CopyTooltip {...props} onCopyError={() => setFailed(true)} />
			{failed ? (
				<Suspense fallback={null}>
					<CopyError onClose={() => setFailed(false)} />
				</Suspense>
			) : null}
		</>
	);
}
