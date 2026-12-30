// Island of the 21:9 example of StreamScene (`WideScene.astro`): it imports the scene by name, like
// `CodeSnippetIsland`, so that the bundler does not take the whole index of `@jotis-me/react`. Without `scale`, the
// 2580×1080 canvas measures its container. `headingLevel={2}`: the page already has its `<h1>` (SEO-004).
import { StreamScene } from "@jotis-me/react";

export function WideSceneCanvas({ next }: { next: string }) {
	return <StreamScene width={2580} type="ending" next={next} headingLevel={2} />;
}
