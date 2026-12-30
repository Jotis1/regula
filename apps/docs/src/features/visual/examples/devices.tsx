// Preview of ScreenMockup, LaptopMockup, PhoneMockup and BackgroundOverlay. The screen is made with components of the
// package (without photos), painted at its real size and shrunk with ScaledPreview. It goes in its own file: it has
// charts.

import {
	BackgroundOverlay,
	BackgroundPattern,
	Button,
	LaptopMockup,
	LineChart,
	MetricCard,
	PhoneMockup,
	ScaledPreview,
	ScreenMockup,
} from "@jotis-me/react";

const MESES = ["Nov", "Dic", "Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct"];
const GASTOS = [820, 910, 1100, 880, 940, 870, 1020, 990, 1150, 1240, 1060, 1284];

/**
 * The example dashboard, 1200 wide (desktop) or 375 (mobile). It is a sample: `inert` takes it out of the Tab order.
 */
function Panel({ mobile }: { mobile?: boolean }) {
	return (
		<div
			inert
			className="flex flex-col gap-6 bg-primary p-8 pb-20 font-body"
			style={{ width: mobile ? 375 : 1200 }}
		>
			<div className="flex items-center justify-between">
				<p className="m-0 font-display text-display-xs font-semibold text-primary">Tus cuentas</p>
				{mobile ? null : <Button hierarchy="secondary">Exportar</Button>}
			</div>
			<div className={mobile ? "flex flex-col gap-4" : "grid grid-cols-3 gap-6"}>
				<MetricCard
					label="Gasto del mes"
					value="1.284 €"
					change="12%"
					trend="down"
					period="vs. septiembre"
				/>
				{mobile ? null : (
					<>
						<MetricCard
							label="Ingresos"
							value="2.950 €"
							change="3%"
							trend="up"
							period="vs. septiembre"
						/>
						<MetricCard
							label="Ahorro"
							value="1.666 €"
							change="8%"
							trend="up"
							period="vs. septiembre"
						/>
					</>
				)}
			</div>
			<LineChart
				categories={MESES}
				series={[{ name: "Gastos", data: GASTOS }]}
				format={{ style: "currency", currency: "EUR" }}
				interactive={false}
				height={mobile ? 535 : 500}
				aria-label="Gastos de noviembre a octubre"
			/>
		</div>
	);
}

/** 3:2 and modern screen (desktop and mobile), with the dashboard shrunk inside. */
export function ScreenMockupExample() {
	return (
		<div className="flex flex-col gap-10">
			<ScreenMockup size="md">
				<ScaledPreview width={1200}>
					<Panel />
				</ScaledPreview>
			</ScreenMockup>
			<div className="flex flex-wrap items-start gap-8">
				<ScreenMockup variant="modern" className="max-w-[480px]">
					<ScaledPreview width={1200}>
						<Panel />
					</ScaledPreview>
				</ScreenMockup>
				<ScreenMockup variant="modern" breakpoint="mobile" className="max-w-[220px]">
					<ScaledPreview width={375}>
						<Panel mobile />
					</ScaledPreview>
				</ScreenMockup>
			</div>
		</div>
	);
}

/** The laptop with the dashboard on its screen. */
export function LaptopMockupExample() {
	return (
		<LaptopMockup className="max-w-[720px]">
			<ScaledPreview width={1200}>
				<Panel />
			</ScaledPreview>
		</LaptopMockup>
	);
}

/** The phone with the mobile dashboard, with and without shadow. */
export function PhoneMockupExample() {
	return (
		<div className="flex flex-wrap items-start gap-10">
			<PhoneMockup className="max-w-[300px]">
				<ScaledPreview width={375}>
					<Panel mobile />
				</ScaledPreview>
			</PhoneMockup>
			<PhoneMockup shadow={false} className="max-w-[300px]">
				<ScaledPreview width={375}>
					<Panel mobile />
				</ScaledPreview>
			</PhoneMockup>
		</div>
	);
}

/** The three types on the same background, with blur; the one on the right, without it. */
export function BackgroundOverlayExample() {
	return (
		<div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-6">
			{(
				[
					["default", true, "Velo"],
					["gradient", true, "Degradado"],
					["transparent", true, "Solo desenfoque"],
					["default", false, "Velo sin desenfoque"],
				] as const
			).map(([type, blur, label]) => (
				<div key={label} className="relative h-48 overflow-hidden rounded-xl bg-brand-solid">
					<BackgroundPattern pattern="grid" size="md" />
					<p className="absolute top-4 left-4 m-0 font-display text-display-sm font-semibold text-white">
						Regula
					</p>
					<BackgroundOverlay variant={type} blur={blur} />
					<p className="absolute bottom-3 left-4 m-0 text-sm font-medium text-white">{label}</p>
				</div>
			))}
		</div>
	);
}
