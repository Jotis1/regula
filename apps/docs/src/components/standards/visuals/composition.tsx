// One story for all of them: the October of a flat that Arthur, Ford and Trillian share. Arthur paid the rent (900 €), Ford
// the shopping (90 €) and Trillian the internet (45 €), so each one's share is 345 €. Paying back every expense takes
// six payments. Settled, two: Ford owes Arthur 255 € and Trillian owes him 300 €.
import {
	Avatar,
	type AvatarProps,
	Badge,
	BrowserFrame,
	Button,
	DataList,
	FeaturedIcon,
	Input,
	RadioGroup,
} from "@jotis-me/react";
import { ArrowRight, ChevronRight, Lock01, Stars02, Zap } from "@untitledui/icons";
import type { ReactNode } from "react";

const INITIALS = { Arthur: "AD", Ford: "FP", Trillian: "TA" };
type Person = keyof typeof INITIALS;
const PEOPLE = Object.keys(INITIALS) as Person[];

const Face = ({ who, size = "sm" }: { who: Person; size?: AvatarProps["size"] }) => (
	<Avatar initials={INITIALS[who]} size={size} />
);

/** The surface of a drawing. Both of a pair get the same height. */
const Screen = ({
	width = "w-full",
	className = "",
	children,
}: {
	width?: string;
	className?: string;
	children: ReactNode;
}) => (
	<div
		className={`flex max-w-75 flex-col rounded-xl bg-primary p-5 shadow-xs ring-1 ring-secondary ring-inset ${width} ${className}`}
	>
		{children}
	</div>
);

// ── Who pays whom ──────────────────────────────────────────────────────────────────────────────────────────────────

const PLACE: Record<Person, { x: number; y: number }> = {
	Arthur: { x: 50, y: 14 },
	Ford: { x: 14, y: 76 },
	Trillian: { x: 86, y: 76 },
};
/** How far from the center of a person an arrow starts and ends, in units of the drawing. */
const GAP = 20;

/** An arrow between two people. Two that cross the same way in opposite directions go side by side. */
function arrow(from: Person, to: Person, apart: number) {
	const [a, b] = [PLACE[from], PLACE[to]];
	const long = Math.hypot(b.x - a.x, b.y - a.y);
	const [x, y] = [(b.x - a.x) / long, (b.y - a.y) / long];
	const at = (along: number, across: number) =>
		`${(a.x + x * along - y * across).toFixed(1)} ${(a.y + y * along + x * across).toFixed(1)}`;
	const end = long - GAP;
	return `M${at(GAP, apart)}L${at(end, apart)}M${at(end - 5, apart - 4)}L${at(end, apart)}L${at(end - 5, apart + 4)}`;
}

const SETTLED = (["Ford", "Trillian"] as const).map((who) => arrow(who, "Arthur", 0)).join("");
const EVERY_ONE = PEOPLE.flatMap((from) =>
	PEOPLE.filter((to) => to !== from).map((to) => arrow(from, to, 4)),
).join("");

/** The three of the flat and the payments between them. `className` gives its width and the color of the arrows. */
const Payments = ({
	paths,
	stroke,
	face,
	className,
}: {
	paths: string;
	stroke: number;
	face: AvatarProps["size"];
	className: string;
}) => (
	<div className={`relative aspect-10/9 flex-none ${className}`}>
		<svg viewBox="0 0 100 90" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
			<path
				d={paths}
				stroke="currentColor"
				strokeWidth={stroke}
				strokeLinecap="round"
				strokeLinejoin="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
		{PEOPLE.map((who) => (
			<span
				key={who}
				className="absolute flex -translate-1/2"
				style={{ left: `${PLACE[who].x}%`, top: `${PLACE[who].y / 0.9}%` }}
			>
				<Face who={who} size={face} />
			</span>
		))}
	</div>
);

// ── The pieces of each pair ────────────────────────────────────────────────────────────────────────────────────────

const debt = [
	{ label: "Tu parte", value: "345 €" },
	{ label: "Ya has pagado", value: "90 €" },
];

const steps = [
	{ title: "Apuntas un gasto", detail: "Alquiler, 900\u00a0€" },
	{ title: "Se reparte", detail: "300 € cada uno" },
	{ title: "Lo devolvéis", detail: "En 2 pagos" },
];
const Step = ({ index, className, children }: { index: number; className: string; children?: ReactNode }) => (
	<div className={`relative flex ${className}`}>
		{children}
		<span className="relative flex size-7 flex-none items-center justify-center rounded-full bg-brand-primary_alt text-sm font-semibold text-brand-secondary ring-1 ring-brand_alt ring-inset">
			{index + 1}
		</span>
		<div className="flex min-w-0 flex-col pt-1">
			<span className="text-sm font-semibold text-primary">{steps[index]?.title}</span>
			<span className="text-sm text-tertiary">{steps[index]?.detail}</span>
		</div>
	</div>
);

const expenses = [
	{ name: "Alquiler", who: "Arthur", amount: "900 €" },
	{ name: "Compra", who: "Ford", amount: "90 €" },
	{ name: "Internet", who: "Trillian", amount: "45 €" },
] as const;

/** A question and its answers: only the way of saying them changes. */
const Split = ({ options, className }: { options: ReactNode[]; className?: string }) => (
	<Screen className="h-64 gap-4">
		<p className="text-md font-semibold text-balance text-primary">¿Cómo repartís el alquiler?</p>
		<RadioGroup
			aria-label="Reparto del alquiler"
			defaultValue="0"
			className={className}
			options={options.map((label, i) => ({ value: String(i), label }))}
		/>
	</Screen>
);

const front = "flex h-72 flex-col items-center justify-between p-5";

/** The same form before and after a mistake, side by side. The dashed line shows where the button was. */
const Moment = ({
	when,
	amount,
	notice,
	line,
}: {
	when: string;
	amount: string;
	notice?: ReactNode;
	line?: boolean;
}) => (
	<div className="flex min-w-0 flex-1 flex-col gap-3">
		<span className="text-xs font-semibold text-quaternary">{when}</span>
		<Input aria-label="Importe" defaultValue={amount} readOnly />
		{notice}
		<div className="relative">
			{line && <span className="absolute top-1/2 -left-5 w-75 border-t border-dashed border-brand" />}
			<Button className="relative w-full">Pagar</Button>
		</div>
	</div>
);
const notice = "relative rounded-md px-2 py-2 text-center text-xs font-medium";
const missing = <p className={`${notice} bg-error-primary text-error-primary`}>Faltan 55 €</p>;

export const composition = {
	"one-lead": () => (
		<Screen className="h-72 justify-between">
			<div className="flex flex-col gap-1">
				<span className="text-sm font-medium text-secondary">Debes a Arthur</span>
				<span className="font-display text-display-md font-semibold text-primary">255 €</span>
			</div>
			<DataList align="end" items={debt} />
			<Button className="w-full">Pagar</Button>
		</Screen>
	),
	"no-lead": () => (
		<Screen className="h-72 justify-between">
			{[...debt, { label: "Debes a Arthur", value: "255 €" }].map(({ label, value }) => (
				<div key={label} className="flex flex-col">
					<span className="text-sm font-medium text-secondary">{label}</span>
					<span className="font-display text-xl font-semibold text-primary">{value}</span>
				</div>
			))}
			<Button className="w-full">Pagar</Button>
		</Screen>
	),
	"one-path": () => (
		<Screen className="h-72 justify-center gap-11">
			{steps.map((step, i) => (
				<Step key={step.title} index={i} className="gap-3">
					{i > 0 && <span className="absolute bottom-full left-3.5 h-15 border-l border-primary" />}
				</Step>
			))}
		</Screen>
	),
	"broken-path": () => (
		<Screen className="h-72 flex-row justify-between gap-4">
			<Step index={0} className="flex-1 flex-col self-center" />
			<div className="flex flex-1 flex-col justify-between">
				<Step index={1} className="flex-col" />
				<Step index={2} className="flex-col" />
			</div>
		</Screen>
	),
	"shared-roles": () => (
		<Screen className="h-64 justify-between">
			<div className="flex flex-col">
				<span className="font-display text-display-md font-semibold text-primary">2 pagos</span>
				<span className="text-sm text-tertiary">Antes eran 6</span>
			</div>
			<div className="flex items-end justify-between">
				<Payments paths={EVERY_ONE} stroke={1} face="xs" className="w-20 text-fg-quaternary" />
				<Payments paths={SETTLED} stroke={2.5} face="sm" className="w-26 text-fg-brand-primary" />
			</div>
		</Screen>
	),
	"flat-roles": () => (
		<Screen className="h-64 justify-between">
			<div className="flex flex-col gap-1 text-md font-semibold text-fg-brand-primary">
				<span>2 pagos</span>
				<span>Antes eran 6</span>
			</div>
			<div className="flex items-end justify-between">
				<Payments paths={EVERY_ONE} stroke={1.5} face="xs" className="w-24 text-fg-brand-primary" />
				<Payments paths={SETTLED} stroke={1.5} face="xs" className="w-24 text-fg-brand-primary" />
			</div>
		</Screen>
	),
	"strong-one-level": () => (
		<div className="flex h-64 w-full max-w-75 flex-col items-start justify-between rounded-xl bg-brand-solid p-6">
			<p className="font-display text-display-xs font-semibold text-balance text-primary_on-brand">
				Octubre se cierra con dos pagos
			</p>
			<Button hierarchy="secondary">Ver quién paga</Button>
		</div>
	),
	"strong-many-levels": () => (
		<div className="flex h-64 w-full max-w-75 flex-col justify-between rounded-xl bg-brand-solid p-6 text-sm font-medium text-primary_on-brand">
			<p className="text-md font-semibold">Gastos de octubre</p>
			{expenses.map(({ name, who, amount }) => (
				<div key={name} className="flex items-center justify-between">
					<span className="flex flex-col">
						<span>{name}</span>
						<span>Pagó {who}</span>
					</span>
					<span className="tabular-nums">{amount}</span>
				</div>
			))}
		</div>
	),
	"same-case": () => (
		<Screen className="h-68 justify-between">
			<div className="flex items-center gap-3">
				<Face who="Arthur" size="md" />
				<div className="flex min-w-0 flex-1 flex-col">
					<span className="text-sm font-semibold text-primary">Alquiler</span>
					<span className="text-sm text-tertiary">Pagó Arthur</span>
				</div>
				<span className="text-lg font-semibold text-primary tabular-nums">900 €</span>
			</div>
			<div className="flex flex-col gap-3 rounded-lg bg-secondary p-4">
				<span className="text-sm font-medium text-secondary">Entre los tres</span>
				{PEOPLE.map((who) => (
					<div key={who} className="flex items-center gap-2 text-sm">
						<Face who={who} size="xs" />
						<span className="flex-1 text-tertiary">{who}</span>
						<span className="font-medium text-primary tabular-nums">300 €</span>
					</div>
				))}
			</div>
		</Screen>
	),
	"told-not-shown": () => (
		<Screen className="h-68 items-center justify-center gap-6 text-center">
			<div className="flex gap-3">
				<FeaturedIcon size="xl" icon={Stars02} />
				<FeaturedIcon size="xl" icon={Zap} />
			</div>
			<div className="flex flex-col gap-2">
				<p className="font-display text-display-xs font-semibold text-balance text-primary">
					Las cuentas de casa, por fin fáciles
				</p>
				<p className="text-sm text-balance text-tertiary">Todo lo que necesitas, en un solo sitio.</p>
			</div>
		</Screen>
	),
	"form-for-choosing": () => (
		<Split
			className="gap-0 divide-y divide-secondary [&_label]:flex [&_label]:py-3.5 [&_label>span:last-child]:flex-1"
			options={(
				[
					["Partes iguales", "300 €"],
					["Por habitación", "340 €"],
					["Por ingresos", "260 €"],
				] as const
			).map(([name, amount]) => (
				<span key={name} className="flex justify-between gap-2">
					{name}
					<span className="font-semibold text-primary tabular-nums">{amount}</span>
				</span>
			))}
		/>
	),
	"form-by-habit": () => (
		<Split
			options={[
				"A partes iguales pagas 300 € al mes.",
				"Con 340 € pagas lo que toca por tu habitación.",
				"Si es por ingresos, tu parte se queda en 260 €.",
			]}
		/>
	),
	"said-once": () => (
		<Screen className="h-52 justify-center">
			<div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2 text-center text-sm font-medium text-secondary">
				<Face who="Ford" size="lg" />
				<div className="flex flex-col items-center">
					<span className="font-display text-xl font-semibold text-primary">255 €</span>
					<span className="flex w-full items-center text-fg-brand-primary">
						<span className="-mr-3.5 flex-1 border-t-2 border-current" />
						<ChevronRight className="size-5" />
					</span>
				</div>
				<Face who="Arthur" size="lg" />
				<span>Ford</span>
				<span className="col-start-3">Arthur</span>
			</div>
		</Screen>
	),
	"said-thrice": () => (
		<Screen className="h-52 items-start justify-between">
			<div className="flex flex-col items-start gap-2">
				<p className="text-md font-semibold text-primary">Pago de Ford a Arthur</p>
				<Badge color="brand">Ford paga a Arthur</Badge>
			</div>
			<div className="flex items-center gap-3">
				<Face who="Ford" />
				<span className="font-display text-lg font-semibold text-primary">255 €</span>
				<ArrowRight className="size-5 text-fg-quaternary" />
				<Face who="Arthur" />
			</div>
			<p className="text-sm text-tertiary">Ford tiene que pagar 255 € a Arthur.</p>
		</Screen>
	),
	"place-that-fits": () => (
		<div className="flex h-68 w-full max-w-75 items-center justify-center">
			<Screen width="w-fit" className="gap-4">
				{[
					["Día de cierre", "31"],
					["Personas", "3"],
				].map(([label, value]) => (
					<div key={label} className="flex items-center justify-between gap-3">
						<span className="text-sm font-medium text-secondary">{label}</span>
						<div className="w-14">
							<Input aria-label={label} defaultValue={value} readOnly />
						</div>
					</div>
				))}
				<Button>Guardar</Button>
			</Screen>
		</div>
	),
	"stretched-to-fill": () => (
		<div className="flex h-68 w-full max-w-75 items-center justify-center">
			<Screen className="gap-4">
				<Input label="Día de cierre" defaultValue="31" readOnly />
				<Input label="Personas" defaultValue="3" readOnly />
				<Button>Guardar</Button>
			</Screen>
		</div>
	),
	"only-theirs": () => (
		<BrowserFrame variant="minimal" url="piso" className="w-full max-w-75">
			<div className={`${front} items-stretch`}>
				<p className="font-display text-display-xs font-semibold text-primary">
					Tres en un piso.
					<br />
					Dos pagos.
				</p>
				<div className="flex items-center justify-center text-sm font-semibold text-primary">
					<span>255 €</span>
					<Payments paths={SETTLED} stroke={2.5} face="sm" className="w-28 text-fg-brand-primary" />
					<span>300 €</span>
				</div>
				<Button size="sm">Hacer las cuentas</Button>
			</div>
		</BrowserFrame>
	),
	"anyones-page": () => (
		<BrowserFrame variant="minimal" url="piso" className="w-full max-w-75">
			<div className={`${front} text-center`}>
				<p className="font-display text-display-xs font-semibold text-balance text-primary">
					La forma fácil de organizarte
				</p>
				<div className="flex gap-2">
					<Button size="sm" hierarchy="secondary">
						Saber más
					</Button>
					<Button size="sm">Empezar</Button>
				</div>
				<div className="grid w-full grid-cols-3 gap-2">
					{(
						[
							["Rápida", Zap],
							["Segura", Lock01],
							["Bonita", Stars02],
						] as const
					).map(([text, icon]) => (
						<div
							key={text}
							className="flex flex-col items-center gap-2 rounded-lg py-4 ring-1 ring-secondary ring-inset"
						>
							<FeaturedIcon size="sm" icon={icon} />
							<span className="text-xs font-medium text-secondary">{text}</span>
						</div>
					))}
				</div>
			</div>
		</BrowserFrame>
	),
	"kept-place": () => (
		<Screen className="h-52 flex-row gap-4 overflow-hidden">
			<Moment
				when="Antes"
				amount="255"
				line
				notice={<p className={`${notice} bg-secondary text-tertiary`}>Debes 255 €</p>}
			/>
			<Moment when="Después" amount="200" notice={missing} />
		</Screen>
	),
	"pushed-away": () => (
		<Screen className="h-52 flex-row gap-4 overflow-hidden">
			<Moment when="Antes" amount="255" line />
			<Moment when="Después" amount="200" notice={missing} />
		</Screen>
	),
};
