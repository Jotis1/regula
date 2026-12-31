import { Plus } from "@untitledui/icons";
import { cx } from "../internal/cx.js";
import { Named } from "../internal/said.js";
import { asText, said, say } from "../internal/say.js";
import { Avatar, type AvatarProps, type AvatarSize } from "./Avatar.js";
import { Tooltip } from "./Tooltip.js";

export interface AvatarGroupProps {
	/** Props of each `Avatar`. */
	items: AvatarProps[];
	/** How many show at most. The missing ones are counted in a "+N" at the end. Without it, they all show. */
	max?: number;
	/** Size of all the avatars. By default, `sm`. */
	size?: AvatarProps["size"];
	/** With `onAdd`, a round button with a dashed border and the plus icon goes at the end, 8px from the group. */
	onAdd?: () => void;
	/** The texts that the component brings, to replace or translate them. */
	labels?: {
		/** Accessible name of the add button, and the text of its tooltip. @default "Añadir persona" */
		add?: string;
	};
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// The Figma (Avatar add button, 1102:4864) has xs, sm and md; from lg on the icon keeps growing
const ADD_SIZE: Record<AvatarSize, string> = {
	xs: "size-6",
	sm: "size-8",
	md: "size-10",
	lg: "size-12",
	xl: "size-14",
	"2xl": "size-16",
};
const ADD_ICON: Record<AvatarSize, number> = { xs: 16, sm: 16, md: 20, lg: 20, xl: 24, "2xl": 24 };

// What the initials leave free at their side with two wide letters («MM»), less the ring of the next one
const OVERLAP: Record<AvatarSize, string> = {
	xs: "",
	sm: "[&>*+*]:-ml-0.5",
	md: "[&>*+*]:-ml-1",
	lg: "[&>*+*]:-ml-1.5",
	xl: "[&>*+*]:-ml-2",
	"2xl": "[&>*+*]:-ml-2",
};

/**
 * Overlapping avatars, each with its ring, to show who takes part. The overlap depends on the size, so as not to cover
 * the initials; if they all have a photo, it is 8px.
 */
export function AvatarGroup({ items, max, size = "sm", onAdd, labels, className }: AvatarGroupProps) {
	const rest = max === undefined ? 0 : Math.max(0, items.length - Math.max(0, max));
	const seen = rest
		? [
				...items.slice(0, items.length - rest),
				{ initials: `+${Math.min(rest, 99)}`, alt: asText(say("morePeople", rest)) },
			]
		: items;
	// The last one has nobody over it
	const photos = seen.slice(0, -1).every((item) => item.src);
	const avatars = (
		<span
			className={cx(
				"inline-flex",
				photos ? "[&>*+*]:-ml-2" : OVERLAP[size],
				onAdd ? undefined : className,
			)}
		>
			{seen.map((item, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: the list has no ids and is not reordered
				<Avatar key={i} size={size} ring {...item} />
			))}
		</span>
	);
	if (!onAdd) return avatars;
	const label = labels?.add ?? say("addPerson");
	return (
		<span className={cx("inline-flex items-start gap-2", className)}>
			{avatars}
			<Tooltip title={said(label)}>
				<Named
					as="button"
					type="button"
					aria-label={label}
					onClick={onAdd}
					className={cx(
						"inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full border border-dashed border-primary bg-primary text-fg-quaternary transition-colors duration-100 ease-linear hover:bg-primary_hover hover:text-fg-quaternary_hover focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
						ADD_SIZE[size],
					)}
				>
					<Plus size={ADD_ICON[size]} />
				</Named>
			</Tooltip>
		</span>
	);
}
