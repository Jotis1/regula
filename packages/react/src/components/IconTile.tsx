import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { Link } from "../internal/link.js";

export type IconTileSize = 16 | 20 | 24;

export interface IconTileProps {
	/** The icon: a component from `@untitledui/icons` or a node that is already painted. */
	icon: IconProp;
	/**
	 * The name, visible under the icon. If it does not fit it is cut with an ellipsis, but it goes in full in `title`
	 * and in the accessible name.
	 */
	label: string;
	/**
	 * Selected: a 2px `border-brand` edge and a `bg-brand-primary_alt` background. As a button it is announced with
	 * `aria-pressed`; as a link, with `aria-current`.
	 */
	selected?: boolean;
	/** Called when it is pressed. Without `href`, the tile is a button. */
	onSelect?: () => void;
	/** If there is one, the tile is a link to this address. */
	href?: string;
	/**
	 * Side of the icon preview, in px.
	 * @default 24
	 */
	size?: IconTileSize;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

const TILE =
	"flex min-h-[84px] w-full min-w-0 flex-col items-center justify-center gap-2 rounded-lg px-2 py-3 text-center text-secondary no-underline outline-none transition-shadow duration-100 hover:bg-primary_hover";
const EDGE =
	"shadow-[inset_0_0_0_1px_var(--border-secondary)] focus-visible:shadow-[inset_0_0_0_1px_var(--border-secondary),var(--focus-ring-shadow)]";
const EDGE_SELECTED =
	"bg-brand-primary_alt shadow-[inset_0_0_0_2px_var(--border-brand)] focus-visible:shadow-[inset_0_0_0_2px_var(--border-brand),var(--focus-ring-shadow)]";

/**
 * Baldosa con un icono y su nombre, para rejillas de iconos que se eligen. Es un botón (o un enlace con `href`).
 * El elegido se distingue por un filo más grueso, no solo por el color.
 */
export function IconTile({ icon, label, selected, onSelect, href, size = 24, className }: IconTileProps) {
	const classes = cx(TILE, selected ? EDGE_SELECTED : EDGE, className);
	const content = (
		<>
			<span
				className="flex shrink-0 items-center justify-center text-fg-secondary"
				style={{ height: size }}
			>
				{iconSlot(icon, size)}
			</span>
			<span className="block w-full truncate text-xs font-medium">{label}</span>
		</>
	);
	if (href !== undefined) {
		return (
			<Link href={href} title={label} aria-current={selected ? "true" : undefined} className={classes}>
				{content}
			</Link>
		);
	}
	return (
		<button
			type="button"
			title={label}
			aria-pressed={selected ?? (onSelect ? false : undefined)}
			onClick={onSelect}
			className={classes}
		>
			{content}
		</button>
	);
}
