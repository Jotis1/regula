import { Badge, StreamCountdown, StreamGoal, StreamStatus } from "@jotis-me/react";

export const stream = {
	"always-dark": () => <StreamGoal label="Meta de subs" current={64} goal={100} width={280} />,
	"light-overlay": () => (
		<div className="light-mode w-[280px] rounded-xl bg-primary p-4 ring-1 ring-secondary ring-inset">
			<p className="flex justify-between text-sm font-semibold text-primary">
				Meta de subs <span>64 / 100</span>
			</p>
			<div className="mt-3 h-2 rounded-full bg-quaternary">
				<div className="h-2 w-[64%] rounded-full bg-brand-solid" />
			</div>
		</div>
	),
	"live-in-green": () => <StreamStatus status="live" viewers={1284} uptime="1:42:07" />,
	"live-in-red": () => (
		<div className="dark-mode rounded-xl bg-primary p-4">
			<Badge color="error" dot>
				En directo
			</Badge>
		</div>
	),
	"tabular-clock": () => (
		<div className="dark-mode rounded-xl bg-primary px-8 py-4">
			<StreamCountdown seconds={671} paused size="md" label="Empezamos en" />
		</div>
	),
	"display-clock": () => (
		<div className="dark-mode rounded-xl bg-primary px-8 py-4 text-center">
			<p className="text-sm text-tertiary">Empezamos en</p>
			<p className="font-display text-display-lg font-semibold text-primary">11:11</p>
		</div>
	),
};
