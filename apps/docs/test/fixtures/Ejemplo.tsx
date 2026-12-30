// Component only to test the component page template. It is not published.
import type { ReactNode } from "react";

export interface EjemploProps {
	/** Jerarquía visual del ejemplo. */
	hierarchy?: "primary" | "secondary";
	/** Size in px. */
	size?: number;
	/** Required text. */
	label: string;
	children?: ReactNode;
}

/** Example component with two variants. */
export function Ejemplo({ hierarchy = "primary", size = 40, label, children }: EjemploProps) {
	return (
		<button type="button" data-hierarchy={hierarchy} style={{ height: size }}>
			{label}
			{children}
		</button>
	);
}
