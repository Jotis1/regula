import { encode } from "uqr";
import { cx } from "../internal/cx.js";
import { type IconProp, iconSlot } from "../internal/icon.js";
import { said, say } from "../internal/say.js";

export interface QRCodeProps {
	/** The text or the link the code holds. */
	value: string;
	/** What the code is for: "QR para activar la verificación". It is its accessible name. */
	label: string;
	/**
	 * Side, in px, with its white margin.
	 * @default 160
	 */
	size?: number;
	/** Icon in the centre. The code is made denser so that it still reads. */
	icon?: IconProp;
	/** Texts the component brings, to replace them. */
	labels?: { tooLong?: string };
	/** Extra classes, merged with the component's own. */
	className?: string;
}

/** White modules around the code: with fewer, many readers do not find it. */
const MARGIN = 4;

/**
 * QR code of a text or a link. It is black on white in both themes, because many readers fail with an inverted one, and
 * it is made in the page: the text goes nowhere.
 */
export function QRCode({ value, label, size = 160, icon, labels, className }: QRCodeProps) {
	const box = { width: size, height: size };
	let code: ReturnType<typeof encode>;
	try {
		code = encode(value, { ecc: icon ? "H" : "M", border: 0 });
	} catch {
		// `encode` only fails when the text does not fit in the biggest code
		return (
			<div
				className={cx(
					"box-border inline-flex items-center justify-center overflow-hidden rounded-lg bg-secondary p-3 text-center font-body text-xs text-tertiary",
					className,
				)}
				style={box}
			>
				{said(labels?.tooLong ?? say("qrTooLong"))}
			</div>
		);
	}
	const side = code.size + MARGIN * 2;
	// A fifth of the code at most. Odd, like the code, so that it is centered on whole modules
	const fifth = Math.floor(code.size / 5);
	const hole = icon ? fifth - ((fifth + 1) % 2) : 0;
	const from = (code.size - hole) / 2;
	const covered = (n: number) => n >= from && n < from + hole;
	const path = code.data
		.flatMap((line, y) =>
			line.map((dark, x) =>
				dark && !(hole && covered(x) && covered(y)) ? `M${x + MARGIN} ${y + MARGIN}h1v1h-1z` : "",
			),
		)
		.join("");
	return (
		<span
			role="img"
			aria-label={label}
			className={cx("relative inline-flex overflow-hidden rounded-lg", className)}
			style={box}
		>
			<svg
				viewBox={`0 0 ${side} ${side}`}
				width={size}
				height={size}
				aria-hidden="true"
				shapeRendering="crispEdges"
			>
				<path fill="white" d={`M0 0h${side}v${side}h-${side}z`} />
				<path fill="black" d={path} />
			</svg>
			{icon ? (
				// Black in both themes: the code behind is always white
				<span
					className="absolute inset-0 flex items-center justify-center"
					style={{ color: "black" }}
				>
					{iconSlot(icon, Math.floor((hole / side) * size * 0.9))}
				</span>
			) : null}
		</span>
	);
}
