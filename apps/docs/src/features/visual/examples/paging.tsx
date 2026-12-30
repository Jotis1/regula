// Vista previa de Breadcrumbs y Pagination: todos los tipos del Figma. Van en su propio fichero para que Tabs y FilterBar
// (que comparten `navigation.tsx`) no carguen el desplegable de cuentas ni el Select de las filas por página.

import { AppIcon, Breadcrumbs, Dropdown, Pagination } from "@jotis-me/react";
import { HomeLine } from "@untitledui/icons";
import { stack } from "./actions";

const crumbs = [
	{ label: "Inicio", icon: HomeLine, href: "/" },
	{ label: "Ajustes", href: "/" },
	{ label: "Equipo" },
];

const cuentas = [
	{ value: "arthur", name: "Arthur Dent", email: "arthur@example.com", initials: "AD" },
	{ value: "ford", name: "Ford Prefect", email: "ford@example.com", initials: "FP" },
];

export function BreadcrumbsExample() {
	return (
		<div className={stack}>
			<Breadcrumbs
				items={[
					{ label: "Inicio", icon: HomeLine, href: "/" },
					{ label: "Regula", href: "/" },
					{ label: "Gastos de octubre" },
				]}
			/>
			<Breadcrumbs divider="slash" items={crumbs} aria-label="Migas con barra" />
			<Breadcrumbs variant="text-line" items={crumbs} aria-label="Migas entre rayas" />
			<Breadcrumbs variant="button" divider="slash" items={crumbs} aria-label="Migas como botones" />
			<div className="min-h-44">
				<Breadcrumbs
					variant="account"
					aria-label="Migas con cuenta"
					items={[
						{ label: "Regula", avatar: <AppIcon app="regula" size={24} /> },
						{
							label: "Cuenta",
							menu: (
								<Dropdown
									variant="account-breadcrumb"
									items={[{ accounts: true }]}
									accounts={cuentas}
									aria-label="Cuenta"
								/>
							),
						},
						{ label: "Ajustes", href: "/" },
					]}
				/>
			</div>
		</div>
	);
}

export function PaginationExample() {
	return (
		<div className={stack}>
			<Pagination total={10} defaultPage={1} />
			<Pagination variant="page-default" total={10} defaultPage={1} labels={{ nav: "Página, texto" }} />
			<Pagination
				variant="page-default"
				shape="circle"
				total={10}
				defaultPage={1}
				labels={{ nav: "Página, círculo" }}
			/>
			<Pagination
				variant="card-default"
				shape="circle"
				total={10}
				defaultPage={1}
				labels={{ nav: "Tarjeta" }}
			/>
			<Pagination
				variant="card-minimal"
				total={10}
				defaultPage={1}
				pageSizes={[10, 20, 50]}
				labels={{ nav: "Tarjeta mínima derecha" }}
			/>
			<Pagination
				variant="card-minimal"
				align="left"
				total={10}
				defaultPage={1}
				pageSizes={[10, 20, 50]}
				labels={{ nav: "Tarjeta mínima izquierda" }}
			/>
			<Pagination
				variant="card-minimal"
				align="center"
				total={10}
				defaultPage={1}
				pageSizes={[10, 20, 50]}
				labels={{ nav: "Tarjeta mínima centrada" }}
			/>
			<Pagination
				variant="card-button-group"
				total={10}
				defaultPage={1}
				labels={{ nav: "Grupo a la derecha" }}
			/>
			<Pagination
				variant="card-button-group"
				align="left"
				total={10}
				defaultPage={1}
				labels={{ nav: "Grupo a la izquierda" }}
			/>
			<Pagination variant="card-advanced" total={10} defaultPage={1} labels={{ nav: "Avanzada" }} />
			<Pagination
				variant="card-advanced"
				align="center"
				total={10}
				defaultPage={1}
				labels={{ nav: "Avanzada centrada" }}
			/>
		</div>
	);
}
