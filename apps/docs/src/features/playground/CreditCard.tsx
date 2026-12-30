// CreditCard en el ejemplo interactivo: un fichero por componente para que cada página cargue solo el suyo (design D4).
// The see-through themes have white text: they need a color behind, which is not of the card nor in its code.
import { CreditCard, type CreditCardProps } from "@jotis-me/react";

export function Component(props: CreditCardProps) {
	return (
		<div
			className={`w-fit max-w-full rounded-2xl p-5 ${props.variant?.startsWith("transparent") ? "bg-brand-solid" : ""}`}
		>
			<CreditCard {...props} />
		</div>
	);
}
