import { AppIcon, Button } from "@jotis-me/react";

const header =
	"flex w-full items-center gap-3 rounded-lg bg-primary px-4 py-3 ring-1 ring-secondary ring-inset";

export const brand = {
	"wordmark-in-header": () => (
		<div className={header}>
			<span className="font-display text-lg font-bold text-primary">jotis.me</span>
		</div>
	),
	"wordmark-restyled": () => (
		<div className={header}>
			<span className="text-lg font-bold text-brand-secondary uppercase">Jotis.me</span>
		</div>
	),
	"app-icon": () => (
		<>
			<AppIcon app="pecunia" size={64} />
			<AppIcon app="vinculum" size={64} />
		</>
	),
	"app-icon-altered": () => (
		<>
			<span className="flex size-16 items-center justify-center rounded-full bg-linear-to-br from-utility-pink-500 to-utility-brand-600 text-xl font-bold text-white shadow-lg">
				Pec
			</span>
			<span className="flex size-16 items-center justify-center rounded-2xl bg-utility-sky-700 text-xl font-bold text-white underline shadow-lg">
				VI
			</span>
		</>
	),
	"hue-in-icon": () => (
		<div className={header}>
			<AppIcon app="pecunia" size={32} />
			<span className="flex-1 text-sm font-semibold text-primary">Pecunia</span>
			<Button size="sm">Nuevo gasto</Button>
		</div>
	),
	"hue-in-interface": () => (
		<div className={header}>
			<AppIcon app="pecunia" size={32} />
			<span className="flex-1 text-sm font-semibold text-utility-emerald-700">Pecunia</span>
			<Button size="sm" className="bg-utility-emerald-700">
				Nuevo gasto
			</Button>
		</div>
	),
	"variant-by-size": () => (
		<div className="flex items-end gap-5">
			<AppIcon app="regula" size={16} variant="solid" />
			<AppIcon app="regula" size={64} />
		</div>
	),
	"variant-too-small": () => <AppIcon app="regula" size={16} variant="default" />,
};
