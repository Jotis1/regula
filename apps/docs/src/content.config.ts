import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { area } from "./lib/standards";

// One page per component: the body is its card of the guide; the examples are the ones of the visual parity and the
// code snippets come from src/lib/snippets.ts.
const components = defineCollection({
	loader: glob({ pattern: "*.md", base: "./src/content/components" }),
	schema: z.object({
		name: z.string(),
		description: z.string(),
		/** It needs `client:*` in Astro to respond. */
		interactive: z.boolean(),
		/** Notice under the Astro snippet (function props, islands). */
		astroNote: z.string().optional(),
		/** Source of its types, if it is not packages/react/src/components/<name>.tsx (relative to the root). */
		source: z.string().optional(),
	}),
});

// One standards area per YAML file; the file name is its URL (`/standards/<area>/`). The schema lives in
// src/lib/standards.ts so the tests validate with the same one.
const standards = defineCollection({
	loader: glob({ pattern: "*.yaml", base: "./src/content/standards" }),
	schema: area,
});

// What helps to follow the rules of an area and is not a rule: tables, tokens, code. One optional file per area, with
// the name of its YAML file; the page shows it after the rules.
const standardsReference = defineCollection({
	loader: glob({ pattern: "*.mdx", base: "./src/content/standards-reference" }),
	schema: z.object({}),
});

// The guides of `/start/` and the recipes of `/recipes/`, one MDX file per page
const prose = (folder: string) =>
	defineCollection({
		loader: glob({ pattern: "*.mdx", base: `./src/content/${folder}` }),
		schema: z.object({ title: z.string(), description: z.string() }),
	});

export const collections = {
	components,
	standards,
	standardsReference,
	start: prose("start"),
	recipes: prose("recipes"),
};
