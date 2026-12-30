"use client";

import { ChevronDown, ChevronSelectorVertical, Plus, SearchLg } from "@untitledui/icons";
import { isValidElement, type ReactElement, type ReactNode, useState } from "react";
import {
	Input as AriaInput,
	Autocomplete,
	Header,
	Menu,
	MenuItem,
	MenuSection,
	MenuTrigger,
	Pressable,
	SearchField,
	Separator,
	useFilter,
} from "react-aria-components";
import { cx } from "../internal/cx.js";
import { Floating } from "../internal/floating.js";
import { DynIcon, type IconProp } from "../internal/icon.js";
import { MENU_LIST, MENU_PANEL, MenuItemContent, menuItemClasses } from "../internal/menu-item.js";
import { useControllable } from "../internal/use-controllable.js";
import { Avatar, type AvatarStatus } from "./Avatar.js";
import { Button } from "./Button.js";
import { useMessages } from "./RegulaMessages.js";

/** An action of the menu, or a submenu. */
export interface DropdownAction {
	/** Icon shown before the label. */
	icon?: IconProp;
	/** The text of the action. */
	label: ReactNode;
	/** Keyboard shortcut shown on the right (only text; it does not register it). */
	shortcut?: string;
	/** Destructive action: it goes last, after a divider. */
	danger?: boolean;
	/** Disables the action: the arrow keys skip it. */
	disabled?: boolean;
	/** Where the action goes: it becomes a link. `onSelect` is called too. Not used in a menu with `value`. */
	href?: string;
	/** `_blank` opens the link in another tab, and a screen reader says so. */
	target?: string;
	/** Called when the action is chosen. */
	onSelect?: () => void;
	/**
	 * Identifies the option in a menu with a choice (`value`): with it, the option is marked and `onChange` is called.
	 * Each option of a menu with a choice needs its own.
	 */
	value?: string;
	/** Text for the keyboard search (and for `searchable`) if `label` is not text. */
	textValue?: string;
}

/**
 * What goes in the list: an action, a divider, a group title (`heading`, it cannot be chosen) or the place where the
 * list of accounts goes (`accounts`). Without that marker, the list of accounts goes last.
 */
export type DropdownItem = DropdownAction | { divider: true } | { heading: ReactNode } | { accounts: true };

/** An account in the list of accounts of the `account-*` variants. */
export interface DropdownAccount {
	/** Identifies the account in the menu's value. */
	value: string;
	/** The account name. */
	name: string;
	/** The account email, shown under the name in `account-card-md` and `account-breadcrumb`. */
	email?: string;
	/** URL of the photo. Without it, the initials or the user icon. */
	avatar?: string;
	/** Letters shown when the account has no image. */
	initials?: string;
	/** Presence dot on the avatar. */
	status?: AvatarStatus;
}

export type DropdownVariant =
	| "default"
	| "integrations"
	| "account-button"
	| "account-avatar"
	| "account-card-xs"
	| "account-card-sm"
	| "account-card-md"
	| "account-breadcrumb";

/** The texts that the component brings, to replace or translate them. */
export interface DropdownLabels {
	/** Placeholder and accessible name of the search box. @default "Buscar" */
	searchPlaceholder: string;
	/** Text shown when the search finds nothing. @default "Sin resultados" */
	noResults: string;
	/** Title of the list of accounts. @default "Cambiar de cuenta" */
	accounts: string;
	/** Text of the row that adds an account. @default "Añadir cuenta" */
	addAccount: string;
}

export interface DropdownProps {
	/**
	 * Text of the button that opens the menu.
	 * @default "Opciones"
	 */
	label?: ReactNode;
	/**
	 * Your own trigger instead of the button: an element that passes `ref` and props to the DOM, such as an icon-only
	 * `Button`.
	 */
	trigger?: ReactNode;
	/**
	 * Accessible name of the button that opens the menu, if the visible text is not enough: "Actions for Ana García" in
	 * each row of a table that says "Actions". It does not change the text or the name of the menu. Not used with
	 * `trigger`.
	 */
	triggerLabel?: string;
	/**
	 * Look of the button that opens the menu, when there is no `trigger` and `variant` does not bring its own.
	 * - `button`: a button with a border and an arrow.
	 * - `link`: only the text and the arrow, with no box. For a line of text or a field, such as "Can edit".
	 * @default "button"
	 */
	triggerVariant?: "button" | "link";
	/**
	 * What the menu is for. The `account-*` ones are for changing account, with the list of `accounts`.
	 * - `default`: a menu of actions, opened from the usual button.
	 * - `integrations`: a menu of apps, with the logos of `icon` at 20 px.
	 * - `account-button`: the accounts, opened from the usual button. It does not show the chosen one.
	 * - `account-avatar`: opened from the avatar of the chosen account, with no name. For a narrow place.
	 * - `account-card-xs`: opened from a box 36 px high with a small avatar and the name, as wide as the name needs.
	 * - `account-card-sm`: the same box, 44 px high and with a fixed width.
	 * - `account-card-md`: a box 56 px high with the avatar, the name and the email. For the bottom of a side menu.
	 * - `account-breadcrumb`: the avatar and the name with no box, for a step of `Breadcrumbs`.
	 * @default "default"
	 */
	variant?: DropdownVariant;
	/** Header of the panel, for example an `AvatarLabel` or the name of the plan. */
	header?: ReactNode;
	/** Footer of the panel, set apart by a line: a text (version, copyright) or a button. */
	footer?: ReactNode;
	/** Search box at the top of the menu: on typing, only the options whose text contains it are left. */
	searchable?: boolean;
	/** List of accounts to switch between (`account-*` variants). */
	accounts?: DropdownAccount[];
	/** Chosen account (controlled). */
	account?: string;
	/** Account chosen at the start (uncontrolled). If missing, the first one. */
	defaultAccount?: string;
	/** Called with the `value` of the chosen account. */
	onAccountChange?: (value: string) => void;
	/** With it, the "Añadir cuenta" row appears after the accounts. */
	onAddAccount?: () => void;
	/** The texts that the component brings, to replace or translate them. */
	labels?: Partial<DropdownLabels>;
	/** Open (controlled). */
	open?: boolean;
	/** Open at the start (uncontrolled). Open this way, it does not take the focus or block the page. */
	defaultOpen?: boolean;
	/** Called on opening and closing (an addition to the guide, for the controlled mode). */
	onOpenChange?: (open: boolean) => void;
	/** The entries of the menu, in order. */
	items: DropdownItem[];
	/**
	 * Value of the chosen option. With it, the menu is single choice: the chosen option has a check on the right and is
	 * announced as a checked menu radio option (`menuitemradio`). It is controlled: it changes when this value changes.
	 * Without it, the menu is one of actions, as always.
	 */
	value?: string;
	/** Called with the `value` of the chosen option, which closes the menu. Only with `value`. */
	onChange?: (value: string) => void;
	/** Name of the menu for screen readers. By default, the text of the button. */
	"aria-label"?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const PANEL = MENU_PANEL;

const isDivider = (item: DropdownItem): item is { divider: true } => "divider" in item;
const isHeading = (item: DropdownItem): item is { heading: ReactNode } => "heading" in item;
const isAccounts = (item: DropdownItem): item is { accounts: true } => "accounts" in item;
const isAction = (item: DropdownItem): item is DropdownAction => "label" in item;

const HEADING = "px-4 pt-1.5 pb-0.5 text-xs font-semibold text-brand-secondary";

/** Marca de radio de una cuenta: círculo vacío, o relleno de marca con punto blanco si es la elegida. */
function RadioMark({ checked }: { checked: boolean }) {
	return (
		<span
			aria-hidden="true"
			className={cx(
				"inline-flex size-4 flex-none items-center justify-center rounded-full",
				checked ? "bg-brand-solid" : "bg-primary shadow-[inset_0_0_0_1px_var(--border-primary)]",
			)}
		>
			{checked ? <span className="size-1.5 rounded-full bg-fg-white" /> : null}
		</span>
	);
}

// Disparadores de las variantes de cuenta con aspecto propio: caja, alto, tamaño del avatar
const ACCOUNT_TRIGGER = {
	"account-avatar": { box: "rounded-full p-0", avatar: "sm", name: false },
	"account-card-xs": {
		box: "h-9 max-w-60 gap-2 rounded-lg border border-primary bg-primary_alt px-2 shadow-[var(--shadow-xs)]",
		avatar: "xs",
		name: true,
	},
	"account-card-sm": {
		box: "h-11 w-42 gap-2 rounded-lg border border-primary bg-primary_alt px-2 shadow-[var(--shadow-xs)]",
		avatar: "sm",
		name: true,
	},
	"account-card-md": {
		box: "h-14 w-60 gap-2 rounded-lg border border-secondary bg-primary_alt p-2",
		avatar: "md",
		name: true,
	},
	"account-breadcrumb": { box: "h-7 gap-2 rounded-md px-0", avatar: "xs", name: true },
} as const;

/** Menú de acciones que se abre desde un botón. La acción destructiva va al final, tras un separador, con `danger`. */
export function Dropdown({
	label,
	trigger,
	triggerLabel,
	triggerVariant = "button",
	variant = "default",
	header,
	footer,
	searchable,
	accounts,
	account: accountProp,
	defaultAccount,
	onAccountChange,
	onAddAccount,
	labels,
	open: openProp,
	defaultOpen = false,
	onOpenChange,
	items,
	value,
	onChange,
	className,
	...rest
}: DropdownProps) {
	const m = useMessages();
	const searchPlaceholder = labels?.searchPlaceholder ?? m.search;
	const emptyLabel = labels?.noResults ?? m.noResults;
	const accountsLabel = labels?.accounts ?? m.switchAccount;
	const addAccountLabel = labels?.addAccount ?? m.addAccount;
	const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
	// Abierto por el usuario: menú modal con el foco dentro, y React Aria lo devuelve al disparador al cerrar.
	// Abierto de inicio (defaultOpen): sin foco ni bloqueo de la página.
	const [byUser, setByUser] = useState(false);
	const [search, setSearch] = useState("");
	const { contains } = useFilter({ sensitivity: "base" });
	const [currentAccount, setCurrentAccount] = useControllable<string | undefined>(
		accountProp,
		defaultAccount ?? accounts?.[0]?.value,
	);
	const inline = open && !byUser;
	const current = accounts?.find((a) => a.value === currentAccount) ?? accounts?.[0];
	const menuLabel =
		rest["aria-label"] ?? (typeof label === "string" ? label : (current?.name ?? m.options));
	// Menú de elección única: solo si hay `value`. Sin él, ni selección ni cambios en las opciones.
	const choosing = value !== undefined;
	const integrations = variant === "integrations";
	const breadcrumb = variant === "account-breadcrumb";

	const chooseAccount = (value: string) => {
		setCurrentAccount(value);
		onAccountChange?.(value);
	};

	const renderAction = (item: DropdownAction, i: number) => (
		<MenuItem
			key={i}
			id={choosing ? (item.value ?? `item-${i}`) : i}
			textValue={item.textValue ?? (typeof item.label === "string" ? item.label : undefined)}
			isDisabled={item.disabled}
			href={choosing ? undefined : item.href}
			target={item.target}
			onAction={() => item.onSelect?.()}
			className={cx(
				menuItemClasses(item.danger),
				item.disabled && "data-disabled:cursor-not-allowed data-disabled:opacity-50",
				item.href && "no-underline",
			)}
		>
			{({ isSelected }) => (
				<MenuItemContent
					// Los logos de integraciones son nodos de 20px dentro de la caja de 16px del icono
					icon={
						integrations && isValidElement(item.icon) ? (
							<span className="flex size-4 flex-none items-center justify-center [&>*]:size-5 [&>*]:shrink-0">
								{item.icon}
							</span>
						) : (
							item.icon
						)
					}
					label={
						item.href && item.target === "_blank" && !choosing ? (
							<>
								{item.label}
								<span className="sr-only"> {m.opensInNewTab}</span>
							</>
						) : (
							item.label
						)
					}
					shortcut={item.shortcut}
					checked={choosing && isSelected}
				/>
			)}
		</MenuItem>
	);

	const accountsSection = accounts?.length ? (
		<MenuSection
			key="accounts"
			aria-label={accountsLabel}
			selectionMode="single"
			disallowEmptySelection
			selectedKeys={current ? [`account:${current.value}`] : []}
			onSelectionChange={(keys) => {
				const [key] = keys === "all" ? [] : keys;
				if (key !== undefined) chooseAccount(String(key).slice("account:".length));
			}}
		>
			<Header className={HEADING}>{accountsLabel}</Header>
			{accounts.map((a) => (
				<MenuItem
					key={a.value}
					id={`account:${a.value}`}
					textValue={a.name}
					className={cx(menuItemClasses(), breadcrumb && "py-2")}
				>
					{({ isSelected }) => (
						<>
							<span aria-hidden="true" className="flex flex-none">
								<Avatar
									size={breadcrumb ? "md" : "xs"}
									src={a.avatar}
									initials={a.initials}
									status={breadcrumb ? undefined : a.status}
									className={cx(!breadcrumb && "-my-1 -ml-1 size-5")}
								/>
							</span>
							<span className="flex min-w-0 flex-1 flex-col">
								<span className="truncate">{a.name}</span>
								{breadcrumb && a.email ? (
									<span className="truncate text-sm font-normal text-tertiary">
										{a.email}
									</span>
								) : null}
							</span>
							<RadioMark checked={isSelected} />
						</>
					)}
				</MenuItem>
			))}
		</MenuSection>
	) : null;
	const addAccountRow =
		accounts?.length && onAddAccount ? (
			<MenuItem
				key="account-add"
				id="account:add"
				textValue={addAccountLabel}
				onAction={onAddAccount}
				className={menuItemClasses()}
			>
				<MenuItemContent icon={Plus} label={addAccountLabel} />
			</MenuItem>
		) : null;

	// La lista se parte en tramos por los títulos: cada título abre un grupo con su nombre para lectores
	const rendered: ReactNode[] = [];
	let group: { heading: ReactNode; key: string; nodes: ReactNode[] } | null = null;
	const flush = () => {
		if (!group) return;
		rendered.push(
			<MenuSection
				key={group.key}
				aria-label={typeof group.heading === "string" ? group.heading : undefined}
			>
				<Header className={HEADING}>{group.heading}</Header>
				{group.nodes}
			</MenuSection>,
		);
		group = null;
	};
	let accountsPlaced = false;
	items.forEach((item, i) => {
		if (isDivider(item)) {
			flush();
			rendered.push(
				<Separator
					// biome-ignore lint/suspicious/noArrayIndexKey: los separadores no tienen otra identidad
					key={`sep-${i}`}
					className="my-1 h-px border-0 bg-[var(--border-secondary)]"
				/>,
			);
		} else if (isHeading(item)) {
			flush();
			group = { heading: item.heading, key: `head-${i}`, nodes: [] };
		} else if (isAccounts(item)) {
			flush();
			accountsPlaced = true;
			rendered.push(accountsSection, addAccountRow);
		} else if (isAction(item)) {
			const node = renderAction(item, i);
			if (group) group.nodes.push(node);
			else rendered.push(node);
		}
	});
	flush();
	if (!accountsPlaced && accountsSection) {
		if (rendered.length > 0) {
			rendered.push(
				<Separator key="sep-accounts" className="my-1 h-px border-0 bg-[var(--border-secondary)]" />,
			);
		}
		rendered.push(accountsSection, addAccountRow);
	}

	const menu = (
		<Menu
			aria-label={menuLabel}
			{...(byUser ? {} : { autoFocus: false })}
			// En línea, fuera de MenuTrigger, nada lo cierra al elegir: se cierra aquí
			onAction={inline ? () => setOpen(false) : undefined}
			{...(searchable
				? {
						renderEmptyState: () => (
							<div className="px-4 py-3 text-sm text-tertiary">{emptyLabel}</div>
						),
					}
				: {})}
			{...(choosing
				? {
						selectionMode: "single" as const,
						disallowEmptySelection: true,
						selectedKeys: [value],
						onSelectionChange: (keys) => {
							const [key] = keys === "all" ? [] : keys;
							if (key !== undefined) onChange?.(String(key));
						},
					}
				: {})}
			className={MENU_LIST}
		>
			{rendered}
		</Menu>
	);

	const panel = (
		<>
			{header ? (
				<div className="mb-1 flex flex-none items-center gap-3 px-4 py-3 shadow-[inset_0_-1px_0_var(--border-secondary)]">
					{header}
				</div>
			) : null}
			{searchable ? (
				<Autocomplete filter={contains} inputValue={search} onInputChange={setSearch}>
					<SearchField
						aria-label={searchPlaceholder}
						autoFocus={byUser}
						className="mb-1 flex flex-none items-center gap-2 px-3 pt-2 pb-3 shadow-[inset_0_-1px_0_var(--border-secondary)]"
					>
						<span className="flex h-9 w-full items-center gap-2 rounded-lg bg-primary pr-2 pl-3 text-fg-quaternary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] focus-within:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)]">
							<SearchLg size={16} />
							<AriaInput
								placeholder={searchPlaceholder}
								className="min-w-0 flex-1 border-0 bg-transparent p-0 font-body text-sm text-primary outline-none pointer-coarse:text-md/5 placeholder:text-placeholder [&::-webkit-search-cancel-button]:hidden"
							/>
						</span>
					</SearchField>
					{menu}
				</Autocomplete>
			) : (
				menu
			)}
			{footer ? (
				<div className="-mb-1 mt-1 flex flex-none items-center justify-between gap-3 px-4 py-3 font-body text-sm text-quaternary shadow-[inset_0_1px_0_var(--border-secondary)]">
					{footer}
				</div>
			) : null}
		</>
	);

	const panelClass = cx(PANEL, integrations && "min-w-54");

	// Disparador: el propio, el de la variante de cuenta o el botón de siempre
	const accountStyle =
		variant in ACCOUNT_TRIGGER ? ACCOUNT_TRIGGER[variant as keyof typeof ACCOUNT_TRIGGER] : null;
	const defaultTrigger = accountStyle ? (
		<button
			aria-label={triggerLabel}
			type="button"
			className={cx(
				"inline-flex shrink-0 cursor-pointer items-center border-0 bg-transparent text-left font-body outline-none focus-visible:shadow-focus-ring",
				accountStyle.box,
			)}
		>
			<span aria-hidden="true" className="flex flex-none">
				<Avatar
					size={accountStyle.avatar}
					src={current?.avatar}
					initials={current?.initials}
					status={current?.status}
				/>
			</span>
			{accountStyle.name ? null : <span className="sr-only">{menuLabel}</span>}
			{accountStyle.name ? (
				variant === "account-card-md" ? (
					<span className="flex min-w-0 flex-1 flex-col leading-5">
						<span className="truncate text-sm font-semibold text-primary">{current?.name}</span>
						<span className="truncate text-sm font-normal text-tertiary">{current?.email}</span>
					</span>
				) : (
					<span className="min-w-0 flex-1 truncate text-sm font-semibold text-secondary">
						{current?.name}
					</span>
				)
			) : null}
			{accountStyle.name ? (
				<DynIcon
					icon={variant === "account-card-md" || breadcrumb ? ChevronSelectorVertical : ChevronDown}
					size={16}
					className="flex-none text-fg-quaternary"
				/>
			) : null}
		</button>
	) : triggerVariant === "link" ? (
		<button
			type="button"
			aria-label={triggerLabel}
			className="inline-flex cursor-pointer items-center gap-1 rounded-sm border-0 bg-transparent p-0 font-body text-sm font-semibold text-secondary outline-none hover:text-secondary_hover focus-visible:shadow-focus-ring"
		>
			{label ?? m.options}
			<ChevronDown size={16} className="text-fg-quaternary" />
		</button>
	) : (
		<Button hierarchy="secondary" iconTrailing={ChevronDown} aria-label={triggerLabel}>
			{label ?? m.options}
		</Button>
	);

	return (
		<div className={cx("relative inline-block", className)}>
			<MenuTrigger
				// Abierto de inicio, el panel va en línea fuera de MenuTrigger y para React Aria está cerrado. Dentro, cada
				// MenuItem recibiría las props del disparador (su id, aria-controls…) y el HTML de servidor repetiría el id
				// del botón en cada opción.
				isOpen={open && byUser}
				onOpenChange={(next) => {
					// Con el menú en línea abierto, el botón lo cierra (MenuTrigger solo abriría el popover)
					if (next && inline) {
						setOpen(false);
						return;
					}
					setByUser(next);
					setOpen(next);
					if (!next) setSearch("");
				}}
			>
				<Pressable>
					{trigger && isValidElement(trigger) ? (trigger as ReactElement) : defaultTrigger}
				</Pressable>
				<Floating placement="bottom start" offset={4} className={cx("z-30", panelClass)}>
					{panel}
				</Floating>
			</MenuTrigger>
			{inline ? (
				// Abierto de inicio (vista previa): el panel va en línea bajo el botón, como en la guía. Un popover
				// flotante se daría la vuelta, se recortaría a la ventana y se cerraría al desplazar la página.
				<div className={cx("absolute top-[calc(100%+4px)] left-0 z-30", panelClass)}>{panel}</div>
			) : null}
		</div>
	);
}
