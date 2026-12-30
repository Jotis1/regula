// Test page of the navigation components: what only a browser can tell. See e2e/cross-browser/navigation.spec.ts.
import {
	Breadcrumbs,
	Button,
	CommandMenu,
	ContextMenu,
	Dropdown,
	HeaderNav,
	Pager,
	PaginationDots,
	ProgressSteps,
	SidebarNav,
	Tabs,
	TreeView,
} from "@jotis-me/react";
import { useState } from "react";

const SECTIONS = [
	"Inicio",
	"Proyectos",
	"Calendario",
	"Documentos",
	"Informes",
	"Facturación",
	"Integraciones",
	"Equipo",
	"Ajustes",
];
const TABS = ["Resumen", "Actividad", "Facturación", "Integraciones", "Notificaciones", "Seguridad"];
const LONG = "informe-de-ventas-del-tercer-trimestre-con-anexos-definitivo-v12.pdf-copia";
const options = Array.from({ length: 60 }, (_, i) => ({ label: `Opción ${i + 1}` }));
const steps = ["Datos personales", "Dirección de envío", "Forma de pago", "Revisión", "Confirmación"].map(
	(title) => ({ title, description: `Descripción de ${title.toLowerCase()}` }),
);

export function NavigationTest() {
	const [tab, setTab] = useState("0");
	const [step, setStep] = useState(1);
	const [page, setPage] = useState(1);
	const [commands, setCommands] = useState(false);
	return (
		<>
			<HeaderNav
				brand="Regula"
				actions={<Button size="sm">Crear</Button>}
				items={SECTIONS.map((label, i) => ({
					label,
					href: `#${label.toLowerCase()}`,
					current: i === 0,
					children: i === 1 ? [{ label: "Activos", href: "#activos", badge: 4 }] : undefined,
				}))}
			/>
			<main className="flex flex-col gap-6 p-4">
				<div className="flex flex-wrap gap-3">
					<Dropdown
						label="Largo"
						header={<span>Cabecera</span>}
						footer={<span>Pie</span>}
						items={options}
					/>
					<Dropdown label="Enlaces" items={[{ label: "Ir a ajustes", href: "#ajustes" }]} />
					<Button aria-haspopup="dialog" hierarchy="secondary" onClick={() => setCommands(true)}>
						Comandos
					</Button>
				</div>
				<ContextMenu aria-label="Zona" items={[{ label: "Todas", items: options }, ...options]}>
					<div data-testid="zone" className="rounded-lg bg-secondary p-6">
						Zona
					</div>
				</ContextMenu>
				<Tabs
					aria-label="Secciones"
					value={tab}
					onChange={setTab}
					items={TABS.map((label, i) => ({ id: String(i), label }))}
				/>
				<Tabs
					aria-label="Modo"
					variant="button-border"
					items={TABS.map((label, i) => ({ id: String(i), label }))}
				/>
				<Tabs
					aria-label="Índice"
					value="5"
					items={TABS.map((label, i) => ({ id: String(i), label, href: `#t${i}` }))}
				/>
				<ProgressSteps aria-label="Alta" steps={steps} current={1} />
				<ProgressSteps aria-label="Alta con rayas" variant="text-line" steps={steps} current={3} />
				<ProgressSteps aria-label="Compra" steps={steps} current={step} onChange={setStep} />
				{/* A parent that takes the width of what is inside */}
				<div className="flex justify-center">
					<ProgressSteps
						aria-label="Corto"
						steps={[{ title: "Uno" }, { title: "Dos" }]}
						current={0}
					/>
				</div>
				<Breadcrumbs items={[{ label: "Archivos", href: "#archivos" }, { label: LONG }]} />
				<Pager previous={{ href: "#a", label: LONG }} next={{ href: "#b", label: LONG }} />
				<PaginationDots aria-label="Puntos" total={5} current={page} onChange={setPage} />
				<PaginationDots
					aria-label="Rayas"
					variant="line"
					size="lg"
					total={3}
					current={1}
					onChange={() => {}}
				/>
				<TreeView
					aria-label="Archivos"
					items={[{ id: "src", label: "src", children: [{ id: "index", label: "index.ts" }] }]}
				/>
				<div data-testid="sidebar" className="h-[700px]">
					<SidebarNav
						responsive
						brand="Iter"
						search
						user={{ name: "Ana García", initials: "AG", supporting: "ana@example.com" }}
						items={Array.from({ length: 18 }, (_, i) => ({
							label: `Elemento ${i + 1}`,
							href: `#e${i + 1}`,
						}))}
					/>
				</div>
			</main>
			<CommandMenu
				open={commands}
				onClose={() => setCommands(false)}
				groups={[{ label: "Todos", items: options.slice(0, 30) }]}
			/>
		</>
	);
}
