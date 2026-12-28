"use client";

import type { ReactNode } from "react";
import { RouterProvider } from "react-aria-components";
import { type LinkComponent, LinksContext } from "../internal/link.js";

export interface RegulaLinksProps {
	/** The link of the framework: it gets the props of an `<a>`. */
	link: LinkComponent;
	/** Goes to an address without loading the page again, for the options of a menu: they are not links of the page. */
	navigate?: (href: string) => void;
	/** The app, or the part of it that has these links. */
	children: ReactNode;
}

/**
 * Makes every Regula link below it the one of the framework of the app, so that going to another page does not load it
 * all again. For Next.js it is already made: `RegulaNext`, in `@jotis-me/react/next`. Astro does not need it.
 */
export function RegulaLinks({ link, navigate, children }: RegulaLinksProps) {
	const app = <LinksContext.Provider value={link}>{children}</LinksContext.Provider>;
	return navigate ? <RouterProvider navigate={navigate}>{app}</RouterProvider> : app;
}
