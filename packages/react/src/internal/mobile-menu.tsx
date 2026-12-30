"use client";

// The menu of `HeaderNav` and `SidebarNav` on a narrow screen: one bar and one menu, so that both look the same.
import { Menu01, XClose } from "@untitledui/icons";
import { createContext, type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "../components/Button.js";
import { useMessages } from "../components/RegulaMessages.js";
import { cx } from "./cx.js";
import { Layer } from "./layer.js";
import { useControllable } from "./use-controllable.js";

/** Closes the menu that is around, for a button that opens something else: its focus goes back first. */
export const CloseMobileMenu = createContext<(() => void) | undefined>(undefined);

/** What goes inside the menu: the search field, the rows and, at the bottom, the rest. */
export const MOBILE_BODY = "flex min-h-full flex-col gap-6 bg-primary px-4 py-6 font-body";

export interface MobileMenuProps {
	brand?: ReactNode;
	/** Name of the menu and of the navigation inside. */
	label: string;
	/** Name of the button that opens the menu. */
	openLabel: string;
	closeLabel?: string;
	/** Between the brand and the button, with the menu closed and open. */
	actions?: ReactNode;
	/** The content of the menu. Without it there is no button. */
	children?: ReactNode;
	/** The menu starts open, in its place and without trapping the focus: for previews. */
	inline?: boolean;
	/** Whether it is open, held by the app. */
	open?: boolean;
	onOpenChange?: (open: boolean) => void;
	/** When the bar hides, and with it the menu that `inline` leaves open. */
	className?: string;
	barClassName?: string;
}

interface Place {
	top: number;
	left: number;
	width: number;
}

/** Where the bar is, so that the one of the menu falls exactly on top of it. */
function placeOf(bar: HTMLElement): Place | undefined {
	const { top, left, width } = bar.getBoundingClientRect();
	if (!width) return undefined;
	// Low on the page (a preview) the menu would have no room: it takes the whole screen
	return { top: top > window.innerHeight / 3 ? 0 : Math.max(0, top), left, width };
}

/** The rows, with the one of the current page in view when the menu opens. */
function Scroller({
	label,
	onClick,
	children,
}: {
	label: string;
	onClick: (e: MouseEvent) => void;
	children: ReactNode;
}) {
	const box = useRef<HTMLElement>(null);
	useEffect(() => {
		const el = box.current;
		const row = el?.querySelector("[aria-current=page]");
		if (!el || !row) return;
		const past = row.getBoundingClientRect().bottom - el.getBoundingClientRect().bottom;
		if (past > 0) el.scrollTop += past + el.clientHeight / 2;
	}, []);
	return (
		// biome-ignore lint/a11y/useKeyWithClickEvents: it only hears the links inside, which the keyboard also presses
		<nav
			ref={box}
			aria-label={label}
			onClick={onClick}
			className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
		>
			<div className={MOBILE_BODY}>{children}</div>
		</nav>
	);
}

/**
 * The bar with the brand and the menu button, and its menu: a dialog that covers the screen from the bar down. It has
 * its own bar, in the same place, so the brand and the button do not seem to move.
 */
export function MobileMenu({
	brand,
	label,
	openLabel,
	closeLabel,
	actions,
	children,
	inline,
	open: openProp,
	onOpenChange,
	className,
	barClassName,
}: MobileMenuProps) {
	const m = useMessages();
	const bar = useRef<HTMLDivElement>(null);
	const [open, setOpen] = useControllable(openProp, Boolean(inline), onOpenChange);
	const [place, setPlace] = useState<Place>();

	useEffect(() => {
		if (!open || inline) return;
		// The window grows and the bar gives way to the desktop version: the menu goes with it
		const check = () => {
			if (bar.current && !bar.current.getClientRects().length) setOpen(false);
			else if (bar.current) setPlace(placeOf(bar.current));
		};
		window.addEventListener("resize", check);
		return () => window.removeEventListener("resize", check);
	}, [open, inline, setOpen]);

	const toggle = (e: MouseEvent<HTMLElement>) => {
		// Safari does not focus a button when it is pressed, and the focus comes back to who had it
		e.currentTarget.focus({ preventScroll: true });
		if (!open && bar.current) setPlace(placeOf(bar.current));
		setOpen(!open);
	};
	const closeOnLink = (e: MouseEvent) => {
		if ((e.target as Element).closest("a[href]")) setOpen(false);
	};
	const content = (
		<CloseMobileMenu.Provider value={() => flushSync(() => setOpen(false))}>
			{children}
		</CloseMobileMenu.Provider>
	);
	const row = (cross: boolean) => (
		<>
			<div className="flex min-w-0 items-center gap-2 font-display text-lg font-bold text-primary">
				{brand}
			</div>
			<div className="flex flex-none items-center gap-1">
				{actions}
				{children ? (
					<Button
						hierarchy="tertiary"
						iconOnly={cross ? XClose : Menu01}
						label={cross ? (closeLabel ?? m.closeMenu) : openLabel}
						aria-haspopup={inline ? undefined : "dialog"}
						aria-expanded={open}
						onClick={toggle}
					/>
				) : null}
			</div>
		</>
	);
	const BAR = "flex h-14 shrink-0 items-center justify-between gap-4 px-4 font-body";

	return (
		<>
			<div ref={bar} className={cx(BAR, barClassName, className)}>
				{row(Boolean(inline && open))}
			</div>
			{inline && open ? (
				// biome-ignore lint/a11y/noStaticElementInteractions: it only hears the links inside, which the keyboard also presses
				// biome-ignore lint/a11y/useKeyWithClickEvents: it only hears the links inside, which the keyboard also presses
				<div onClick={closeOnLink} className={cx("min-h-0 flex-1 overflow-y-auto", className)}>
					<div className={MOBILE_BODY}>{content}</div>
				</div>
			) : null}
			{inline ? null : (
				<Layer
					open={open}
					from="menu"
					label={label}
					onClose={() => setOpen(false)}
					overlayClassName="bg-primary"
					overlayStyle={place ? { top: place.top } : undefined}
					panelClassName="flex size-full min-w-0 flex-col bg-primary font-body"
				>
					<div className="shrink-0 shadow-[inset_0_-1px_0_var(--border-secondary)]">
						<div
							className={BAR}
							style={place ? { marginLeft: place.left, width: place.width } : undefined}
						>
							{row(true)}
						</div>
					</div>
					<Scroller label={label} onClick={closeOnLink}>
						{content}
					</Scroller>
				</Layer>
			)}
		</>
	);
}
