"use client";

import nextLink from "next/link.js";
import { useRouter } from "next/navigation.js";
import { type ComponentProps, type ReactNode, useMemo } from "react";
import { RegulaLinks } from "../components/RegulaLinks.js";

// Next.js is CommonJS: the module is the component itself, and its types say that it is inside `default`
const NextLink = nextLink as unknown as typeof nextLink.default;

export interface RegulaNextProps {
	/**
	 * `false` turns off loading ahead the pages of the links that are seen, which Next.js does in production. For an app
	 * with very long menus.
	 */
	prefetch?: false;
	/** The app. */
	children: ReactNode;
}

/** Makes every Regula link a `next/link`. It goes once, in `app/layout.tsx`, around the app. */
export function RegulaNext({ prefetch, children }: RegulaNextProps) {
	const router = useRouter();
	const link = useMemo(
		() => (props: ComponentProps<"a"> & { href: string }) => <NextLink prefetch={prefetch} {...props} />,
		[prefetch],
	);
	return (
		<RegulaLinks link={link} navigate={router.push}>
			{children}
		</RegulaLinks>
	);
}
