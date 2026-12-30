"use client";

import { Check, ChevronRight } from "@untitledui/icons";
import { type KeyboardEvent, type MouseEvent, type ReactNode, useCallback, useRef, useState } from "react";
import {
	Menu,
	MenuItem,
	MenuSection,
	MenuTrigger,
	Pressable,
	Separator,
	SubmenuTrigger,
} from "react-aria-components";
import { cx } from "../internal/cx.js";
import { Floating } from "../internal/floating.js";
import type { IconProp } from "../internal/icon.js";
import { MENU_LIST, MENU_PANEL, MenuItemContent, menuItemClasses } from "../internal/menu-item.js";
import { useMessages } from "./RegulaMessages.js";

/** An action of the menu, or a submenu if it has `items`. */
export interface ContextMenuAction {
	/** Icon shown before the label. */
	icon?: IconProp;
	/** The text of the action. */
	label: ReactNode;
	/** Keyboard shortcut shown on the right (only text; it does not register it). */
	shortcut?: string;
	/** Destructive action. */
	danger?: boolean;
	/** Disables the control. */
	disabled?: boolean;
	/** Called when the action is chosen. */
	onSelect?: () => void;
	/** Text for the keyboard search if `label` is not text. */
	textValue?: string;
	/** With `items`, the option opens a submenu (→ opens it and ← closes it) and `onSelect` is not used. */
	items?: ContextMenuItem[];
}

/** An option of a group with a choice. */
export interface ContextMenuChoice {
	/** Identifies the choice in the menu's value. */
	value: string;
	/** The text of the choice. */
	label: ReactNode;
	/** Disables the control. */
	disabled?: boolean;
	/** Plain text used for type-ahead, when `label` is not text. */
	textValue?: string;
}

/** A group of options with a choice: several with a check, or one with a dot. */
export type ContextMenuSection =
	| {
			/** Name of the group for screen readers. */
			section: string;
			/** Whether several can be chosen at once, or only one. */
			selection: "multiple";
			/** The `value` of what is chosen. */
			value: string[];
			/** Called with what is chosen after each change. */
			onChange: (selected: string[]) => void;
			/** The choices of the group. */
			items: ContextMenuChoice[];
	  }
	| {
			section: string;
			selection: "single";
			value: string;
			onChange: (selected: string) => void;
			items: ContextMenuChoice[];
	  };

/** What goes in the menu: an action, a group of choices or a line between them. */
export type ContextMenuItem = ContextMenuAction | ContextMenuSection | { divider: true };

export interface ContextMenuProps {
	/** The options of the menu: actions, submenus, groups with a choice and dividers. */
	items: ContextMenuItem[];
	/** The area it opens over: whatever has the right click. */
	children: ReactNode;
	/** Name of the menu for screen readers. */
	"aria-label"?: string;
	/** Open from the start, inline and without taking the focus: for previews. */
	defaultOpen?: boolean;
	/** Where the menu of an open preview (`defaultOpen`) appears, from the corner of the area, in px. */
	previewAt?: { x: number; y: number };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const isDivider = (item: ContextMenuItem): item is { divider: true } => "divider" in item;
const isSection = (item: ContextMenuItem): item is ContextMenuSection => "section" in item;

/** El hueco de la izquierda de una opción de elección: un check, un punto, o nada pero con el mismo ancho. */
function Mark({ kind, on }: { kind: "multiple" | "single"; on: boolean }) {
	return (
		<span aria-hidden="true" className="inline-flex size-4 flex-none items-center justify-center">
			{on ? (
				kind === "multiple" ? (
					<Check size={16} className="text-fg-brand-primary!" />
				) : (
					<span className="size-2 rounded-full bg-fg-success-primary" />
				)
			) : null}
		</span>
	);
}

function renderItems(items: ContextMenuItem[]): ReactNode[] {
	return items.map((item, i) => {
		if (isDivider(item))
			return (
				<Separator
					// biome-ignore lint/suspicious/noArrayIndexKey: los separadores no tienen otra identidad
					key={`sep-${i}`}
					className="my-1 h-px border-0 bg-[var(--border-secondary)]"
				/>
			);
		if (isSection(item)) {
			const multiple = item.selection === "multiple";
			const selected = multiple ? item.value : [item.value];
			// React Aria needs ids that no other group of the menu has
			const prefix = `${i}:`;
			return (
				<MenuSection
					// biome-ignore lint/suspicious/noArrayIndexKey: los grupos se identifican por su posición
					key={`section-${i}`}
					aria-label={item.section}
					selectionMode={multiple ? "multiple" : "single"}
					selectedKeys={selected.map((value) => prefix + value)}
					onSelectionChange={(keys) => {
						const next =
							keys === "all"
								? item.items.map((c) => c.value)
								: [...keys].map((key) => String(key).slice(prefix.length));
						if (item.selection === "multiple") item.onChange(next);
						else if (next[0] !== undefined) item.onChange(next[0]);
					}}
				>
					{item.items.map((choice) => (
						<MenuItem
							key={choice.value}
							id={prefix + choice.value}
							isDisabled={choice.disabled}
							textValue={
								choice.textValue ??
								(typeof choice.label === "string" ? choice.label : undefined)
							}
							className={cx(
								menuItemClasses(),
								"data-disabled:cursor-not-allowed data-disabled:opacity-50",
							)}
						>
							{({ isSelected }) => (
								<MenuItemContent
									label={choice.label}
									leading={<Mark kind={item.selection} on={isSelected} />}
								/>
							)}
						</MenuItem>
					))}
				</MenuSection>
			);
		}
		const row = (
			<MenuItem
				// biome-ignore lint/suspicious/noArrayIndexKey: las etiquetas pueden ser nodos o repetirse
				key={i}
				id={i}
				isDisabled={item.disabled}
				textValue={item.textValue ?? (typeof item.label === "string" ? item.label : undefined)}
				onAction={item.items ? undefined : () => item.onSelect?.()}
				className={cx(
					menuItemClasses(item.danger),
					"data-disabled:cursor-not-allowed data-disabled:opacity-50 data-open:bg-primary_hover",
				)}
			>
				<MenuItemContent
					icon={item.icon}
					label={item.label}
					shortcut={item.items ? undefined : item.shortcut}
					trailing={item.items ? <ChevronRight size={16} className="flex-none" /> : null}
				/>
			</MenuItem>
		);
		if (!item.items) return row;
		return (
			// biome-ignore lint/suspicious/noArrayIndexKey: los submenús se identifican por su posición
			<SubmenuTrigger key={`sub-${i}`}>
				{row}
				<Floating placement="end top" offset={-4} className={cx("z-30", MENU_PANEL)}>
					<Menu
						aria-label={typeof item.label === "string" ? item.label : item.textValue}
						className={MENU_LIST}
					>
						{renderItems(item.items)}
					</Menu>
				</Floating>
			</SubmenuTrigger>
		);
	});
}

/**
 * Menú que se abre con el botón derecho sobre una zona (en el punto del puntero) o, con teclado, con Mayús+F10 o la
 * tecla de menú. Cancela el menú del navegador. Con acciones, atajos, iconos, grupos con elección, separadores y submenús.
 */
export function ContextMenu({
	items,
	children,
	"aria-label": ariaLabel,
	defaultOpen = false,
	previewAt = { x: 24, y: 24 },
	className,
}: ContextMenuProps) {
	const m = useMessages();
	const [open, setOpen] = useState(defaultOpen);
	// Abierto por el usuario: popover con el foco dentro. Abierto de inicio: en línea, sin tomar el foco.
	const [byUser, setByUser] = useState(false);
	const [point, setPoint] = useState({ x: 0, y: 0 });
	const area = useRef<HTMLDivElement>(null);
	const inline = open && !byUser;
	const label = ariaLabel ?? m.options;

	const openAt = useCallback((x: number, y: number) => {
		setPoint({ x, y });
		setByUser(true);
		setOpen(true);
	}, []);

	const onContextMenu = (e: MouseEvent<HTMLDivElement>) => {
		// El menú del navegador no sale; el del componente, en el punto del puntero
		e.preventDefault();
		// El foco vuelve aquí al cerrar
		area.current?.focus({ preventScroll: true });
		openAt(e.clientX, e.clientY);
	};
	const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		if (!((e.shiftKey && e.key === "F10") || e.key === "ContextMenu")) return;
		e.preventDefault();
		// Con teclado, bajo el elemento que tiene el foco, o en la esquina de la zona
		const active = document.activeElement;
		const target =
			active && active !== area.current && area.current?.contains(active) ? active : area.current;
		const r = target?.getBoundingClientRect();
		openAt(r?.left ?? 0, (r?.bottom ?? 0) - (target === area.current ? (r?.height ?? 0) : 0));
	};

	const menu = (
		<Menu
			aria-label={label}
			{...(byUser ? { autoFocus: "first" as const } : { autoFocus: false })}
			onAction={inline ? () => setOpen(false) : undefined}
			className={MENU_LIST}
		>
			{renderItems(items)}
		</Menu>
	);

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: la zona solo escucha el botón derecho y la tecla de menú; sus hijos son los controles
		<div
			ref={area}
			tabIndex={-1}
			onContextMenu={onContextMenu}
			onKeyDown={onKeyDown}
			className={cx("relative outline-none", className)}
		>
			{children}
			<MenuTrigger
				// Abierto de inicio, el panel va en línea y para React Aria está cerrado
				isOpen={open && byUser}
				onOpenChange={(next) => {
					setByUser(next);
					setOpen(next);
				}}
			>
				<Pressable>
					<button
						type="button"
						// React Aria nombra el menú con su disparador (`aria-labelledby`): el invisible lleva el nombre del menú
						aria-label={label}
						aria-hidden="true"
						tabIndex={-1}
						className="pointer-events-none fixed size-0"
						style={{ left: point.x, top: point.y }}
					/>
				</Pressable>
				<Floating placement="bottom start" offset={0} className={cx("z-30", MENU_PANEL)}>
					{menu}
				</Floating>
			</MenuTrigger>
			{inline ? (
				// Vista previa abierta: el panel va en línea desde `previewAt`, sin foco ni capa
				<div
					className={cx("absolute z-30", MENU_PANEL)}
					style={{ left: previewAt.x, top: previewAt.y }}
				>
					{menu}
				</div>
			) : null}
		</div>
	);
}
