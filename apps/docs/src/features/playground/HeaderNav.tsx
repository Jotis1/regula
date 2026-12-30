// HeaderNav in the interactive example (one file per component: design D4). The brand, the search box, the actions, the
// account and the items with a panel are nodes, and the starting point only carries JSON: they are chosen from prepared
// options.
import {
	AppIcon,
	Button,
	Dropdown,
	type HeaderNavItem,
	type HeaderNavPanel,
	Input,
	NavMenu,
} from "@jotis-me/react";
import { BarChart01, Bell01, CurrencyEuro, File04, HelpCircle, SearchLg } from "@untitledui/icons";
import { type ContentOption, codeOfValue, type Tweak } from "../../lib/playground";

export { HeaderNav as Component } from "@jotis-me/react";

const REACT = "@jotis-me/react";
const ICONS = "@untitledui/icons";

const MENU = (
	<NavMenu.Section title="Producto">
		<NavMenu.Item
			href="#"
			icon={BarChart01}
			iconVariant="boxed"
			title="Informes"
			description="Lo que pasa con tu dinero."
		/>
		<NavMenu.Item
			href="#"
			icon={CurrencyEuro}
			iconVariant="boxed"
			title="Presupuestos"
			description="Gasta con un plan."
		/>
	</NavMenu.Section>
);
const MENU_CODE = [
	'<NavMenu.Section title="Producto">',
	'\t<NavMenu.Item href="#" icon={BarChart01} iconVariant="boxed" title="Informes" description="Lo que pasa con tu dinero." />',
	'\t<NavMenu.Item href="#" icon={CurrencyEuro} iconVariant="boxed" title="Presupuestos" description="Gasta con un plan." />',
	"</NavMenu.Section>",
];
const HELP = (
	<NavMenu.Section title="Recursos">
		<NavMenu.Item
			href="#"
			icon={File04}
			iconVariant="boxed"
			title="Guías"
			description="Aprende paso a paso."
		/>
		<NavMenu.Item
			href="#"
			icon={HelpCircle}
			iconVariant="boxed"
			title="Ayuda"
			description="Pregunta lo que quieras."
		/>
	</NavMenu.Section>
);
const HELP_CODE = [
	'<NavMenu.Section title="Recursos">',
	'\t<NavMenu.Item href="#" icon={File04} iconVariant="boxed" title="Guías" description="Aprende paso a paso." />',
	'\t<NavMenu.Item href="#" icon={HelpCircle} iconVariant="boxed" title="Ayuda" description="Pregunta lo que quieras." />',
	"</NavMenu.Section>",
];

const LINKS = [
	{ label: "Producto", href: "#", current: true },
	{ label: "Precios", href: "#" },
	{ label: "Blog", href: "#" },
	{ label: "Contacto", href: "#" },
];

/** The sections of an app, with a panel in «Producto», and the same as code. */
const withPanel = (
	label: string,
	panel: HeaderNavPanel,
	panelCode: string[],
	icons: string[] = [],
): ContentOption => ({
	label,
	value: [
		{ label: "Inicio", href: "#" },
		{
			label: "Panel",
			href: "#",
			current: true,
			children: [
				{ label: "Resumen", href: "#", current: true },
				{ label: "Avisos", href: "#", badge: 2 },
				{ label: "Analítica", href: "#" },
			],
		},
		{ label: "Producto", panel },
		{ label: "Tareas", href: "#", badge: 8 },
	] satisfies HeaderNavItem[],
	code: [
		"[",
		'\t{ label: "Inicio", href: "#" },',
		"\t{",
		'\t\tlabel: "Panel",',
		'\t\thref: "#",',
		"\t\tcurrent: true,",
		"\t\tchildren: [",
		'\t\t\t{ label: "Resumen", href: "#", current: true },',
		'\t\t\t{ label: "Avisos", href: "#", badge: 2 },',
		'\t\t\t{ label: "Analítica", href: "#" },',
		"\t\t],",
		"\t},",
		"\t{",
		'\t\tlabel: "Producto",',
		"\t\tpanel: {",
		...panelCode.map((line) => `\t\t\t${line}`),
		"\t\t},",
		"\t},",
		'\t{ label: "Tareas", href: "#", badge: 8 },',
		"]",
	].join("\n"),
	imports: { [REACT]: ["NavMenu"], [ICONS]: ["BarChart01", "CurrencyEuro", ...icons] },
});
const columns = (...sections: string[][]) => [
	"columns: [",
	...sections.flatMap((lines) => [...lines.slice(0, -1), `${lines.at(-1)},`]).map((line) => `\t${line}`),
	"],",
];

export const tweaks: Record<string, Tweak> = {
	// It follows the scroll of the whole page, not that of the example: the header of this site shows it
	revealOnScrollUp: { kind: "hidden" },
	brand: {
		kind: "content",
		options: [
			{
				label: "Icono y nombre",
				value: (
					<span className="flex items-center gap-2 font-display text-lg font-bold">
						<AppIcon app="regula" size={32} />
						Regula
					</span>
				),
				code: [
					'<span className="flex items-center gap-2 font-display text-lg font-bold">',
					'\t<AppIcon app="regula" size={32} />',
					"\tRegula",
					"</span>",
				].join("\n"),
				imports: ["AppIcon"],
			},
			{
				label: "Solo el icono",
				value: <AppIcon app="regula" size={32} />,
				code: '<AppIcon app="regula" size={32} />',
				imports: ["AppIcon"],
			},
		],
	},
	search: {
		kind: "content",
		options: [
			{
				label: "Buscador",
				value: <Input aria-label="Buscar" placeholder="Buscar" iconLeading={SearchLg} size="sm" />,
				code: '<Input aria-label="Buscar" placeholder="Buscar" iconLeading={SearchLg} size="sm" />',
				imports: { [REACT]: ["Input"], [ICONS]: ["SearchLg"] },
			},
		],
	},
	actions: {
		kind: "content",
		options: [
			{
				label: "Avisos",
				value: <Button hierarchy="tertiary" iconOnly={Bell01} label="Avisos" />,
				code: '<Button hierarchy="tertiary" iconOnly={Bell01} label="Avisos" />',
				imports: { [REACT]: ["Button"], [ICONS]: ["Bell01"] },
			},
			{
				label: "Entrar y empezar",
				value: (
					<>
						<Button hierarchy="secondary">Entrar</Button>
						<Button>Empezar</Button>
					</>
				),
				code: [
					"<>",
					'\t<Button hierarchy="secondary">Entrar</Button>',
					"\t<Button>Empezar</Button>",
					"</>",
				].join("\n"),
				imports: ["Button"],
			},
		],
	},
	account: {
		kind: "content",
		options: [
			{
				label: "Menú de cuenta",
				value: <Dropdown label="Cuenta" items={[{ label: "Perfil" }, { label: "Salir" }]} />,
				code: '<Dropdown label="Cuenta" items={[{ label: "Perfil" }, { label: "Salir" }]} />',
				imports: ["Dropdown"],
			},
			{
				label: "Avatar con menú",
				value: (
					<Dropdown
						variant="account-avatar"
						label="Cuenta"
						accounts={[{ value: "arthur", name: "Arthur Dent", initials: "AD" }]}
						items={[{ label: "Perfil" }, { label: "Salir" }]}
					/>
				),
				code: [
					"<Dropdown",
					'\tvariant="account-avatar"',
					'\tlabel="Cuenta"',
					'\taccounts={[{ value: "arthur", name: "Arthur Dent", initials: "AD" }]}',
					'\titems={[{ label: "Perfil" }, { label: "Salir" }]}',
					"/>",
				].join("\n"),
				imports: ["Dropdown"],
			},
		],
	},
	items: {
		kind: "content",
		options: [
			withPanel("Con menús", { columns: [MENU] }, columns(MENU_CODE)),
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
				[
					'width: "md",',
					...columns(MENU_CODE),
					'aside: <NavMenu.Card title="Ya está aquí el nuevo panel" description="Más claro y más rápido." />,',
				],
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
				[
					...columns(MENU_CODE),
					"footer: (",
					'\t<a href="#" className="text-sm font-semibold text-brand-secondary no-underline">Ver todo</a>',
					"),",
				],
			),
			withPanel(
				"Dos columnas",
				{ width: "md", columns: [MENU, HELP] },
				['width: "md",', ...columns(MENU_CODE, HELP_CODE)],
				["File04", "HelpCircle"],
			),
			{ label: "Solo enlaces", value: LINKS, code: codeOfValue(LINKS) },
		],
	},
};
