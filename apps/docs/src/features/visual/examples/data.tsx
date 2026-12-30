// Ports of the guide's data previews (reference/components/*/preview.html).

import {
	ActivityFeed,
	AnimatedNumber,
	Badge,
	Button,
	ButtonGroup,
	CodeSnippet,
	DataList,
	FileAttachment,
	MetricCard,
} from "@jotis-me/react";
import { FileIcon } from "@untitledui/file-icons";
import { Eye, Settings02, TrendUp01, Zap } from "@untitledui/icons";
import { useState } from "react";

/** Without an icon, with that of the type, as a link and with a name that does not fit. */
export function FileAttachmentExample() {
	return (
		<div className="flex max-w-80 flex-col gap-4">
			<FileAttachment name="Recibo de enero.pdf" detail="200 KB" />
			<FileAttachment
				name="Requisitos técnicos.pdf"
				detail="PDF, 3 páginas"
				icon={<FileIcon type="pdf" />}
				href="#requisitos"
			/>
			<FileAttachment
				name="Captura del panel nuevo con los cambios de octubre.jpg"
				detail="720 KB"
				icon={<FileIcon type="jpg" />}
			/>
		</div>
	);
}

const GASTO = { mes: 1284.5, trimestre: 3920.15, año: 14306.8 };

export function AnimatedNumberExample() {
	const [periodo, setPeriodo] = useState<string>("mes");
	return (
		<div style={{ display: "grid", gap: 16, maxWidth: 320, justifyItems: "start" }}>
			<ButtonGroup
				aria-label="Periodo"
				value={periodo}
				onChange={setPeriodo}
				items={[
					{ value: "mes", label: "Mes" },
					{ value: "trimestre", label: "Trimestre" },
					{ value: "año", label: "Año" },
				]}
			/>
			<MetricCard
				label="Gasto"
				value={
					<AnimatedNumber
						value={GASTO[periodo as keyof typeof GASTO]}
						format={{ style: "currency", currency: "EUR" }}
					/>
				}
				className="w-full"
			/>
		</div>
	);
}

export function MetricCardExample() {
	return (
		<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 24 }}>
			<MetricCard
				label="Gasto del mes"
				value="1.284 €"
				change="12%"
				trend="down"
				period="vs. septiembre"
				menu
			/>
			<MetricCard label="Ahorro" value="420 €" change="8%" period="vs. septiembre" />
			<MetricCard label="Visitas en 24 h" value="2.000" change="100%" changeBadge menu />
			<MetricCard
				label="Visitas en 24 h"
				value="2.000"
				change="100%"
				changeBadge
				icon={TrendUp01}
				iconVariant="featured"
				menu
			/>
			<MetricCard
				label="Visitas en 24 h"
				value="2.000"
				change="100%"
				period="vs. el mes pasado"
				icon={Zap}
				iconVariant="featured-inline"
				menu
				footer={
					<a
						className="ml-auto text-sm font-semibold text-brand-secondary no-underline"
						href="/informes/visitas/"
					>
						Ver informe
					</a>
				}
			/>
			<MetricCard
				label="Visitas en 24 h"
				value="2.000"
				change="100%"
				period="vs. el mes pasado"
				icon={TrendUp01}
				iconVariant="modern"
				menu
			/>
			<MetricCard
				label="Visitas en 24 h"
				value="2.000"
				change="100%"
				changeBadge
				icon={TrendUp01}
				iconVariant="modern-inline"
				menu
			/>
			<MetricCard
				label="Visitas en 24 h"
				value="2.000"
				change="100%"
				period="vs. el mes pasado"
				chart={SERIE}
				menu
			/>
			<MetricCard
				label="Visitas en 24 h"
				value="2.000"
				change="100%"
				icon={Eye}
				chart={SERIE}
				chartVariant="area"
				menu
			/>
			<MetricCard
				label="Visitas en 24 h"
				value="2.000"
				change="100%"
				period="vs. el mes pasado"
				chart={SERIE}
				chartVariant="line"
				menu
				footer={
					<>
						<Button hierarchy="tertiary" size="sm" iconOnly={Settings02} label="Ajustes" />
						<Button hierarchy="secondary" size="sm">
							Ver informe
						</Button>
					</>
				}
			/>
			<MetricCard
				label="Bajas"
				value="38"
				change="12%"
				trend="down"
				period="vs. el mes pasado"
				chart={[9, 8, 8, 6, 7, 5, 4, 3]}
				chartVariant="header"
				menu
			/>
		</div>
	);
}

const SERIE = [3, 4, 3.5, 5, 4.5, 6, 5.5, 7, 6.5, 8];

export function ActivityFeedExample() {
	return (
		<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 40 }}>
			<ActivityFeed
				items={[
					{
						author: "Regula",
						avatar: { initials: "Re" },
						time: "Hace 2 min",
						text: (
							<>
								Importado <strong>extracto-octubre.csv</strong> con 84 movimientos.
							</>
						),
						unread: true,
					},
					{
						author: "Iter",
						avatar: { initials: "It" },
						time: "Hace 1 h",
						text: "Tienes una lección nueva: fracciones.",
						unread: true,
					},
					{
						author: "Ornatus",
						avatar: { initials: "Or" },
						time: "Ayer",
						text: "3 documentos enlazados.",
					},
				]}
			/>
			<ActivityFeed
				divider="connector"
				items={[
					{
						author: "Arthur Dent",
						avatar: { initials: "AD" },
						time: "09:12",
						text: "Creó la categoría Mascotas.",
					},
					{
						author: "Arthur Dent",
						avatar: { initials: "AD" },
						time: "09:15",
						text: "Movió 6 gastos a Mascotas.",
					},
					{
						author: "Regula",
						avatar: { initials: "Re" },
						time: "09:16",
						text: "Recalculó el presupuesto de octubre.",
					},
				]}
			/>
			<ActivityFeed
				divider="none"
				items={[
					{
						author: "Arthur Dent",
						avatar: { initials: "AD" },
						time: "Hace 5 min",
						text: (
							<>
								Etiquetó <strong>Viaje a Lisboa</strong>.
							</>
						),
						supporting: { type: "tags", tags: ["Vacaciones", "Compartido"] },
					},
					{
						author: "Ford Prefect",
						avatar: { initials: "FP" },
						time: "Hace 1 h",
						text: "Comentó en Presupuesto de octubre.",
						supporting: { type: "text", text: "¿Subimos el límite de ocio a 150 €?" },
					},
				]}
			/>
			<ActivityFeed
				type="messages"
				divider="line"
				items={[
					{
						author: "Trillian",
						avatar: { initials: "TR" },
						handle: "@trillian",
						time: "Ahora",
						text: "Me parece bien, ¡gracias!",
						online: true,
						unread: true,
					},
					{
						author: "Marvin",
						avatar: { initials: "MA" },
						handle: "@marvin",
						time: "15:42",
						text: "Ficha técnica",
						supporting: {
							type: "file",
							name: "ficha-tecnica-02.pdf",
							size: "720 KB",
							icon: <FileIcon type="pdf" size={40} />,
						},
					},
				]}
			/>
		</div>
	);
}

const SNIPPET_LONG = Array.from({ length: 24 }, (_, i) => `  clave${i + 1}: "valor ${i + 1}",`).join("\n");

/**
 * The horizontal one with tabs, the vertical one with tabs and cut with «Ver más», and the simple vertical one with
 * enlarge.
 */
export function CodeSnippetExample() {
	return (
		<div className="flex flex-col gap-6">
			<CodeSnippet
				tabs={[
					{
						label: "js",
						code: "// Cargar el sistema\nimport { Button } from '@jotis-me/react'\n\nexport const guardar = new Button({\n  hierarchy: 'primary',\n  label: 'Guardar',\n})\n",
					},
					{ label: "bash", code: "npm install @jotis-me/react" },
				]}
			/>
			<CodeSnippet
				variant="vertical"
				maxHeight={220}
				tabs={[
					{ label: "npm", code: `export const colores = {\n${SNIPPET_LONG}\n}` },
					{ label: "yarn", code: "yarn add @jotis-me/react" },
					{ label: "bun", code: "bun add @jotis-me/react" },
				]}
			/>
			<CodeSnippet
				variant="vertical"
				onExpand={() => {}}
				code={"# Instalar\nnpm install @jotis-me/react"}
				language="bash"
			/>
			<CodeSnippet
				diff
				title="Formulario.tsx"
				language="tsx"
				code={
					'  <Form>\n-   <Button>Guardar</Button>\n+   <Button hierarchy="secondary">Descartar</Button>\n+   <Button>Publicar</Button>\n  </Form>'
				}
			/>
		</div>
	);
}

export function DataListExample() {
	const plan = [
		{ label: "Plan", value: <Badge color="brand">Pro</Badge> },
		{ label: "Próximo cobro", value: "3 ene 2027" },
		{ label: "Dirección", value: "Calle de la Independencia, 24, 3.º B, 46001 Valencia" },
		{ label: "NIF", value: null },
	];
	return (
		<div className="grid grid-cols-2 gap-8">
			<div className="col-span-2">
				<DataList items={plan} />
			</div>
			<DataList items={plan} layout="stacked" />
			<DataList
				align="end"
				items={[
					{ label: "Subtotal", value: "39,67\u00a0€" },
					{ label: "IVA (21\u00a0%)", value: "8,33\u00a0€" },
					{ label: "Total", value: "48,00\u00a0€" },
				]}
			/>
		</div>
	);
}
