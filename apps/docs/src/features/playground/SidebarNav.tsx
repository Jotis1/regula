// SidebarNav in the interactive example (one file per component: design D4). The brand and the featured card are nodes
// and the starting point only carries JSON: they are chosen from prepared options. It is painted next to a page, as in
// an app.
import { AppIcon, SidebarCards, SidebarNav, type SidebarNavProps } from "@jotis-me/react";
import { prepared, type Tweak } from "../../lib/playground";

function SidebarNavInApp(props: SidebarNavProps) {
	return (
		<div className="flex h-190 overflow-hidden rounded-xl border border-secondary bg-primary">
			{/* These types are a box with its own border: against the frame, both lines would touch */}
			<div
				className={
					props.variant === "slim" || props.variant?.startsWith("sections") ? "flex p-2" : "flex"
				}
			>
				<SidebarNav {...props} />
			</div>
			<div aria-hidden="true" className="flex min-w-0 flex-1 flex-col gap-4 p-6">
				<div className="h-8 w-1/2 rounded-md bg-secondary" />
				<div className="h-40 rounded-xl bg-secondary" />
				<div className="h-40 rounded-xl bg-secondary" />
			</div>
		</div>
	);
}

export { SidebarNavInApp as Component };

const PANEL = [
	{ icon: "Eye", label: "Resumen", href: "#", current: true },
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
	onOpenSearch: {
		kind: "content",
		options: [{ label: "Abre el de la app", value: () => {}, code: "() => {}" }],
	},
	searchShortcut: { kind: "text" },
	items: {
		kind: "content",
		options: [
			prepared("Con submenú", [
				{ icon: "HomeLine", label: "Inicio", href: "#" },
				{ icon: "BarChart01", label: "Panel", defaultOpen: true, children: PANEL },
				{ icon: "File04", label: "Documentos", href: "#", badge: 3 },
				{ icon: "Users01", label: "Equipo", href: "#" },
			]),
			prepared("Lista sencilla", [
				{ icon: "HomeLine", label: "Inicio", href: "#", current: true },
				{ icon: "File04", label: "Documentos", href: "#" },
				{ icon: "Users01", label: "Equipo", href: "#" },
			]),
			prepared("Con atajos de teclado", [
				{ icon: "HomeLine", label: "Inicio", href: "#", current: true, shortcut: "⌘1" },
				{ icon: "File04", label: "Documentos", href: "#", shortcut: "⌘2" },
				{ icon: "Users01", label: "Equipo", href: "#", shortcut: "⌘3" },
			]),
		],
	},
	sections: {
		kind: "content",
		options: [
			prepared("General y apps", [
				{
					title: "General",
					items: [
						{ icon: "HomeLine", label: "Inicio", href: "#" },
						{ icon: "BarChart01", label: "Panel", href: "#", current: true },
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
			prepared("Ajustes de una cuenta", [
				{
					title: "Tu cuenta",
					items: [
						{ icon: "User01", label: "Perfil", href: "#", current: true },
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
			prepared("Ajustes", [{ icon: "Settings02", label: "Ajustes", href: "#" }]),
			prepared("Ayuda y ajustes", [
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
			prepared("Dos cuentas", {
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
			prepared("Arthur Dent", {
				name: "Arthur Dent",
				supporting: "arthur@example.com",
				initials: "AD",
			}),
		],
	},
};
