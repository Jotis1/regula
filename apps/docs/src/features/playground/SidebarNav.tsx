// SidebarNav en el ejemplo interactivo (un fichero por componente: design D4). La marca y la tarjeta destacada son nodos y el
// punto de partida solo lleva JSON: se eligen entre opciones preparadas. It is painted next to a page, as in an app.
import {
	AppIcon,
	SidebarCards,
	SidebarNav,
	type SidebarNavItem,
	type SidebarNavProps,
	type SidebarNavSection,
} from "@jotis-me/react";
import { type ContentOption, codeOfValue, type Tweak } from "../../lib/playground";

function SidebarNavInApp(props: SidebarNavProps) {
	return (
		<div className="flex h-190 overflow-hidden rounded-xl border border-secondary bg-primary">
			<SidebarNav {...props} />
			<div aria-hidden="true" className="flex min-w-0 flex-1 flex-col gap-4 p-6">
				<div className="h-8 w-1/2 rounded-md bg-secondary" />
				<div className="h-40 rounded-xl bg-secondary" />
				<div className="h-40 rounded-xl bg-secondary" />
			</div>
		</div>
	);
}

export { SidebarNavInApp as Component };

const option = (label: string, value: SidebarNavItem[] | SidebarNavSection[] | object): ContentOption => ({
	label,
	value,
	code: codeOfValue(value),
});

const PANEL = [
	{ icon: "Eye", label: "Resumen", href: "#", active: true },
	{ icon: "Bell01", label: "Avisos", href: "#", badge: 10 },
	{ icon: "Star01", label: "Guardados", href: "#" },
];

export const tweaks: Record<string, Tweak> = {
	brand: {
		kind: "content",
		options: [
			{
				label: "Icono y nombre",
				value: (
					<>
						<AppIcon app="regula" size={32} />
						Regula
					</>
				),
				code: ["<>", '\t<AppIcon app="regula" size={32} />', "\tRegula", "</>"].join("\n"),
				imports: ["AppIcon"],
			},
			{ label: "Solo el nombre", value: "Regula", code: '"Regula"' },
		],
	},
	mark: {
		kind: "content",
		options: [
			{
				label: "Icono de la app",
				value: <AppIcon app="regula" size={32} />,
				code: '<AppIcon app="regula" size={32} />',
				imports: ["AppIcon"],
			},
		],
	},
	items: {
		kind: "content",
		options: [
			option("Con submenú", [
				{ icon: "HomeLine", label: "Inicio", href: "#" },
				{ icon: "BarChart01", label: "Panel", defaultOpen: true, children: PANEL },
				{ icon: "File04", label: "Documentos", href: "#", badge: 3 },
				{ icon: "Users01", label: "Equipo", href: "#" },
			]),
			option("Lista sencilla", [
				{ icon: "HomeLine", label: "Inicio", href: "#", active: true },
				{ icon: "File04", label: "Documentos", href: "#" },
				{ icon: "Users01", label: "Equipo", href: "#" },
			]),
			option("Con atajos de teclado", [
				{ icon: "HomeLine", label: "Inicio", href: "#", active: true, shortcut: "⌘1" },
				{ icon: "File04", label: "Documentos", href: "#", shortcut: "⌘2" },
				{ icon: "Users01", label: "Equipo", href: "#", shortcut: "⌘3" },
			]),
		],
	},
	sections: {
		kind: "content",
		options: [
			option("General y apps", [
				{
					title: "General",
					items: [
						{ icon: "HomeLine", label: "Inicio", href: "#" },
						{ icon: "BarChart01", label: "Panel", href: "#", active: true },
					],
				},
				{
					title: "Apps",
					items: [
						{ icon: "File04", label: "Documentos", href: "#", badge: 3 },
						{
							icon: "Folder",
							label: "Carpetas",
							defaultOpen: true,
							children: [
								{ label: "Recientes", href: "#", badge: 8 },
								{ label: "Compartidas", href: "#", badge: 4 },
							],
						},
					],
				},
			]),
			option("Ajustes de una cuenta", [
				{
					title: "Tu cuenta",
					items: [
						{ icon: "User01", label: "Perfil", href: "#", active: true },
						{ icon: "Bell01", label: "Avisos", href: "#" },
						{ icon: "Lock01", label: "Contraseña", href: "#" },
					],
				},
				{
					title: "Espacio de trabajo",
					items: [
						{ icon: "Users01", label: "Personas", href: "#", badge: 12 },
						{ icon: "CurrencyEuro", label: "Facturación", href: "#" },
					],
				},
			]),
		],
	},
	footerItems: {
		kind: "content",
		options: [
			option("Ajustes", [{ icon: "Settings02", label: "Ajustes", href: "#" }]),
			option("Ayuda y ajustes", [
				{ icon: "HelpCircle", label: "Ayuda", href: "#" },
				{ icon: "Settings02", label: "Ajustes", href: "#" },
			]),
		],
	},
	featured: {
		kind: "content",
		options: [
			{
				label: "Espacio usado",
				value: (
					<SidebarCards.Progress
						title="Espacio usado"
						description="Has gastado 8 de tus 10 GB."
						value={80}
					/>
				),
				code: '<SidebarCards.Progress title="Espacio usado" description="Has gastado 8 de tus 10 GB." value={80} />',
				imports: ["SidebarCards"],
			},
			{
				label: "Mejorar el plan",
				value: (
					<SidebarCards.Upgrade
						title="Pásate a Pro"
						description="Proyectos sin límite y más espacio."
						cta="Ver planes"
						href="#"
					/>
				),
				code: '<SidebarCards.Upgrade title="Pásate a Pro" description="Proyectos sin límite y más espacio." cta="Ver planes" href="#" />',
				imports: ["SidebarCards"],
			},
		],
	},
	account: {
		kind: "content",
		options: [
			option("Dos cuentas", {
				items: [{ icon: "User01", label: "Ver perfil" }],
				accounts: [
					{
						value: "arthur",
						name: "Arthur Dent",
						email: "arthur@example.com",
						initials: "AD",
						status: "online",
					},
					{ value: "ford", name: "Ford Prefect", email: "ford@example.com", initials: "FP" },
				],
			}),
		],
	},
	user: {
		kind: "content",
		options: [
			option("Arthur Dent", {
				name: "Arthur Dent",
				supporting: "arthur@example.com",
				initials: "AD",
			}),
		],
	},
};
