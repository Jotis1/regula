"use client";

import { type FormEvent, useState } from "react";
import type { FieldProps } from "./field.js";

/**
 * The error of a field made with React Aria, which silences what the browser says when the form is not sent (nothing
 * chosen in a required field): here it is written like any other error, until the value changes. The error of the app
 * must not go in `isInvalid`: the browser would not send the form until the app took it away.
 */
export function useFieldError(given: FieldProps["error"], value: unknown) {
	const [native, setNative] = useState<{ message: string; value: unknown } | null>(null);
	const message = native && Object.is(native.value, value) ? native.message : undefined;
	return {
		error: given || message,
		/** For a field without `value`, whose change is not seen from here. */
		clearError: () => setNative(null),
		onInvalidCapture: (e: FormEvent) =>
			setNative({ message: (e.target as HTMLInputElement).validationMessage, value }),
	};
}
