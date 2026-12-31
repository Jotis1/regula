// A version of the changelog, folded. Painted on the server: `title` and `aside` cannot be written in an .astro file.
import { Disclosure } from "@jotis-me/react";
import type { ReactNode } from "react";

interface ChangeVersionProps {
	version: string;
	/** The name of the version, if it has one. Only folded: open, its picture says it. */
	name?: string;
	/** How many changes it brings. */
	count: string;
	open: boolean;
	children?: ReactNode;
}

export const ChangeVersion = ({ version, name, count, open, children }: ChangeVersionProps) => (
	<div data-version={version}>
		<Disclosure
			defaultOpen={open}
			title={
				// Larger than its sections, so the jump from one version to the next shows
				<span className="flex flex-wrap items-baseline gap-x-3">
					<h2
						id={`v${version}`}
						className="m-0 py-3 font-display text-display-xs font-semibold text-primary"
					>
						{version}
					</h2>
					{name && (
						<span
							lang="en"
							className="text-md font-normal text-tertiary group-open/disclosure:hidden"
						>
							{name}
						</span>
					)}
				</span>
			}
			aside={<span className="font-normal text-tertiary">{count}</span>}
		>
			{children}
		</Disclosure>
	</div>
);
