// When a code to copy needs a component of the client: the same rule for the three places that write one (the snippet of a
// card, the interactive example and the compositions).

/**
 * It has a hook or a function, or gives an icon, which is a function, to a component of the client: none of them can go from
 * a component of the server.
 */
export const isLive = (code: string, icons: boolean) => icons || /\) =>|\buse[A-Z]\w*\(/.test(code);

/** From an .astro file, a function or a piece of JSX inside a prop does not reach React. */
export const crossesAstro = (code: string, live: boolean) =>
	!(live || /[{[:]\s*\(?\s*<[A-Za-z>]/.test(code.replace(/\{\/\*.*\*\/\}/g, "")));

/** For Astro, what does not cross goes in a file of React: the code of Next.js. */
export const astroPage = (directive: string) =>
	`---\n// Lleva iconos, funciones o componentes en las props, y no pasan de un .astro a React:\n// guarda el código de Next.js en src/components/Page.tsx\nimport Page from "../components/Page";\n---\n\n<Page${directive} />`;
