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
	/** Nombre del botón. @default "Copiar" */
	copy: string;
}

export interface CopyValueProps {
	/** El texto que se copia: un IBAN, un concepto, una clave. */
	value: string;
	/** Lo que se ve, si no es el propio `value` (por ejemplo, el IBAN con otro formato). */
	children?: ReactNode;
	/** Textos que trae el componente, para sustituirlos. */
	labels?: Partial<CopyValueLabels>;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/**
 * Un valor con su botón de copiar al lado. Copia con `useCopy`: el icono pasa a un check durante 1,5 s y, si hay un
 * `CopyTooltip` montado, sale su «Copiado» (o su aviso de fallo). Sin él, el resultado se anuncia solo a los lectores de pantalla.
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
