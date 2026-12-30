// `CodeSnippet` as an island of the site. A component of the package is not hydrated directly: Astro would point the
// island at the index of `@jotis-me/react`, which becomes an entry point and forces all its components to be kept in
// the JS of every page. This island imports it by name and the bundler only takes what it uses.
import { CodeSnippet, type CodeSnippetProps } from "@jotis-me/react";

export function CodeSnippetIsland(props: CodeSnippetProps) {
	return <CodeSnippet {...props} />;
}
