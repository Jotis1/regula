import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { area } from "./lib/standards";

const foundations = defineCollection({
	// Only MDX: a plain .md cannot use the components of `components/mdx.ts` and would paint bare tags
	loader: glob({ pattern: "*.mdx", base: "./src/content/foundations" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		order: z.number(),
	}),
});

// Una página por componente: el cuerpo es su ficha de la guía; los ejemplos son los de la paridad visual
// y los fragmentos de código salen de src/lib/snippets.ts.
const components = defineCollection({
	loader: glob({ pattern: "*.md", base: "./src/content/components" }),
	schema: z.object({
		name: z.string(),
		description: z.string(),
		/** Necesita `client:*` en Astro para responder. */
		interactive: z.boolean(),
		/** Aviso bajo el fragmento de Astro (props función, islas). */
		astroNote: z.string().optional(),
		/** Fuente de sus tipos, si no es packages/react/src/components/<name>.tsx (relativa a la raíz). */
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

export const collections = { foundations, components, standards, standardsReference };
