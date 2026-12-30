"use client";

import { SearchLg } from "@untitledui/icons";
import {
	type KeyboardEvent,
	type MouseEvent,
	type ReactNode,
	useEffect,
	useId,
	useRef,
	useState,
} from "react";
import { isComposing } from "../internal/composing.js";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { Layer } from "../internal/layer.js";
import { RAISED } from "../internal/raised.js";
import { FeaturedIcon } from "./FeaturedIcon.js";
import { Kbd } from "./Kbd.js";
import { useMessages } from "./RegulaMessages.js";

/** A command of the menu. */
export interface CommandItem {
	/** Icon shown before the label. */
	icon?: IconProp;
	/** The text of the command. */
	label: string;
	/** Supporting text after the label, in `text-tertiary`. */
	description?: string;
	/** Shortcut shown on the right (only text; it does not register it). */
	shortcut?: string;
	/** Extra words for the filter, separated by spaces. */
	keywords?: string;
	/** Called when the command is chosen. */
	onSelect?: () => void;
}

/** Commands under a title. */
export interface CommandGroup {
	/** Heading of the group. */
	label: string;
	/** The commands in the group. */
	items: CommandItem[];
}

/** The texts that the component brings, to replace or translate them. */
export interface CommandMenuLabels {
	/** Name of the dialog. @default "Menú de comandos" */
	dialog: string;
	/** Name of the search box. @default "Buscar comandos" */
	search: string;
	/** Title of the empty state. @default "Sin resultados" */
	noResults: string;
	/** Text under `noResults`. @default "Prueba con otra palabra." */
	noResultsHint: ReactNode;
	/** Footer: what ↑ and ↓ do, "moverse". */
	move: string;
	/** Footer: what ↵ does, "abrir". */
	open: string;
	/** Footer: what esc does, "cerrar". */
	close: string;
}

export interface CommandMenuProps {
	/**
	 * Visible or not. With `false`, it is not rendered.
	 * @default true
	 */
	open?: boolean;
	/** Called on pressing Escape, on pressing outside the panel or after running a command. */
	onClose?: () => void;
	/** First the apps of the suite, then the actions of the current app. */
	groups: CommandGroup[];
	/**
	 * Placeholder of the search box.
	 * @default "Busca o escribe un comando"
	 */
	placeholder?: string;
	/** Rendered inside its container (relative position) instead of over the whole page, without trapping the focus. */
	contained?: boolean;
	/**
	 * Moves the focus to the search box on opening.
	 * @default true
	 */
	autoFocus?: boolean;
	/** Texts the component brings, to replace them. */
	labels?: Partial<CommandMenuLabels>;
	/**
	 * Each change of the search box (an addition to the guide): to ask another source for results, such as a search
	 * index.
	 */
	onQueryChange?: (query: string) => void;
	/**
	 * Text that the search box opens with. The results come out already filtered and `onQueryChange` is called with it
	 * once on opening, so that an external source renders its own. On closing and opening again, the search box starts
	 * from it once more.
	 */
	defaultQuery?: string;
	/**
	 * Filters the items by what is typed. With `false`, the groups are rendered as they are and the filter is up to the
	 * app (an addition to the guide).
	 * @default true
	 */
	filter?: boolean;
	/**
	 * The keys that open the menu, shown next to the search field: "Ctrl K" on Windows. Only text: the app registers
	 * the shortcut. An empty text hides it.
	 * @default "⌘K"
	 */
	shortcut?: string;
}

// Without accents or case: "configuracion" finds "Configuración"
const fold = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

const matches = (item: CommandItem, words: string[]) => {
	const text = fold(`${item.label} ${item.description ?? ""} ${item.keywords ?? ""}`);
	return words.every((word) => text.includes(word));
};

/**
 * Command menu (⌘K) to jump between apps of the suite and launch actions by typing. It filters while you type (label,
 * description and `keywords`); ↑ ↓ to move, ↵ to run, Esc to close. The app registers the global shortcut: this
 * component is only opened and closed with `open` and `onClose`.
 */
export function CommandMenu({ open = true, contained, onClose, labels, ...rest }: CommandMenuProps) {
	const m = useMessages();
	// Each opening is a new search box, also if it comes halfway through the exit: it starts again from its initial text
	const opening = useRef(0);
	const wasOpen = useRef(false);
	if (open !== wasOpen.current) {
		wasOpen.current = open;
		if (open) opening.current += 1;
	}
	return (
		<Layer
			open={open}
			from="quick"
			contained={contained}
			// Without `onClose` it can also be dismissed, as always: the app just does not find out
			onClose={() => onClose?.()}
			label={labels?.dialog ?? m.commandMenu}
			// The space above the panel is the first thing to go when the screen is low
			overlayClassName={cx(
				"flex-col items-center",
				contained
					? "pt-6"
					: "pb-[max(1rem,calc(100dvh-var(--visual-viewport-height,100dvh)+1rem))] before:h-36 before:shrink-[9999] before:content-['']",
			)}
			panelClassName={cx(
				RAISED,
				"group/cmd flex min-h-0 w-full flex-col max-w-[640px] overflow-hidden rounded-2xl border border-secondary_alt font-body shadow-xl",
			)}
		>
			<CommandSearch key={opening.current} {...rest} onClose={onClose} labels={labels} />
		</Layer>
	);
}

/** The search box and its list. It is only mounted while the menu is seen. */
function CommandSearch({
	onClose,
	groups,
	placeholder,
	autoFocus = true,
	labels,
	onQueryChange,
	defaultQuery,
	filter = true,
	shortcut = "⌘K",
}: Omit<CommandMenuProps, "open" | "contained">) {
	const m = useMessages();
	const t = {
		dialog: m.commandMenu,
		search: m.searchCommands,
		noResults: m.noResults,
		move: m.toMove,
		open: m.toOpen,
		close: m.toClose,
		...labels,
	};
	const [query, setQuery] = useState(defaultQuery ?? "");
	const [active, setActive] = useState(0);
	const id = useId();
	const listRef = useRef<HTMLDivElement>(null);
	// Latest `onQueryChange` and whether the initial text was already reported in this opening
	const notify = useRef(onQueryChange);
	notify.current = onQueryChange;
	const announced = useRef(false);

	// Only once per opening
	// biome-ignore lint/correctness/useExhaustiveDependencies: only the text it opens with counts
	useEffect(() => {
		if (announced.current) return;
		announced.current = true;
		if (defaultQuery) notify.current?.(defaultQuery);
	}, []);

	const words = filter ? fold(query).split(/\s+/).filter(Boolean) : [];
	const visible = groups
		.map((g) => ({ label: g.label, items: g.items.filter((it) => matches(it, words)) }))
		.filter((g) => g.items.length);
	const flat = visible.flatMap((g) => g.items);
	const current = Math.min(active, Math.max(flat.length - 1, 0));
	const optionId = (i: number) => `${id}-opt-${i}`;

	// Keeps the active option in view by scrolling only the list (scrollIntoView would also move the page)
	useEffect(() => {
		const list = listRef.current;
		const el = list?.ownerDocument.getElementById(optionId(current));
		if (!list || !el) return;
		const top = el.offsetTop; // the list is `relative`: offsetTop is already relative to it
		if (top < list.scrollTop) list.scrollTop = top;
		else if (top + el.offsetHeight > list.scrollTop + list.clientHeight)
			list.scrollTop = top + el.offsetHeight - list.clientHeight;
	});

	// The list also moves under a still mouse, and then the browser says that the mouse moved
	const mouse = useRef<string>(undefined);
	const onMouseMove = (e: MouseEvent, i: number) => {
		const at = `${e.clientX},${e.clientY}`;
		if (mouse.current !== undefined && mouse.current !== at) setActive(i);
		mouse.current = at;
	};

	const run = (item: CommandItem | undefined) => {
		if (!item) return;
		item.onSelect?.();
		onClose?.();
	};
	const onKeyDown = (e: KeyboardEvent) => {
		if (isComposing(e)) return;
		const n = Math.max(flat.length, 1);
		if (e.key === "ArrowDown") {
			e.preventDefault();
			setActive((current + 1) % n);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			setActive((current - 1 + n) % n);
		} else if (e.key === "Enter") {
			e.preventDefault();
			run(flat[current]);
		}
	};

	let index = -1;
	const listId = `${id}-list`;
	return (
		<>
			<div className="flex flex-none items-center gap-2 p-4 text-fg-quaternary shadow-[inset_0_-1px_0_var(--border-secondary)]">
				<SearchLg size={20} />
				<input
					// biome-ignore lint/a11y/noAutofocus: the search box is the only thing to do when the menu opens
					autoFocus={autoFocus}
					data-autofocus={autoFocus ? "" : undefined}
					value={query}
					placeholder={placeholder ?? m.commandPlaceholder}
					aria-label={t.search}
					role="combobox"
					aria-expanded={flat.length > 0}
					aria-controls={flat.length ? listId : undefined}
					aria-autocomplete="list"
					aria-activedescendant={flat.length ? optionId(current) : undefined}
					onChange={(e) => {
						setQuery(e.target.value);
						setActive(0);
						onQueryChange?.(e.target.value);
					}}
					onKeyDown={onKeyDown}
					className="min-w-0 flex-1 border-0 bg-transparent px-0.5 py-px font-body text-md text-primary outline-none placeholder:text-placeholder"
				/>
				{shortcut ? <Kbd>{shortcut}</Kbd> : null}
			</div>
			{flat.length ? (
				<div
					ref={listRef}
					id={listId}
					role="listbox"
					aria-label={t.dialog}
					className="relative max-h-[360px] min-h-0 overflow-auto"
				>
					{visible.map((g, gi) => (
						// biome-ignore lint/a11y/useSemanticElements: group of options of a listbox; a <fieldset> is not valid there
						<div
							// biome-ignore lint/suspicious/noArrayIndexKey: groups can repeat their label
							key={gi}
							role="group"
							aria-labelledby={`${id}-g${gi}`}
							className="py-2 shadow-[inset_0_-1px_0_var(--border-secondary)]"
						>
							<div
								id={`${id}-g${gi}`}
								className="px-[18px] pt-2 pb-1 text-xs font-semibold text-primary"
							>
								{g.label}
							</div>
							{g.items.map((item) => {
								index++;
								const i = index;
								return (
									// biome-ignore lint/a11y/useKeyWithClickEvents: the keyboard goes through the search box (aria-activedescendant)
									<div
										key={optionId(i)}
										id={optionId(i)}
										role="option"
										aria-selected={i === current}
										tabIndex={-1}
										onMouseMove={(e) => onMouseMove(e, i)}
										onClick={() => run(item)}
										className="mx-2 my-0.5 flex cursor-pointer items-center gap-2 rounded-lg py-2 pr-2 pl-2.5 text-sm font-medium text-secondary aria-selected:bg-primary_hover aria-selected:text-secondary_hover group-has-[input:focus]/cmd:aria-selected:shadow-focus-ring [&_svg]:text-fg-quaternary"
									>
										{item.icon ? iconSlot(item.icon, 20) : null}
										<span className="flex min-w-0 flex-1 items-baseline gap-2">
											{/* The label does not break: if not everything fits, the description is cut */}
											<span className="shrink-0 whitespace-nowrap">{item.label}</span>
											{item.description ? (
												<span className="truncate font-normal text-tertiary">
													{item.description}
												</span>
											) : null}
										</span>
										{item.shortcut ? <Kbd>{item.shortcut}</Kbd> : null}
									</div>
								);
							})}
						</div>
					))}
				</div>
			) : (
				<div
					role="status"
					className="flex min-h-0 flex-col items-center gap-2 overflow-y-auto px-4 py-8 text-center"
				>
					<FeaturedIcon icon={SearchLg} variant="modern" color="gray" size="md" />
					<div className="m-0 text-md font-semibold text-primary">{t.noResults}</div>
					<div className="mt-1 max-w-[352px] text-sm text-tertiary">
						{labels?.noResultsHint ?? m.tryAnother}
					</div>
				</div>
			)}
			<div className="flex flex-none gap-4 bg-secondary px-4 py-3 text-xs text-tertiary">
				<span>
					<Kbd className="mr-0.5 bg-primary">↑</Kbd>
					<Kbd className="mr-0.5 bg-primary">↓</Kbd> {t.move}
				</span>
				<span>
					<Kbd className="mr-0.5 bg-primary">↵</Kbd> {t.open}
				</span>
				<span>
					<Kbd className="mr-0.5 bg-primary">esc</Kbd> {t.close}
				</span>
			</div>
		</>
	);
}
