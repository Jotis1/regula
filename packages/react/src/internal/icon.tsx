import { type ComponentType, isValidElement, type ReactElement, type ReactNode } from "react";

/** The least that is asked of an icon: side in px, class and `aria-hidden`. The ones of `@untitledui/icons` meet it. */
export interface IconComponentProps {
	size?: number;
	className?: string;
	strokeWidth?: number;
	"aria-hidden"?: boolean | "true" | "false";
}

/** An icon as a component (`Plus` from `@untitledui/icons`, a flag, one of your own). */
export type IconComponent = ComponentType<IconComponentProps>;

/**
 * What the icon props accept (`icon`, `iconLeading`…): an icon component or a node that is already painted. A name as a
 * string (`"plus"`) is not valid: it is a type error.
 */
export type IconProp = IconComponent | ReactElement | null | false;

/** A React component, a function or with a wrapper (`forwardRef`, `memo`): what is neither an element nor a text. */
function isComponent(value: unknown): value is IconComponent {
	if (typeof value === "function") return true;
	return typeof value === "object" && value !== null && "$$typeof" in value && !isValidElement(value);
}

/** Renders the icon that an icon prop gets: a component with the size of the place, or a node as it is. */
export function iconSlot(icon: IconProp | undefined, size: number, className?: string): ReactNode {
	if (isComponent(icon)) {
		const Icon = icon;
		return <Icon size={size} className={className} aria-hidden="true" />;
	}
	return (icon as ReactNode) ?? null;
}

/** An icon that is chosen on render (`abierto ? ChevronUp : ChevronDown`). */
export function DynIcon({ icon: Icon, ...props }: IconComponentProps & { icon: IconComponent }) {
	return <Icon {...props} />;
}
