// Island of the interactive example (design D3 of redesign-docs-site-v2, «Input» and «ButtonMobile» canvases): it
// paints the component with the props of the starting point and of the controls, and its code for Next.js and Astro. It
// receives only JSON (src/lib/playground.ts).
//
// Three zones. The header, with the dropdown of shortcuts, the count of changes and «Restablecer todo». At the left,
// the canvas over a checkerboard, the strip of changed props and the code, which marks its lines. At the right, the
// inspector, 320 px wide and with its own scroll: the controls in collapsible groups and, with more than twelve, a
// filter stuck to the top. Below `lg`, one column: the canvas stuck to the top, the shortcuts, the strip, the groups,
// the code and a bar stuck to the bottom with the count, «Restablecer» and «Copiar código».
//
// A component of a whole page (`start.wide`) has the canvas across the whole example and the controls below, and a bar
// to choose between desktop and phone that says when it is seen smaller than it is.
//
// Any example can take the whole window. There, from `lg` up, the controls are always at the right and can be hidden.
import {
	Badge,
	Button,
	ButtonGroup,
	CodeSnippet,
	Disclosure,
	Input,
	NumberInput,
	Select,
	Spinner,
	Tag,
	Toggle,
	TransparencyGrid,
} from "@jotis-me/react";
import { Copy01, Eye, EyeOff, Maximize01, Minimize01, RefreshCcw01, SearchLg } from "@untitledui/icons";
import {
	type ComponentType,
	type ReactNode,
	Suspense,
	use,
	useEffect,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import { fill, type Lang } from "../lib/i18n";
import type { PlaygroundTexts } from "../lib/i18n/es/playground";
import {
	type Control,
	childrenOf,
	codeOf,
	type Playground as Data,
	disabledProps,
	initialState,
	propsFor,
	type State,
	type Tweak,
	withTweaks,
} from "../lib/playground";
import { resolveIcons } from "../lib/playground-icons";
import {
	changedProps,
	changeLabel,
	countText,
	filterGroups,
	groupsOf,
	highlightOf,
	MANY_CONTROLS,
	reasonText,
	resetProp,
	shortcutHolds,
	shortcutState,
} from "../lib/playground-inspector";
import type { PropRow } from "../lib/props";
import { IconPicker } from "./IconPicker";
import { InLang } from "./InLang";
import { useExpanded } from "./use-expanded";
import { type View, WideStage } from "./WideStage";

/**
 * What the file of a component exports (src/features/playground/): the component and, if it has them, its client
 * settings.
 */
interface PlaygroundModule {
	Component: ComponentType<Record<string, unknown>>;
	tweaks?: Record<string, Tweak>;
}

// One file per component: each page loads only its own (design D4). The server waits for the load and paints the same.
const modules = {
	es: import.meta.glob<PlaygroundModule>("../features/playground/*.tsx"),
	en: import.meta.glob<PlaygroundModule>("../features/playground/*.tsx", { query: "?en" }),
};
const cache = new Map<string, Promise<PlaygroundModule>>();
function load(name: string, lang: Lang): Promise<PlaygroundModule> {
	const key = `${lang}/${name}`;
	let promise = cache.get(key);
	if (!promise) {
		const loader = modules[lang][`../features/playground/${name}.tsx`];
		promise = loader ? loader() : Promise.reject(new Error(`Falta src/features/playground/${name}.tsx`));
		cache.set(key, promise);
	}
	return promise;
}

const FRAME = "overflow-clip rounded-xl border border-secondary bg-primary";

const LARGE = "(min-width: 64rem)";
/** The view of a wide component when nobody has chosen one: the one that the CSS of `WideStage` paints. */
const useDefaultView = (): View =>
	useSyncExternalStore(
		(changed) => {
			const query = matchMedia(LARGE);
			query.addEventListener("change", changed);
			return () => query.removeEventListener("change", changed);
		},
		() => (matchMedia(LARGE).matches ? "desktop" : "mobile"),
		() => "desktop",
	);

interface PlaygroundProps {
	playground: Data;
	rows: PropRow[];
	texts: PlaygroundTexts;
	lang: Lang;
}

export function Playground(props: PlaygroundProps) {
	return (
		<Suspense
			fallback={
				// While the component downloads (design D8): the canvas, with its notice
				<div className={FRAME}>
					<TransparencyGrid className="flex min-h-44 items-center justify-center p-5 lg:min-h-84">
						<Spinner size="sm" label={props.texts.loading} />
					</TransparencyGrid>
				</div>
			}
		>
			<InLang lang={props.lang}>
				<Loaded {...props} />
			</InLang>
		</Suspense>
	);
}

/** The name of the prop, in the code font, as the label of its control. */
const propName = (prop: string) => <span className="font-mono text-sm text-primary">{prop}</span>;

function Loaded({ playground: data, rows, texts: t, lang }: PlaygroundProps) {
	const { Component, tweaks } = use(load(data.name, lang));
	const playground = withTweaks(data, rows, t, tweaks);
	const [state, setState] = useState(() => initialState(playground));
	const [shortcut, setShortcut] = useState<string>();
	const [query, setQuery] = useState("");
	const [copied, setCopied] = useState<"" | "ok" | "error">("");
	const root = useRef<HTMLDivElement>(null);
	const [expanded, setExpanded] = useExpanded(root);
	/** The controls beside the example that takes the whole window. */
	const [panel, setPanel] = useState(true);
	const defaultView = useDefaultView();
	const [view, setView] = useState<View>();
	const [scale, setScale] = useState(1);
	const strip = useRef<HTMLDivElement>(null);
	// The groups that have already been opened because they had changes stay open when they are reset: they do not
	// close under the cursor
	const opened = useRef(new Set<string>());
	const copyTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(copyTimer.current), []);

	const set = (prop: string) => (value: State[string]) => setState((s) => ({ ...s, [prop]: value }));
	const code = codeOf(playground, state, lang);
	const off = disabledProps(playground, state);
	const changed = changedProps(playground, state);
	const isChanged = new Set(changed);
	// The icons travel as a name (`"Plus"`) and here they are resolved to their component
	const props = resolveIcons(propsFor(playground, state)) as Record<string, unknown> & {
		children?: ReactNode;
	};

	const shortcuts = playground.start.shortcuts ?? [];
	// The shortcut stays chosen while the props it set do not change
	const active = shortcuts.find((s) => s.label === shortcut && shortcutHolds(playground, state, s));
	// The props that only a shortcut sets and the initial value ones (`defaultSelected`) do not apply to a component
	// that is already mounted: it is mounted again
	const loose = Object.keys(state).filter(
		(p) => /^default[A-Z]/.test(p) || !playground.controls.some((c) => c.prop === p),
	);
	const mountKey = JSON.stringify(loose.map((p) => [p, state[p]]));

	const groups = groupsOf(playground, t);
	const filterable = playground.controls.length > MANY_CONTROLS;
	const filtering = filterable && query.trim() !== "";
	const visible = filtering ? filterGroups(groups, query) : groups;

	const focusControl = (prop: string) =>
		requestAnimationFrame(() =>
			root.current
				?.querySelector<HTMLElement>(
					`[data-prop="${CSS.escape(prop)}"] :is(button, input):not([disabled])`,
				)
				?.focus(),
		);
	/**
	 * Returns a prop to its starting value. What asks for it disappears on doing so: the focus goes where `focus` says.
	 */
	const reset = (prop: string, focus: "control" | "strip") => {
		setState((s) => resetProp(playground, s, prop));
		if (focus === "control") focusControl(prop);
		else requestAnimationFrame(() => strip.current?.focus());
	};
	const resetAll = () => {
		setState(initialState(playground));
		setShortcut(undefined);
	};

	/**
	 * Copies the code of the tab in view (the mobile bar): `CodeSnippet` does not say which one it is, it is read from
	 * its list.
	 */
	const copy = async () => {
		const tab = root.current?.querySelector('[data-playground-code] [role="tab"][aria-selected="true"]');
		const text = tab?.textContent === "Astro" ? code.astro : code.next;
		let result: "ok" | "error" = "ok";
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			result = "error";
		}
		setCopied(result);
		clearTimeout(copyTimer.current);
		copyTimer.current = setTimeout(() => setCopied(""), result === "ok" ? 1500 : 6000);
	};

	/** What goes after the label of a changed control: that it is changed, in text, and how to undo it. */
	const aside = (prop: string) =>
		isChanged.has(prop) ? (
			<>
				<Badge color="brand" size="sm" dot>
					{t.changed}
				</Badge>
				<Button
					hierarchy="link-gray"
					size="xs"
					aria-label={fill(t.resetProp, { prop })}
					onClick={() => reset(prop, "control")}
				>
					{t.reset}
				</Button>
			</>
		) : undefined;

	const control = (c: Control) => {
		const disabled = c.prop in off;
		// The reason goes in the `hint` of the field, which links it with `aria-describedby`
		const hint = disabled ? reasonText(off[c.prop] as string, t) : undefined;
		const shared = { label: propName(c.prop), labelAside: aside(c.prop), disabled, hint };
		return (
			<div key={c.prop} data-pg-control={c.kind} data-prop={c.prop}>
				{c.kind === "toggle" ? (
					<Toggle {...shared} size="sm" checked={state[c.prop] === true} onChange={set(c.prop)} />
				) : c.kind === "choice" ? (
					<Select
						{...shared}
						size="sm"
						value={String(state[c.prop] ?? "")}
						onChange={(v) => set(c.prop)(v === "" ? undefined : v)}
						options={[...(c.optional ? [{ value: "", label: t.unset }] : []), ...c.values]}
					/>
				) : c.kind === "number" ? (
					<NumberInput
						{...shared}
						size="sm"
						value={typeof state[c.prop] === "number" ? (state[c.prop] as number) : Number.NaN}
						onChange={(v) => set(c.prop)(Number.isNaN(v) ? undefined : v)}
						min={c.min}
						max={c.max}
						step={c.step}
					/>
				) : c.kind === "text" ? (
					<Input
						{...shared}
						size="sm"
						value={typeof state[c.prop] === "string" ? (state[c.prop] as string) : ""}
						onChange={(e) => set(c.prop)(e.target.value === "" ? undefined : e.target.value)}
						placeholder={t.noText}
						autoComplete="off"
						spellCheck={false}
					/>
				) : c.kind === "icon" ? (
					<IconPicker
						{...shared}
						value={typeof state[c.prop] === "string" ? (state[c.prop] as string) : undefined}
						required={c.required}
						onChange={set(c.prop)}
						texts={t}
						lang={lang}
					/>
				) : (
					<Select
						{...shared}
						size="sm"
						value={String(state[c.prop] ?? "")}
						onChange={(v) => set(c.prop)(v === "" ? undefined : v)}
						options={[
							...(c.required ? [] : [{ value: "", label: t.none }]),
							...c.options.map((o) => ({ value: o.label, label: o.label })),
						]}
					/>
				)}
			</div>
		);
	};

	const { start } = playground;
	// The box has the width of the canvas, as a container in an app does: a component with `w-full` needs it from someone.
	// What fits its content is centered: `text-center` for inline boxes and auto margins for the rest, with `:where` so the
	// classes of the component win.
	const example = (
		<Component key={mountKey} {...props}>
			{props.children ?? childrenOf(playground, state)}
		</Component>
	);
	const stage = start.wide ? (
		<WideStage width={start.wide} view={view} expanded={expanded} onScale={setScale}>
			{example}
		</WideStage>
	) : (
		<div
			// Over the whole window, a field or a card does not take all of it
			className={`relative w-full text-center [:where(&>*)]:mx-auto [:where(&>*)]:text-start ${expanded && !start.fill ? "lg:max-w-120" : ""}`}
			style={start.fill ? { height: start.fill } : undefined}
		>
			{example}
		</div>
	);
	const wide = start.wide !== undefined;
	const percent = Math.floor(scale * 100);
	const expand = (
		<>
			{expanded && (
				<span className="hidden flex-none lg:block">
					<Button
						hierarchy="secondary"
						size="sm"
						iconLeading={panel ? EyeOff : Eye}
						onClick={() => setPanel(!panel)}
					>
						{panel ? t.hideControls : t.showControls}
					</Button>
				</span>
			)}
			<Button
				hierarchy="secondary"
				size="sm"
				className="flex-none"
				data-playground-expand
				iconLeading={expanded ? Minimize01 : Maximize01}
				onClick={() => setExpanded(!expanded)}
			>
				{expanded ? t.reduce : t.expand}
			</Button>
		</>
	);
	// Below `lg` the canvas stays stuck to the top while going through the controls; if very tall, it scrolls inside
	const canvas = [
		"order-first z-2 flex min-h-44 justify-center-safe overflow-auto border-b border-secondary lg:static lg:order-none lg:col-start-1 lg:max-h-none lg:border-b-0 focus-visible:shadow-[inset_0_0_0_2px_var(--border-brand)] focus-visible:outline-none",
		start.tall ? "" : "sticky max-h-[50vh]",
		expanded
			? "top-0 max-lg:flex-none lg:min-h-0 lg:flex-1"
			: "top-(--header-nav-height) follows-header lg:min-h-84",
		// A menu opens below the header: it needs the room under it
		wide
			? `items-start p-4 ${expanded && !start.atTop ? "lg:items-center-safe" : ""}`
			: "items-center-safe p-5 lg:p-12",
	].join(" ");
	// The canvas scrolls inside if the component does not fit: it has to be focusable to move it with the keyboard
	const region = { role: "region", "aria-label": t.preview, tabIndex: 0 } as const;

	return (
		<div>
			<div
				ref={root}
				data-playground
				{...(expanded
					? {
							role: "dialog",
							"aria-modal": true,
							"aria-label": fill(t.expanded, { name: data.name }),
						}
					: {})}
				className={`flex flex-col ${expanded ? "fixed inset-0 z-50 overflow-y-auto bg-primary" : FRAME} ${
					expanded
						? `lg:grid motion-safe:lg:transition-[grid-template-columns] motion-safe:lg:duration-200 ${panel ? "lg:grid-cols-[minmax(0,1fr)_320px]" : "lg:grid-cols-[minmax(0,1fr)_0px]"} ${wide ? "lg:grid-rows-[auto_auto_minmax(0,1fr)]" : "lg:grid-rows-[auto_minmax(0,1fr)]"}`
						: wide
							? ""
							: "lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:grid-rows-[auto_auto_auto_1fr]"
				}`}
			>
				<div className="@container flex items-center gap-4 border-b border-secondary bg-secondary p-3 lg:col-span-2 lg:min-h-14 lg:px-4 lg:py-2">
					{shortcuts.length > 0 && (
						<div className="w-full lg:w-60" data-playground-shortcuts>
							<Select
								size="sm"
								aria-label={t.shortcuts}
								placeholder={t.shortcutsPlaceholder}
								value={active?.label ?? ""}
								onChange={(label) => {
									const next = shortcuts.find((s) => s.label === label);
									if (!next) return;
									setState(shortcutState(playground, next));
									setShortcut(label);
								}}
								options={shortcuts.map((s) => s.label)}
							/>
						</div>
					)}
					<span className="hidden grow lg:block" />
					{/* Only with room for it: the index of the page narrows the example, and the strip of the changes says it too */}
					<span
						className="hidden flex-none text-sm text-tertiary lg:@2xl:block"
						data-playground-count
					>
						{countText(changed.length, t.changes)}
					</span>
					<span className="hidden flex-none lg:block">
						<Button
							hierarchy="secondary"
							size="sm"
							iconLeading={RefreshCcw01}
							disabled={changed.length === 0}
							onClick={resetAll}
						>
							{t.resetAll}
						</Button>
					</span>
					{!wide && expand}
				</div>

				{wide && (
					<div
						data-playground-view
						className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-secondary px-3 py-2 lg:col-span-2 lg:px-4"
					>
						<ButtonGroup
							size="sm"
							aria-label={t.view.label}
							items={[
								{ value: "desktop", label: t.view.desktop },
								{ value: "mobile", label: t.view.mobile },
							]}
							value={view ?? defaultView}
							onChange={(v) => setView(v as View)}
						/>
						<p
							className="order-last m-0 min-w-0 basis-full text-sm text-tertiary empty:hidden sm:order-none sm:grow sm:basis-0 sm:empty:block"
							data-playground-scale
						>
							{percent < 100 &&
								fill(
									defaultView === "desktop" && !expanded
										? t.scale.expand
										: defaultView === "desktop" && panel
											? t.scale.hide
											: t.scale.narrow,
									{ percent },
								)}
						</p>
						{expand}
					</div>
				)}

				{start.fill ? (
					// With a frame (BackgroundPattern), over `bg-primary`, as in the guide, no checkerboard
					<div
						{...region}
						data-playground-preview
						className={`${canvas} ${data.dark ? "dark-mode bg-primary text-primary" : "bg-primary"}`}
					>
						{stage}
					</div>
				) : (
					<TransparencyGrid
						{...region}
						data-playground-preview
						className={`${canvas} ${data.dark ? "dark-mode text-primary" : ""}`}
					>
						{stage}
					</TransparencyGrid>
				)}

				<div
					ref={strip}
					tabIndex={-1}
					aria-live="polite"
					data-playground-changes
					className={`${expanded ? "hidden" : "flex"} min-h-14 flex-wrap items-center gap-2 border-b border-secondary px-4 py-3 focus-visible:outline-none lg:col-start-1 lg:border-t lg:border-b-0`}
				>
					{changed.length > 0 ? (
						<>
							<span className="text-sm font-medium text-secondary">{t.changedList}</span>
							{changed.map((prop) => (
								<Tag
									key={prop}
									size="md"
									onRemove={() => reset(prop, "strip")}
									labels={{ remove: fill(t.removeChange, { prop }) }}
								>
									<span className="font-mono text-sm" data-change={prop}>
										{changeLabel(playground, state, prop, t)}
									</span>
								</Tag>
							))}
						</>
					) : (
						<span className="text-sm text-tertiary">{t.unchanged}</span>
					)}
				</div>

				<div
					className={`relative border-secondary ${
						expanded
							? `lg:col-start-2 lg:overflow-clip ${wide ? "lg:row-start-3" : "lg:row-start-2"} motion-safe:lg:transition-[visibility,opacity] motion-safe:lg:duration-200 ${panel ? "lg:border-l" : "lg:invisible lg:opacity-0"}`
							: wide
								? "lg:border-t"
								: "lg:col-start-2 lg:row-span-3 lg:row-start-2 lg:min-h-160 lg:border-l"
					}`}
				>
					<fieldset
						aria-label={t.controls}
						data-playground-controls
						className={`m-0 flex min-w-0 flex-col border-0 p-0 ${expanded ? "lg:absolute lg:inset-y-0 lg:left-0 lg:w-80 lg:overflow-y-auto" : wide ? "" : "lg:absolute lg:inset-0 lg:overflow-y-auto"}`}
					>
						{filterable && (
							<div className="border-b border-secondary bg-primary px-4 py-3 lg:sticky lg:top-0 lg:z-1">
								<Input
									size="sm"
									type="search"
									aria-label={t.filter}
									placeholder={fill(t.filterPlaceholder, { n: playground.controls.length })}
									iconLeading={SearchLg}
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									autoComplete="off"
									spellCheck={false}
								/>
							</div>
						)}
						{visible.map((group, i) => {
							const count = group.controls.filter((c) => isChanged.has(c.prop)).length;
							if (count > 0) opened.current.add(group.name);
							// The first one, open; the others, if they have changes (or have had them) or the filter
							// has matched in them
							const open = i === 0 || filtering || opened.current.has(group.name);
							return (
								<Disclosure
									key={group.name}
									defaultOpen={open}
									className="px-4"
									title={
										<span className="flex items-center gap-2" data-pg-group={group.name}>
											{group.name}
											{count > 0 && (
												<Badge color="brand" size="sm">
													{countText(count, t.groupChanges)}
												</Badge>
											)}
										</span>
									}
									aside={
										<span className="text-xs font-normal text-quaternary">
											{countText(group.controls.length, t.props)}
										</span>
									}
								>
									<div
										className={`-ml-6 flex flex-col gap-4 pt-1 pb-1 ${wide && !expanded ? "lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-6" : ""}`}
									>
										{group.controls.map(control)}
									</div>
								</Disclosure>
							);
						})}
						{filtering && visible.length === 0 && (
							<div className="flex flex-col items-start gap-2 px-4 py-5" data-playground-empty>
								<p className="m-0 text-sm text-tertiary">
									{fill(t.nothing, { query: query.trim() })}
								</p>
								<Button hierarchy="link-color" size="sm" onClick={() => setQuery("")}>
									{t.clearFilter}
								</Button>
							</div>
						)}
					</fieldset>
				</div>

				<div
					data-playground-code
					className={`border-secondary bg-secondary p-3 lg:col-start-1 lg:border-t lg:p-4 ${expanded ? "hidden" : ""}`}
				>
					<CodeSnippet
						tabs={[
							{
								label: "Next.js",
								code: code.next,
								highlight: highlightOf(code.lines.next, changed),
							},
							{
								label: "Astro",
								code: code.astro,
								highlight: highlightOf(code.lines.astro, changed),
							},
						]}
					/>
				</div>

				<div
					data-playground-bar
					className="sticky bottom-0 z-2 flex flex-wrap items-center gap-2 border-t border-secondary bg-primary_alt p-3 lg:hidden"
				>
					{/* At 390 px the count and the two buttons do not fit on one line: the count goes above */}
					<span
						className="min-w-0 basis-full text-sm font-medium text-secondary sm:grow sm:basis-0"
						aria-live="polite"
					>
						{copied === "error" ? t.copyFailed : countText(changed.length, t.changes)}
					</span>
					<Button
						hierarchy="secondary"
						size="lg"
						className="grow sm:grow-0"
						disabled={changed.length === 0}
						onClick={resetAll}
					>
						{t.reset}
					</Button>
					<Button size="lg" className="grow sm:grow-0" iconLeading={Copy01} onClick={copy}>
						{copied === "ok" ? t.copied : t.copy}
					</Button>
				</div>
			</div>
		</div>
	);
}
