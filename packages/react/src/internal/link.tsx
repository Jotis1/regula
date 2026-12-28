"use client";

import { type ComponentProps, type ComponentType, createContext, useContext } from "react";
import { opensInNewTab as inSpanish } from "../messages/new-tab.js";
import { MessagesContext } from "./messages-context.js";

/** The link of the app: it gets the props of an `<a>`, `href` always as a text. */
export type LinkComponent = ComponentType<ComponentProps<"a"> & { href: string }>;

export const LinksContext = createContext<LinkComponent | undefined>(undefined);

/**
 * Every link of the package that goes to another page of the app. It is an `<a>`, or the link that the app has chosen
 * with `RegulaLinks`. Without `href` (a link turned off) and for a download, there is nowhere to navigate: an `<a>`.
 * With `target="_blank"`, its name says that it opens in another tab.
 */
export function Link({ href, ...rest }: ComponentProps<"a">) {
	const Own = useContext(LinksContext);
	const opensInNewTab = useContext(MessagesContext)?.opensInNewTab ?? inSpanish;
	const label = rest["aria-label"];
	const props =
		rest.target !== "_blank" || href === undefined
			? rest
			: label
				? { ...rest, "aria-label": `${label} ${opensInNewTab}` }
				: {
						...rest,
						children: (
							<>
								{rest.children}
								<span className="sr-only"> {opensInNewTab}</span>
							</>
						),
					};
	return Own && href !== undefined && props.download === undefined ? (
		<Own href={href} {...props} />
	) : (
		<a href={href} {...props} />
	);
}
