import { useEffect } from "react";

/** Calls `onGone` when the element that had the focus is taken away or turned off: the browser says nothing then. */
export function useFocusGone(focused: Element | undefined, onGone: () => void) {
	// After every paint: what is gone may have gone in any of them
	useEffect(() => {
		if (focused && (!focused.isConnected || focused.matches(":disabled"))) onGone();
	});
}
