"use client";

import { type ComponentProps, type ComponentType, createContext, useContext } from "react";

/** The link of the app: it gets the props of an `<a>`, `href` always as a text. */
export type LinkComponent = ComponentType<ComponentProps<"a"> & { href: string }>;

export const LinksContext = createContext<LinkComponent | undefined>(undefined);

/**
 * Every link of the package that goes to another page of the app. It is an `<a>`, or the link that the app has chosen
 * with `RegulaLinks`. Without `href` (a link turned off) and for a download, there is nowhere to navigate: an `<a>`.
 */
export function Link({ href, ...props }: ComponentProps<"a">) {
	const Own = useContext(LinksContext);
	return Own && href !== undefined && props.download === undefined ? (
		<Own href={href} {...props} />
	) : (
		<a href={href} {...props} />
	);
}
