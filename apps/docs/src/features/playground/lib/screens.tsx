// The screens that the mockups show: real components at their real width, shrunk by ScaledPreview (BKG-003).
import { LineChart, MetricCard, ScaledPreview } from "@jotis-me/react";
import { node } from "./options";

const MONTHS = ["May", "Jun", "Jul", "Ago", "Sep", "Oct"];
const SPENT = [1020, 990, 1150, 1240, 1060, 1284];

const CHART = (height: number) => `<LineChart
			aria-label="Gasto de mayo a octubre"
			categories={["May", "Jun", "Jul", "Ago", "Sep", "Oct"]}
			series={[{ name: "Gasto", data: [1020, 990, 1150, 1240, 1060, 1284] }]}
			interactive={false}
			height={${height}}
		/>`;
const chart = (height: number) => (
	<LineChart
		aria-label="Gasto de mayo a octubre"
		categories={MONTHS}
		series={[{ name: "Gasto", data: SPENT }]}
		interactive={false}
		height={height}
	/>
);
const IMPORTS = ["LineChart", "MetricCard", "ScaledPreview"];

export const DESKTOP_SCREEN = node(
	"Resumen, en escritorio",
	<ScaledPreview width={1200}>
		<div inert className="flex flex-col gap-6 p-8">
			<div className="grid grid-cols-3 gap-6">
				<MetricCard label="Gasto del mes" value="1.284 €" change="12%" trend="up" />
				<MetricCard label="Ingresos" value="2.950 €" change="3%" trend="up" />
				<MetricCard label="Ahorro" value="1.666 €" change="8%" trend="down" />
			</div>
			{chart(520)}
		</div>
	</ScaledPreview>,
	`<ScaledPreview width={1200}>
	<div inert className="flex flex-col gap-6 p-8">
		<div className="grid grid-cols-3 gap-6">
			<MetricCard label="Gasto del mes" value="1.284 €" change="12%" trend="up" />
			<MetricCard label="Ingresos" value="2.950 €" change="3%" trend="up" />
			<MetricCard label="Ahorro" value="1.666 €" change="8%" trend="down" />
		</div>
		${CHART(520)}
	</div>
</ScaledPreview>`,
	IMPORTS,
);

export const MOBILE_SCREEN = node(
	"Resumen, en móvil",
	<ScaledPreview width={375}>
		<div inert className="flex flex-col gap-4 p-6">
			<MetricCard label="Gasto del mes" value="1.284 €" change="12%" trend="up" />
			<MetricCard label="Ahorro" value="1.666 €" change="8%" trend="down" />
			{chart(360)}
		</div>
	</ScaledPreview>,
	`<ScaledPreview width={375}>
	<div inert className="flex flex-col gap-4 p-6">
		<MetricCard label="Gasto del mes" value="1.284 €" change="12%" trend="up" />
		<MetricCard label="Ahorro" value="1.666 €" change="8%" trend="down" />
		${CHART(360)}
	</div>
</ScaledPreview>`,
	IMPORTS,
);
