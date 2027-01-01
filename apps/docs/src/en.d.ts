// `?en` gives an example in English (`lib/example-texts.ts`), with the same exports as in Spanish
declare module "*/visuals/index.ts?en" {
	export const VISUALS: typeof import("./components/standards/visuals").VISUALS;
}
