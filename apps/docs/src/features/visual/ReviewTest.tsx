// Test page of what the review of the interactive examples found. See e2e/cross-browser/review.spec.ts.
import {
	AvatarGroup,
	BackgroundPattern,
	BarChart,
	CardHeader,
	LineChart,
	MetricCard,
	PageHeader,
	SidebarNav,
	Tabs,
	Textarea,
} from "@jotis-me/react";
import { useState } from "react";

const SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
const MONTHS = ["Ene", "Feb", "Mar", "Abr"];
const MONEY = [
	{ name: "Ingresos", data: [900, 2100, 1200, 1300] },
	{ name: "Gastos", data: [700, 800, 900, 600] },
];
const TABS = [
	{ id: "todos", label: "Todos" },
	{ id: "pendientes", label: "Pendientes" },
];

export function ReviewTest() {
	const [pressed, setPressed] = useState(0);
	return (
		<main className="mx-auto flex max-w-[1040px] flex-col gap-8 bg-primary px-4 py-6 font-body">
			<h1 className="m-0 text-xl font-semibold text-primary">Lo que enseñaron los ejemplos</h1>
			{SIZES.map((size) => (
				<div key={size} data-avatars={size}>
					<AvatarGroup size={size} items={Array.from({ length: 4 }, () => ({ initials: "MM" }))} />
				</div>
			))}
			<div data-chart="line">
				<LineChart
					aria-label="Ingresos y gastos"
					legend="top"
					categories={MONTHS}
					series={MONEY}
					marker={{ index: 1 }}
				/>
			</div>
			<div data-chart="bar">
				<BarChart
					aria-label="Ingresos y gastos en barras"
					legend="top"
					categories={MONTHS}
					series={MONEY}
					marker={{ index: 1 }}
				/>
			</div>
			<div data-chart="rows">
				<BarChart
					orientation="horizontal"
					aria-label="Ingresos y gastos en horizontal"
					legend="top"
					categories={MONTHS}
					series={MONEY}
					marker={{ index: 0 }}
				/>
			</div>
			{[1, 2, 3].map((rows) => (
				<Textarea key={rows} rows={rows} aria-label={`Con ${rows}`} />
			))}
			<Textarea aria-label="Sin decir filas" />
			<div data-header="tabs">
				<PageHeader headingLevel={2} title="Gastos">
					<Tabs aria-label="Vista" items={TABS} />
				</PageHeader>
			</div>
			<div data-header="buttons">
				<PageHeader headingLevel={2} title="Ingresos">
					<Tabs aria-label="Otra vista" variant="button-gray" items={TABS} />
				</PageHeader>
			</div>
			<div className="h-160">
				<SidebarNav
					brand="Iter"
					search
					items={[{ label: "Inicio", href: "#inicio" }]}
					account={{
						items: [{ label: "Ver perfil" }],
						accounts: [
							{
								value: "arthur",
								name: "Arthur Dent",
								email: "arthur@example.com",
								initials: "AD",
							},
						],
					}}
				/>
			</div>
			<div data-menu={pressed}>
				<CardHeader title="Suscripciones" onMenu={() => setPressed(pressed + 1)} />
			</div>
			<MetricCard label="Gasto" value="940 €" change="8%" trend="down" goodWhen="down" />
			{(["sm", "md", "lg"] as const).map((size) => (
				<div key={size} data-pattern={size} className="relative h-40">
					<BackgroundPattern pattern="grid-dot" size={size} />
				</div>
			))}
		</main>
	);
}
