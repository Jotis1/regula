// HeaderNav en el ejemplo interactivo (un fichero por componente: design D4), con la marca de Regula y sus acciones:
// `brand`, `actions` y `account` son nodos y el punto de partida solo lleva JSON. Los elementos con panel también son
// nodos: se eligen entre opciones preparadas.
import { AppIcon, Button, Dropdown, HeaderNav, type HeaderNavPanel, Input, NavMenu } from "@jotis-me/react";
import { BarChart01, Bell01, CurrencyEuro, SearchLg } from "@untitledui/icons";
import type { ComponentProps } from "react";
import type { ContentOption, Tweak } from "../../lib/playground";

function HeaderNavWithBrand(
	props: Omit<ComponentProps<typeof HeaderNav>, "brand" | "search" | "actions" | "account">,
) {
	return (
		<HeaderNav
			brand={
				<span className="flex items-center gap-2 font-display text-lg font-bold">
					<AppIcon app="regula" size={32} />
					Regula
				</span>
			}
			search={<Input aria-label="Buscar" placeholder="Buscar" icon={SearchLg} size="sm" />}
			actions={<Button hierarchy="tertiary" iconOnly={Bell01} label="Avisos" />}
			account={<Dropdown label="Cuenta" items={[{ label: "Perfil" }, { label: "Salir" }]} />}
			{...props}
		/>
	);
}

export { HeaderNavWithBrand as Component };

const MENU = (
	<NavMenu.Section title="Producto">
		<NavMenu.Item
			href="#"
			icon={BarChart01}
			iconStyle="boxed"
			title="Informes"
			description="Lo que pasa con tu dinero."
		/>
		<NavMenu.Item
			href="#"
			icon={CurrencyEuro}
			iconStyle="boxed"
			title="Presupuestos"
			description="Gasta con un plan."
		/>
	</NavMenu.Section>
);
const MENU_CODE = `<NavMenu.Section title="Producto">
				<NavMenu.Item href="#" icon={BarChart01} iconStyle="boxed" title="Informes" description="Lo que pasa con tu dinero." />
				<NavMenu.Item href="#" icon={CurrencyEuro} iconStyle="boxed" title="Presupuestos" description="Gasta con un plan." />
			</NavMenu.Section>`;

/** Two items with the panel and two links, and the same as code. */
const withPanel = (label: string, panel: HeaderNavPanel, code: string): ContentOption => ({
	label,
	value: [
		{ label: "Producto", panel },
		{ label: "Precios", href: "#" },
		{ label: "Recursos", panel },
		{ label: "Quiénes somos", href: "#" },
	],
	code: `[\n\t{\n\t\tlabel: "Producto",\n\t\tpanel: {\n${code}\t\t},\n\t},\n\t{ label: "Precios", href: "#" },\n]`,
	imports: ["NavMenu"],
});
const columns = (n: number) => `\t\t\tcolumns: [${Array(n).fill(MENU_CODE).join(", ")}],\n`;

export const tweaks: Record<string, Tweak> = {
	// It follows the scroll of the whole page, not that of the example: the header of this site shows it
	revealOnScrollUp: { kind: "hidden" },
	items: {
		kind: "content",
		options: [
			withPanel("Con menús", { columns: [MENU] }, columns(1)),
			withPanel(
				"Con tarjeta",
				{
					width: "md",
					columns: [MENU],
					aside: (
						<NavMenu.Card
							title="Ya está aquí el nuevo panel"
							description="Más claro y más rápido."
						/>
					),
				},
				`\t\t\twidth: "md",\n${columns(1)}\t\t\taside: <NavMenu.Card title="Ya está aquí el nuevo panel" description="Más claro y más rápido." />,\n`,
			),
			withPanel(
				"Con pie",
				{
					columns: [MENU],
					footer: (
						<a href="#top" className="text-sm font-semibold text-brand-secondary no-underline">
							Ver todo
						</a>
					),
				},
				`${columns(1)}\t\t\tfooter: <a href="/producto/">Ver todo</a>,\n`,
			),
			withPanel(
				"Dos columnas",
				{ width: "md", columns: [MENU, MENU] },
				`\t\t\twidth: "md",\n${columns(2)}`,
			),
		],
	},
};
