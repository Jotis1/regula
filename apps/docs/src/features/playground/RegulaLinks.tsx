// RegulaLinks paints nothing: in the example, a small app of two pages, whose link changes the page without loading it.
import { Badge, Pager, RegulaLinks } from "@jotis-me/react";
import { type ComponentProps, useState } from "react";

const PAGES = [
	{ href: "/gastos", label: "Gastos" },
	{ href: "/presupuestos", label: "Presupuestos" },
	{ href: "/recibos", label: "Recibos" },
];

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
				<Pager className="w-full" previous={PAGES[at - 1]} next={PAGES[at + 1]} />
			</RegulaLinks>
		</div>
	);
}
