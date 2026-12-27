"use client";

import { useEffect, useRef } from "react";

/**
 * What to do when the focus leaves a field, to call from its `onBlur`. If a press took the focus, it waits until the
 * press ends: something that appears before would move the button that is being pressed, and the click would be lost.
 */
export function useLeave(done: () => void) {
	const latest = useRef(done);
	useEffect(() => {
		latest.current = done;
	});
	const pressed = useRef(false);
	const waiting = useRef(false);
	useEffect(() => {
		const down = () => {
			pressed.current = true;
		};
		const up = () => {
			pressed.current = false;
			if (waiting.current) latest.current();
			waiting.current = false;
		};
		const on = { capture: true };
		window.addEventListener("mousedown", down, on);
		window.addEventListener("mouseup", up, on);
		// What is dragged ends without a mouseup
		window.addEventListener("dragend", up, on);
		return () => {
			window.removeEventListener("mousedown", down, on);
			window.removeEventListener("mouseup", up, on);
			window.removeEventListener("dragend", up, on);
		};
	}, []);
	return () => {
		if (pressed.current) waiting.current = true;
		else latest.current();
	};
}
