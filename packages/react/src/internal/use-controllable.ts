"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Controlled or uncontrolled state, like an `<input>`: if `value` arrives, the parent is in charge;
 * if not, the component keeps its own, starting with `defaultValue`.
 */
export function useControllable<T>(
	value: T | undefined,
	defaultValue: T,
	onChange?: (next: T) => void,
): [T, (next: T) => void] {
	const [inner, setInner] = useState(defaultValue);
	const controlled = useRef(value !== undefined).current;
	const current = controlled ? (value as T) : inner;
	const set = useCallback(
		(next: T) => {
			if (!controlled) setInner(next);
			onChange?.(next);
		},
		[controlled, onChange],
	);
	return [current, set];
}
