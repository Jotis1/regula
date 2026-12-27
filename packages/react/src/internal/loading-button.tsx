"use client";

import type { ButtonHTMLAttributes, Ref } from "react";

/**
 * The `<button>` of a `Button` that has the `loading` prop. While it loads it ignores the press, which also stops Enter
 * in a form, but it is not `disabled`: a disabled button drops the focus. It is a client component so that `Button` can
 * still be rendered on the server.
 */
export function LoadingButton({
	loading,
	onClick,
	...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { loading: boolean; ref?: Ref<HTMLButtonElement> }) {
	return (
		<button
			type="button"
			{...rest}
			aria-busy={loading || undefined}
			aria-disabled={loading || rest["aria-disabled"]}
			onClick={(event) => {
				if (loading) {
					event.preventDefault();
					event.stopPropagation();
				} else onClick?.(event);
			}}
		/>
	);
}
