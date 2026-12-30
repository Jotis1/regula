"use client";

import { Check, Copy01 } from "@untitledui/icons";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useCopy } from "../hooks/use-copy.js";
import { copyIsHeard } from "../internal/copy.js";
import { cx } from "../internal/cx.js";
import { ButtonUtility } from "./ButtonUtility.js";
import { useMessages } from "./RegulaMessages.js";

/** The texts that the component brings, to replace or translate them. */
export interface CopyValueLabels {
	/** Name of the button. @default "Copiar" */
	copy: string;
}

export interface CopyValueProps {
	/** The text that is copied: an IBAN, a payment reference, a key. */
	value: string;
	/** What is seen, if it is not the `value` itself (for example, the IBAN in another format). */
	children?: ReactNode;
	/** Texts the component brings, to replace them. */
	labels?: Partial<CopyValueLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * A value with its copy button next to it. It copies with `useCopy`: the icon becomes a check for 1.5 s and, if there
 * is a `CopyTooltip` mounted, its «Copiado» appears (or its failure notice). Without it, the result is announced only
 * to screen readers.
 */
export function CopyValue({ value, children, labels, className }: CopyValueProps) {
	const m = useMessages();
	const copy = useCopy();
	const [copied, setCopied] = useState(false);
	const [notice, setNotice] = useState("");
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
	useEffect(() => () => clearTimeout(timer.current), []);

	return (
		<span
			className={cx(
				"relative inline-flex max-w-full items-center gap-2 font-body text-sm text-primary",
				className,
			)}
		>
			<span className="min-w-0 break-all">{children ?? value}</span>
			<ButtonUtility
				icon={copied ? Check : Copy01}
				label={labels?.copy ?? m.copy}
				hierarchy="tertiary"
				size="xs"
				onClick={async (event) => {
					const ok = await copy(value, event.currentTarget);
					setCopied(ok);
					if (!copyIsHeard()) setNotice(ok ? m.copied : m.copyFailed);
					clearTimeout(timer.current);
					timer.current = setTimeout(() => {
						setCopied(false);
						setNotice("");
					}, 1500);
				}}
			/>
			<span role="status" className="sr-only">
				{notice}
			</span>
		</span>
	);
}
