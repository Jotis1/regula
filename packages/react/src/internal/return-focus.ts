"use client";

import { type RefObject, useEffect, useRef } from "react";

/**
 * Returns the focus to whoever opened the layer as soon as it starts to close. React Aria does it on unmount, when the
 * exit ends: by then, the person may already be doing something else.
 */
export function useReturnFocus(panel: RefObject<HTMLElement | null>, open: boolean) {
	const opener = useRef<Element | null>(null);
	const wasOpen = useRef(false);
	if (open !== wasOpen.current) {
		wasOpen.current = open;
		// Read while rendering: afterwards, the focus is already inside the layer
		if (open && typeof document !== "undefined") opener.current = document.activeElement;
	}
	useEffect(() => {
		if (open || !panel.current?.contains(document.activeElement)) return;
		const to = opener.current as HTMLElement | null;
		// Safari does not focus a button pressed with the mouse: there is nobody to go back to, and the focus is dropped
		if (!to || to === document.body) (document.activeElement as HTMLElement).blur();
		// If whoever opened it is gone (an option of a menu), React Aria looks for somebody to give it back to
		else if (to.isConnected) to.focus?.({ preventScroll: true });
	}, [open, panel]);
}
