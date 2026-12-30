// The mobile menu with the same content in HeaderNav and in SidebarNav, and the header of a public site with panels: see
// src/pages/visual/mobile-menu-test.astro. Above there is a notice, and below a page that is longer than the screen.
import { Button, HeaderNav, NavMenu, SidebarNav } from "@jotis-me/react";
import { BarChart01, File04, HomeLine } from "@untitledui/icons";

const pages = Array.from({ length: 24 }, (_, i) => ({
	label: `Informe ${i + 1}`,
	href: `#informe-${i + 1}`,
}));
const footer = [{ label: "Soporte", href: "#soporte" }];
const start = { label: "Inicio", href: "#inicio", icon: HomeLine };
const documents = { label: "Documentos", href: "#documentos", icon: File04, badge: 3 };
const reports = { label: "Informes", icon: BarChart01 };

const panel = {
	columns: [
		<NavMenu.Section key="a" title="Recursos">
			<NavMenu.Item
				href="#blog"
				icon={File04}
				title="Blog"
				description="Ideas y guías para ordenar tu dinero."
			/>
			<NavMenu.Item
				href="#videos"
				icon={BarChart01}
				iconVariant="boxed"
				title="Vídeos"
				description="Uno."
			/>
			<NavMenu.Item href="#prensa" title="Prensa" />
		</NavMenu.Section>,
	],
	aside: <NavMenu.Card title="Novedad" description="El nuevo panel ya está aquí." />,
	footer: <a href="#todo">Ver todo</a>,
};

const HEADERS: Record<string, React.ReactNode> = {
	header: (
		<HeaderNav
			brand="Regula"
			items={[
				start,
				{ ...reports, children: pages.map((p, i) => ({ ...p, current: i === 23 })) },
				documents,
			]}
			mobile={{ footerItems: footer }}
		/>
	),
	sidebar: (
		<SidebarNav
			responsive
			brand="Regula"
			items={[
				start,
				{ ...reports, children: pages.map((p, i) => ({ ...p, current: i === 23 })) },
				documents,
			]}
			footerItems={footer}
		/>
	),
	public: (
		<HeaderNav
			floating
			brand="Regula"
			items={[
				{ label: "Recursos", panel },
				{
					label: "Precios",
					children: [
						{ label: "Planes", href: "#planes", icon: HomeLine },
						{ label: "Dudas", href: "#dudas" },
					],
				},
			]}
			mobileActions="menu"
			actions={
				<>
					<Button hierarchy="secondary">Entrar</Button>
					<Button>Empezar</Button>
				</>
			}
			mobile={{
				section: {
					label: "Ajustes",
					children: [{ label: "Perfil", href: "#perfil", current: true }],
				},
			}}
		/>
	),
};

export function MobileMenuTest() {
	return (
		<>
			<p className="m-0 h-10 bg-secondary px-4 text-sm">Aviso</p>
			{HEADERS[new URLSearchParams(location.search).get("which") ?? "header"]}
			<main className="flex flex-col gap-6 p-4">
				{pages.map((p) => (
					<p key={p.label} className="m-0 h-16">
						{p.label}
					</p>
				))}
			</main>
		</>
	);
}
