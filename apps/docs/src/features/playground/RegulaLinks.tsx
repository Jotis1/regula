// RegulaLinks paints nothing: in the example, a small app of two pages, whose link changes the page without loading it.
import { Badge, Pager, RegulaLinks } from "@jotis-me/react";
import { type ComponentProps, useState } from "react";
import type { Tweak } from "../../lib/playground";

const PAGES = [
	{ href: "/gastos", label: "Gastos" },
	{ href: "/presupuestos", label: "Presupuestos" },
	{ href: "/recibos", label: "Recibos" },
];

export const tweaks: Record<string, Tweak> = {
	link: {
		kind: "content",
		options: [
			{
				label: "MiEnlace",
				value: true,
				code: "MiEnlace",
				setup: "// El del router de la app: aquí, un <a> que además pide su página por adelantado\nconst MiEnlace: LinkComponent = ({ href, ...rest }) => <a href={href} data-prefetch {...rest} />;",
				imports: ["type LinkComponent"],
			},
		],
	},
	children: {
		kind: "content",
		options: [
			{
				label: "Un Pager",
				value: true,
				code: '<Pager prev={{ href: "/gastos", label: "Gastos" }} next={{ href: "/recibos", label: "Recibos" }} />',
				imports: ["Pager"],
			},
		],
	},
};

export function Component() {
	const [at, setAt] = useState(1);
	const [Own] = useState(() => ({ href, ...rest }: ComponentProps<"a">) => (
		<a
			{...rest}
			href={href}
			onClick={(e) => {
				e.preventDefault();
				setAt(PAGES.findIndex((p) => p.href === href));
			}}
		/>
	));
	return (
		<div className="flex w-full max-w-md flex-col items-center gap-6">
			<Badge>{PAGES[at]?.href}</Badge>
			<RegulaLinks link={Own}>
				<Pager className="w-full" prev={PAGES[at - 1]} next={PAGES[at + 1]} />
			</RegulaLinks>
		</div>
	);
}
