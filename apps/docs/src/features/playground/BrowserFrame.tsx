// BrowserFrame en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
// Inside go real components (BKG-003).
import { Button, EmptyState, MetricCard } from "@jotis-me/react";
import { Plus } from "@untitledui/icons";
import type { Tweak } from "../../lib/playground";
import { node } from "./lib/options";

export { BrowserFrame as Component } from "@jotis-me/react";

export const tweaks: Record<string, Tweak> = {
	children: {
		kind: "content",
		options: [
			node(
				"Resumen del mes",
				<div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 p-6">
					<MetricCard label="Gasto de octubre" value="1.284,50 €" change="8 %" trend="up" />
					<MetricCard label="Ingresos" value="2.950,00 €" change="3 %" trend="up" />
					<MetricCard label="Ahorro" value="412,00 €" change="3 %" trend="down" />
				</div>,
				`<div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 p-6">
	<MetricCard label="Gasto de octubre" value="1.284,50 €" change="8 %" trend="up" />
	<MetricCard label="Ingresos" value="2.950,00 €" change="3 %" trend="up" />
	<MetricCard label="Ahorro" value="412,00 €" change="3 %" trend="down" />
</div>`,
				["MetricCard"],
			),
			node(
				"Lista vacía",
				<div className="grid h-full place-items-center p-6">
					<EmptyState
						title="Sin gastos todavía"
						description="Añade el primero o importa un extracto."
						actions={<Button iconLeading={Plus}>Nuevo gasto</Button>}
					/>
				</div>,
				`<div className="grid h-full place-items-center p-6">
	<EmptyState
		title="Sin gastos todavía"
		description="Añade el primero o importa un extracto."
		actions={<Button iconLeading={Plus}>Nuevo gasto</Button>}
	/>
</div>`,
				{ "@jotis-me/react": ["Button", "EmptyState"], "@untitledui/icons": ["Plus"] },
			),
		],
	},
};
