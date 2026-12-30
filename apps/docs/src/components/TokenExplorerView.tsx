// What the token explorer paints (design D6 of redesign-docs-site-v2), with components of the package: a filter
// `Input`, family `button-border` `Tabs` and, per family, a `Table` with a `row` `TokenSwatch` per row on desktop and a
// `card` `TokenSwatch` per token below `lg`. It is painted only on the server (without `client:`): there are 241 tokens
// and they are not hydrated. The behavior comes from `src/lib/token-explorer.ts`, which goes by the `data-` attributes
// here.
import {
	Badge,
	Button,
	EmptyState,
	Input,
	Table,
	type TableColumn,
	Tabs,
	TokenSwatch,
} from "@jotis-me/react";
import { SearchMd } from "@untitledui/icons";
import type { ExplorerFamily, ExplorerToken } from "../lib/tokens";

type Row = ExplorerToken & { id: string };

const THEMES = [
	["light", "claro"],
	["dark", "oscuro"],
] as const;

const COLUMNS: TableColumn<Row>[] = [
	{
		key: "name",
		label: "Token, valores y utilidad",
		primary: true,
		render: (t) => (
			// The name on its line and below it the two samples and the utility, so that they line up from row to row
			<TokenSwatch
				name={t.name}
				light={t.light}
				dark={t.dark}
				utility={t.utility}
				className="w-80 xl:w-96 [&>span:first-child]:basis-full"
			/>
		),
	},
	{
		key: "usage",
		label: "Cuándo se usa",
		wrap: true,
		render: (t) => (
			<>
				{t.usage}
				{/* Only text and icons: the contrast of a fill or a border is not measured */}
				{t.ratios ? (
					<span className="mt-1 block text-xs text-quaternary tabular-nums">
						Contraste:{" "}
						{THEMES.map(([theme, label]) => {
							const rate = t.ratios?.[theme];
							return rate ? (
								<span
									key={theme}
									data-ratio={theme}
									className="not-last:after:content-['_-_']"
								>
									{rate.label} en {label}
									{rate.low ? " (bajo)" : ""}
								</span>
							) : null;
						})}
					</span>
				) : null}
			</>
		),
	},
];

export function TokenExplorerView({ families }: { families: ExplorerFamily[] }) {
	const first = families[0]?.id;
	return (
		<div className="not-prose my-4 flex flex-col gap-5" data-tokens="">
			<div className="flex flex-wrap items-end gap-3">
				<div
					className="min-w-56 flex-1 noscript:hidden md:max-w-90"
					data-tokens-filter=""
					data-tokens-js=""
				>
					<Input
						type="search"
						label="Filtrar tokens"
						placeholder="Nombre, valor o uso"
						iconLeading={SearchMd}
						autoComplete="off"
					/>
				</div>
				<div className="max-w-full" data-tokens-families="">
					<Tabs
						variant="button-border"
						aria-label="Familia"
						defaultValue={first}
						items={families.map((f) => ({
							id: f.id,
							label: f.label,
							count: f.tokens.length,
							href: `#tokens-${f.id}`,
						}))}
						// On mobile the seven families do not fit on one line: they wrap inside their box
						className="max-w-full [&>ul]:max-w-full [&>ul]:flex-wrap"
					/>
				</div>
			</div>
			<p
				role="status"
				aria-live="polite"
				className="text-sm text-tertiary noscript:hidden"
				data-tokens-status=""
				data-tokens-js=""
			>
				{families[0] ? `${families[0].tokens.length} tokens de ${families[0].label}` : ""}
			</p>
			{families.map((f) => {
				const rows = f.tokens.map((t) => ({ ...t, id: t.name }));
				return (
					<section
						key={f.id}
						id={`tokens-${f.id}`}
						data-token-family={f.id}
						data-label={f.label}
						data-collapsed={f.id === first ? undefined : ""}
						// On arriving through its link, the filter and the tabs stay in view above
						// Without JavaScript they are all read one after another (noscript: it is @media (scripting:
						// none), no inline styles)
						className="scroll-mt-80 data-collapsed:hidden noscript:block!"
					>
						<div className="max-lg:hidden">
							<Table<Row>
								size="sm"
								title={f.label}
								count={f.tokens.length}
								description="Pulsa la utilidad para copiarla."
								columns={COLUMNS}
								rows={rows}
							/>
						</div>
						<div className="flex flex-col gap-3 lg:hidden">
							<h3 className="flex items-center gap-2 text-md font-semibold text-primary">
								{f.label}
								<Badge color="brand" size="sm">
									{f.tokens.length}
								</Badge>
							</h3>
							<ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
								{f.tokens.map((t) => (
									<li key={t.name} data-token-search={t.search} className="min-w-0">
										<TokenSwatch
											variant="card"
											name={t.name}
											light={t.light}
											dark={t.dark}
											utility={t.utility}
											usage={t.usage}
											className="h-full [&>span:first-child]:break-all"
										/>
									</li>
								))}
							</ul>
						</div>
					</section>
				);
			})}
			<div className="rounded-xl border border-secondary" data-tokens-empty="" hidden>
				<EmptyState
					title={
						<>
							Nada con «<span data-tokens-term="" />»
						</>
					}
					description={
						<>
							Ningún token de <span data-tokens-family-name="" /> coincide. Prueba con otro
							nombre, valor o uso, o mira en otra familia.
						</>
					}
					actions={
						<Button hierarchy="secondary" size="sm" data-tokens-clear="">
							Limpiar búsqueda
						</Button>
					}
				/>
			</div>
			<p className="text-xs text-quaternary max-lg:hidden">
				Contraste calculado sobre bg-primary de cada tema (los{" "}
				<code className="font-mono">_on-brand</code>, sobre bg-brand-section), con los valores de
				@jotis-me/tokens.
			</p>
		</div>
	);
}
