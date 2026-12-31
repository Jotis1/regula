// `?en` gives an example in English (`lib/example-texts.ts`), with the same exports as in Spanish
declare module "*/visuals/index.ts?en" {
	export const VISUALS: typeof import("./components/standards/visuals").VISUALS;
}
declare module "*/screens.tsx?en" {
	export const SCREENS: typeof import("./components/recipes/screens").SCREENS;
}
