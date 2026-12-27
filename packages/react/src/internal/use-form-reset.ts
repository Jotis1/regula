"use client";

import { useEffect, useRef } from "react";

/**
 * Emptying the form empties the native fields without telling React: here, a field that keeps its own state is told.
 * `native` gives the element whose form it is.
 */
export function useFormReset(
	native: () => { form: HTMLFormElement | null } | null | undefined,
	onReset: () => void,
) {
	const latest = useRef({ native, onReset });
	useEffect(() => {
		latest.current = { native, onReset };
	});
	useEffect(() => {
		const form = latest.current.native()?.form;
		const reset = (e: Event) => {
			if (!e.defaultPrevented) latest.current.onReset();
		};
		form?.addEventListener("reset", reset);
		return () => form?.removeEventListener("reset", reset);
	}, []);
}
