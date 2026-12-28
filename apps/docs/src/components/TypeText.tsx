import { CODE } from "../lib/inline";
import { typeId } from "../lib/type-names";

/** A type as code, where each name that the page explains takes to its explanation. */
export function TypeText({ text, types = [] }: { text: string; types?: string[] }) {
	return (
		<code className={CODE}>
			{text.split(/(\b[A-Z]\w+)/).map((part, i) =>
				types.includes(part) ? (
					<a
						// biome-ignore lint/suspicious/noArrayIndexKey: the pieces of a text that does not change
						key={i}
						href={`#${typeId(part)}`}
						className="text-brand-secondary underline underline-offset-2 hover:text-brand-secondary_hover"
					>
						{part}
					</a>
				) : (
					part
				),
			)}
		</code>
	);
}
