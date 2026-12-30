import { Check } from "@untitledui/icons";
import type { ReactNode } from "react";
import { Keyboard, Text } from "react-aria-components";
import { Kbd } from "../components/Kbd.js";
import { cx } from "./cx.js";
import { type IconProp, iconSlot } from "./icon.js";
import { RAISED } from "./raised.js";

/** Panel of an options menu (`Dropdown`, `ContextMenu`): `bg-primary_alt`, `radius-xl` (the options have 6 and are 6 from the edge: LAY-006), `shadow-lg` and `border-secondary_alt` edge. */
export const MENU_PANEL = `${RAISED} flex min-w-60 flex-col rounded-xl py-1 font-body shadow-[var(--shadow-lg),inset_0_0_0_1px_var(--border-secondary_alt)] outline-none`;

/** The list of a menu: React Aria gives the panel the height that fits on the screen, and this is what scrolls. */
export const MENU_LIST = "min-h-0 overflow-y-auto outline-none";

/** Classes of a menu option: 14px medium, `bg-primary_hover` with the mouse or the keyboard, and the icons in `fg-quaternary`. */
export const menuItemClasses = (danger?: boolean) =>
	cx(
		"mx-1.5 my-px flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-[9px] text-sm font-medium outline-none data-focused:bg-primary_hover",
		danger
			? "text-error-primary [&_svg]:text-fg-error-secondary"
			: "text-secondary data-focused:text-secondary_hover [&_svg]:text-fg-quaternary",
	);

interface MenuItemContentProps {
	icon?: IconProp;
	label: ReactNode;
	shortcut?: string;
	/** Check of the chosen option on the right (single choice menu of `Dropdown`). */
	checked?: boolean;
	/** Something on the right after the label, such as the chevron of a submenu. */
	trailing?: ReactNode;
	/** Something on the left of everything, such as the mark of a choice option. */
	leading?: ReactNode;
}

/**
 * The inside of an option: icon, label with its shortcut and, if it applies, the check. Label, description and shortcut
 * go in their React Aria slots: that way `aria-labelledby` and `aria-describedby` of the option point to something in
 * the server HTML too. The shortcut goes inside the label, so that the accessible name is everything that is seen;
 * description and keyboard stay empty.
 */
export function MenuItemContent({ icon, label, shortcut, checked, trailing, leading }: MenuItemContentProps) {
	return (
		<>
			{leading}
			{icon ? iconSlot(icon, 16) : null}
			<Text slot="label" className="flex min-w-0 flex-1 items-center gap-2">
				{label}
				{shortcut ? <Kbd className="ml-auto">{shortcut}</Kbd> : null}
			</Text>
			<Text slot="description" className="hidden" />
			<Keyboard className="hidden" />
			{/* The check of the chosen option: decorative, aria-checked already says the state. The `!` is so that the
			   icon color of the option (`[&_svg]:text-fg-quaternary`) does not override it */}
			{checked ? <Check size={16} className="flex-none text-fg-brand-primary!" /> : null}
			{trailing}
		</>
	);
}
