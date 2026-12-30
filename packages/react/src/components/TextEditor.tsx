"use client";

import {
	AlignCenter,
	AlignLeft,
	AlignRight,
	Bold01,
	Dotpoints01,
	Image01,
	Italic01,
	Link01,
	Stars02,
	Type01,
	Underline01,
} from "@untitledui/icons";
import {
	type ClipboardEvent,
	type DragEvent,
	type MouseEvent,
	type ReactNode,
	useEffect,
	useId,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { Button as AriaButton, Dialog, DialogTrigger, Toolbar } from "react-aria-components";
import { AddressPanel } from "../internal/address-panel.js";
import { cleanHtml } from "../internal/clean-html.js";
import { cx } from "../internal/cx.js";
import { Floating } from "../internal/floating.js";
import { DynIcon, type IconComponent } from "../internal/icon.js";
import { OptionSelect, type SelectOption } from "../internal/option-select.js";
import { RAISED } from "../internal/raised.js";
import { useMessages } from "./RegulaMessages.js";
import { ToggleButton } from "./ToggleButton.js";
import { Tooltip } from "./Tooltip.js";

/** The texts that the component brings, to replace or translate them. */
export interface TextEditorLabels {
	/** Accessible name of the toolbar. */
	toolbar: string;
	/** Accessible name of the bold button. */
	bold: string;
	/** Accessible name of the italic button. */
	italic: string;
	/** Accessible name of the underline button. */
	underline: string;
	/** Accessible name of the bulleted list button. */
	list: string;
	/** Accessible name of the link button. */
	link: string;
	/** Label of the address of a link. */
	linkPrompt: string;
	/** Label of the text of a link, asked when nothing is selected. */
	linkText: string;
	/** Text of the button that takes a link away. */
	removeLink: string;
	/** Accessible name of the align left button. */
	alignLeft: string;
	/** Accessible name of the align centre button. */
	alignCenter: string;
	/** Accessible name of the align right button. */
	alignRight: string;
	/** Text of the counter: `n` characters are left. */
	charactersLeft: (n: number) => string;
	/** Text of the counter when the text goes past `maxLength` by `n` characters. */
	charactersOver: (n: number) => string;
	/** Accessible name of the image button. */
	image: string;
	/** Label of the address of an image. */
	imagePrompt: string;
	/** Label of the description of an image, kept in `alt`. */
	imageAlt: string;
	/** Hint of the description of an image. */
	imageAltHint: string;
	/** Error of an address that cannot be used. */
	addressInvalid: string;
	/** Text of the button that puts the link or the image. */
	apply: string;
	/** Accessible name of the generate button. */
	generate: string;
	/** Accessible name of the text colour button and its panel. */
	textColor: string;
	/** Name of the field for a custom colour. */
	customColor: string;
	/** Accessible name of the font selector. */
	font: string;
	/** Accessible name of the font size selector. */
	fontSize: string;
}

/** Toolbar: `simple` and `advanced` go above the area; `floating` comes out over the selected text. */
export type TextEditorToolbar = "simple" | "advanced" | "floating";

export interface TextEditorProps {
	/** Visible label above the toolbar. */
	label?: ReactNode;
	/**
	 * Initial HTML, painted as it comes: only trusted HTML. If a user wrote it (a public form, a comment), clean it
	 * before you pass it (with DOMPurify or another), or an `<img onerror>` runs when the editor opens.
	 */
	defaultValue?: string;
	/** Gets the HTML on every change, or `""` if nothing is left. Clean it before you save it. */
	onChange?: (html: string) => void;
	/**
	 * Text of the empty editor.
	 * @default "Escribe aquí…"
	 */
	placeholder?: string;
	/** Shows the characters that are left, or the ones over the limit, in place of `hint`. It does not cut the text. */
	maxLength?: number;
	/** Hint below the area, if there is no `maxLength`. */
	hint?: ReactNode;
	/** Minimum height of the area in px. @default 160 */
	minHeight?: number;
	/**
	 * Toolbar from the Figma file, in place of the usual one, which is what you get without `toolbar`:
	 * - `simple`: bold, italic, underline, colour, alignment and list.
	 * - `advanced`: all of that plus font and font size, link and image (and `generate` with `onGenerate`).
	 * - `floating`: a toolbar over the selected text, with the buttons of `simple` in `sm` and those of `advanced` in
	 *   `md`. Escape closes it.
	 */
	toolbar?: TextEditorToolbar;
	/**
	 * `sm`: area with 16px of padding and 14px text. `md`: 20px and 16px.
	 * @default "md"
	 */
	size?: "sm" | "md";
	/**
	 * Button to generate text, in the `advanced` toolbar and in the floating `md` one. Without it, it is not painted.
	 */
	onGenerate?: () => void;
	/** Disables the control. */
	disabled?: boolean;
	/** Replaceable texts. */
	labels?: Partial<TextEditorLabels>;
	/** Id of the control, for a `<label htmlFor>` to point at it. */
	id?: string;
	/** Extra classes, merged with the component's own. */
	className?: string;
}

// The colors of the Figma picker, to choose with one click
const TEXT_COLORS = [
	"#18181b",
	"#27272a",
	"#3f3f46",
	"#52525c",
	"#71717b",
	"#9f9fa9",
	"#d4d4d8",
	"#ffffff",
	"#16a34a",
	"#2563eb",
	"#4f46e5",
	"#9333ea",
	"#c026d3",
	"#db2777",
	"#dc2626",
	"#ea580c",
];
const HEX = /^#?([0-9a-f]{6})$/i;

// execCommand("fontSize") only accepts 1 to 7
const FONTS: SelectOption[] = [
	{ value: "Inter, sans-serif", label: "Inter" },
	{ value: "Georgia, serif", label: "Georgia" },
	{ value: "ui-monospace, monospace", label: "Mono" },
];
const SIZES: SelectOption[] = [
	{ value: "2", label: "13px" },
	{ value: "3", label: "16px" },
	{ value: "4", label: "18px" },
	{ value: "5", label: "24px" },
	{ value: "6", label: "32px" },
];

type Item =
	"bold" | "italic" | "underline" | "list" | "link" | "image" | "generate" | "left" | "center" | "color";
const SIMPLE: Item[][] = [["bold", "italic", "underline"], ["color"], ["left", "center", "list"]];
const ADVANCED: Item[][] = [...SIMPLE, ["link", "image"], ["generate"]];

type Command =
	| "bold"
	| "italic"
	| "underline"
	| "insertUnorderedList"
	| "justifyLeft"
	| "justifyCenter"
	| "justifyRight";
const COMMANDS: Command[] = [
	"bold",
	"italic",
	"underline",
	"insertUnorderedList",
	"justifyLeft",
	"justifyCenter",
	"justifyRight",
];

const BUTTON =
	"inline-flex size-8 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent text-editor-icon-fg transition-colors duration-100 hover:bg-primary_hover hover:text-editor-icon-fg_active focus-visible:shadow-focus-ring focus-visible:outline-none disabled:cursor-not-allowed";

const SEPARATOR = "mx-1.5 h-5 w-px bg-[var(--border-secondary)]";
const HAIRLINE = "shadow-[inset_0_0_0_1px_var(--border-secondary_alt)]";

/** Simple rich text editor on top of the browser's native editing mode. */
export function TextEditor({
	label,
	defaultValue,
	onChange,
	placeholder: placeholderProp,
	maxLength,
	hint,
	minHeight,
	toolbar,
	size = "md",
	onGenerate,
	disabled,
	labels,
	id: givenId,
	className,
}: TextEditorProps) {
	const m = useMessages();
	const placeholder = placeholderProp ?? m.writeHere;
	const t: TextEditorLabels = {
		toolbar: m.formatting,
		bold: m.bold,
		italic: m.italic,
		underline: m.underline,
		list: m.list,
		link: m.link,
		linkPrompt: m.linkPrompt,
		linkText: m.linkText,
		removeLink: m.removeLink,
		alignLeft: m.alignLeft,
		alignCenter: m.alignCenter,
		alignRight: m.alignRight,
		charactersLeft: m.charactersLeft,
		charactersOver: m.charactersOver,
		image: m.image,
		imagePrompt: m.imagePrompt,
		imageAlt: m.imageAlt,
		imageAltHint: m.imageAltHint,
		addressInvalid: m.addressInvalid,
		apply: m.apply,
		generate: m.generate,
		textColor: m.textColor,
		customColor: m.customColor,
		font: m.font,
		fontSize: m.fontSize,
		...labels,
	};
	const autoId = useId();
	const id = givenId ?? autoId;
	const root = useRef<HTMLDivElement>(null);
	const floatBar = useRef<HTMLDivElement>(null);
	const area = useRef<HTMLDivElement>(null);
	// The initial HTML is rendered once (on the server too); after that the browser manages it
	const [initial] = useState(() => ({ __html: defaultValue ?? "" }));
	const [active, setActive] = useState<Partial<Record<Command, boolean>>>({});
	const [count, setCount] = useState(() => textLength(defaultValue ?? ""));
	const [empty, setEmpty] = useState(() => count === 0 && !HAS_CONTENT.test(defaultValue ?? ""));
	// With none chosen, the swatch is the text color of the theme (in dark, light)
	const [textColor, setTextColor] = useState<string | null>(null);
	// Floating bar: where it is (relative to the editor) or null if it is not visible
	const [float, setFloat] = useState<{ x: number; y: number } | null>(null);
	const dismissed = useRef(false);
	const holding = useRef(false);
	// A drag that starts in the text moves it: the browser takes care of it
	const ownDrag = useRef(false);
	// The selection of the area, saved when the focus leaves to a menu or a picker
	const saved = useRef<Range | null>(null);
	const floating = toolbar === "floating";
	const full = toolbar === "advanced" || (floating && size === "md");
	const [inLink, setInLink] = useState(false);
	// The panel of the link or of the image. What it asks stays while it goes away
	const [asking, setAsking] = useState(false);
	const [ask, setAsk] = useState<{ image: boolean; link: HTMLAnchorElement | null; selected: boolean }>();
	const anchor = useRef<HTMLElement | null>(null);
	const linkButton = useRef<HTMLButtonElement>(null);
	/** The link where the cursor is, or the one selected whole: the browser can put the ends just outside it. */
	const linkAt = () => {
		const range = saved.current;
		const links = [...(area.current?.querySelectorAll("a") ?? [])];
		return (
			(range &&
				links.find(
					(a) =>
						a.contains(range.startContainer) ||
						(!range.collapsed && range.intersectsNode(a) && range.toString() === a.textContent),
				)) ??
			null
		);
	};
	const openPanel = (image: boolean, from: HTMLElement | null) => {
		save();
		const link = image ? null : linkAt();
		setAsk({ image, link, selected: !!saved.current && !saved.current.collapsed });
		anchor.current = from;
		holding.current = true;
		setAsking(true);
	};
	const closePanel = (apply?: () => void) => {
		setAsking(false);
		afterMenu(() => {
			holding.current = false;
			apply?.();
		}, !!apply);
	};
	/** The whole link, to change it or to take it away without selecting it. */
	const selectLink = () => {
		if (ask?.link) window.getSelection()?.selectAllChildren(ask.link);
	};
	const putAddress = (url: string, extra: string) =>
		closePanel(() => {
			if (!ask?.image && (ask?.link || ask?.selected)) {
				selectLink();
				// Without this, Firefox puts the new link inside the old one
				if (ask.link) exec("unlink");
				exec("createLink", url);
				return;
			}
			const el = document.createElement(ask?.image ? "img" : "a");
			el.setAttribute(ask?.image ? "src" : "href", url);
			if (ask?.image) el.setAttribute("alt", extra);
			else el.textContent = extra || url;
			exec("insertHTML", el.outerHTML);
		});

	const refresh = () => {
		const next: Partial<Record<Command, boolean>> = {};
		for (const c of COMMANDS) {
			try {
				next[c] = document.queryCommandState?.(c) ?? false;
			} catch {
				next[c] = false;
			}
		}
		setActive(next);
		save();
		setInLink(!!linkAt());
		measure();
	};
	/** Whether there is nothing to see. The browser leaves a `<br>` where the last text was. */
	const measure = () => {
		const length = visibleLength(area.current);
		const none = length === 0 && !HAS_CONTENT.test(area.current?.innerHTML ?? "");
		setCount(length);
		setEmpty(none);
		return none;
	};
	const changed = () => {
		refresh();
		if (area.current) onChange?.(measure() ? "" : area.current.innerHTML);
	};
	/** Puts what comes from outside with only the format of the editor. As one more edit, so undo takes it away. */
	const insert = (e: ClipboardEvent | DragEvent, data: DataTransfer) => {
		// Plain text is safe as the browser puts it. A file, such as a screenshot, would go whole inside the HTML
		if (!data.types.includes("text/html")) {
			if (data.files.length) e.preventDefault();
			return;
		}
		e.preventDefault();
		const html = data.getData("text/html");
		const text = data.getData("text/plain");
		return () => {
			const clean = cleanHtml(html, full);
			if (clean) exec("insertHTML", clean);
			// A browser can say that there is HTML and not give it
			else if (!html && text) exec("insertText", text);
		};
	};
	const drop = (e: DragEvent) => {
		if (ownDrag.current) return;
		const put = insert(e, e.dataTransfer);
		if (!put) return;
		const at = document.caretPositionFromPoint?.(e.clientX, e.clientY);
		// Safari before 26.2 only has the old name
		const range = at ? null : document.caretRangeFromPoint?.(e.clientX, e.clientY);
		area.current?.focus();
		window
			.getSelection()
			?.collapse(
				at?.offsetNode ?? range?.startContainer ?? area.current,
				at?.offset ?? range?.startOffset,
			);
		put();
	};
	const save = () => {
		// While a panel is open, and until the selection is back, the one of the area is not the person's
		if (holding.current) return;
		const sel = window.getSelection();
		if (sel?.rangeCount && area.current?.contains(sel.anchorNode))
			saved.current = sel.getRangeAt(0).cloneRange();
	};
	const restore = () => {
		area.current?.focus();
		const range = saved.current;
		const sel = window.getSelection();
		if (range && sel) {
			sel.removeAllRanges();
			sel.addRange(range);
		}
	};
	const exec = (command: string, value?: string) => {
		try {
			document.execCommand?.(command, false, value);
		} catch {
			// Without editing mode (environments without a full DOM): it does nothing
		}
	};
	const run = (command: string, value?: string, fromMenu?: boolean) => {
		if (fromMenu) restore();
		else area.current?.focus();
		exec(command, value);
		changed();
	};
	// With a menu open, React Aria leaves the rest of the page inert and the selection cannot be in the area: it is
	// recovered when the menu has closed and given the focus back, and then the format is applied.
	const afterMenu = (apply?: () => void, changes = !!apply) => {
		requestAnimationFrame(() =>
			requestAnimationFrame(() => {
				restore();
				apply?.();
				if (!changes) return;
				save();
				changed();
			}),
		);
	};
	const colorText = (color: string) => {
		setTextColor(color);
		afterMenu(() => {
			// With inline styles (a span with color) and not with <font color>
			exec("styleWithCSS", "true");
			exec("foreColor", color);
		});
	};
	// biome-ignore lint/correctness/useExhaustiveDependencies: only once, to count what the server could not
	useEffect(() => {
		measure();
	}, []);

	// Saves the selection of the area and, with the floating bar, follows it
	// biome-ignore lint/correctness/useExhaustiveDependencies: refresh and save only read the DOM and set state or refs; there is no need to reattach the listener on every render
	useEffect(() => {
		const onSelect = () => {
			// Always the last selection of the area: the font and color pickers recover it when they close
			save();
			if (!floating) return;
			const sel = document.getSelection();
			const el = area.current;
			const inside =
				sel &&
				el &&
				sel.rangeCount > 0 &&
				!sel.isCollapsed &&
				el.contains(sel.anchorNode) &&
				el.contains(sel.focusNode);
			if (!inside) {
				if (!holding.current) {
					dismissed.current = false;
					setFloat(null);
				}
				return;
			}
			if (dismissed.current) return;
			const rect = sel.getRangeAt(0).getBoundingClientRect?.();
			const box = root.current?.getBoundingClientRect();
			setFloat({
				x: rect && box ? rect.left + rect.width / 2 - box.left : 0,
				y: rect && box ? rect.top - box.top : 0,
			});
			refresh();
		};
		document.addEventListener("selectionchange", onSelect);
		return () => document.removeEventListener("selectionchange", onSelect);
	}, [floating]);

	// The floating bar, centered on the selection but without going past the sides of the editor
	useLayoutEffect(() => {
		const el = floatBar.current;
		const host = root.current;
		if (!el || !host || !float) return;
		const half = el.offsetWidth / 2;
		el.style.left = `${Math.max(half, Math.min(float.x, host.clientWidth - half))}px`;
	}, [float]);

	const tooltips = toolbar !== undefined;
	const button = (
		command: Command | "createLink" | "insertImage" | "generate",
		icon: IconComponent,
		name: string,
	) => {
		const toggles = command !== "createLink" && command !== "insertImage" && command !== "generate";
		// With toolbar, the tooltip of React Aria; without it, the usual native title
		const title = tooltips ? undefined : name;
		// Without losing the selection of the area on press
		const keepSelection = (e: MouseEvent) => e.preventDefault();
		const control = toggles ? (
			<ToggleButton
				hierarchy="tertiary"
				iconOnly={icon}
				label={name}
				title={title}
				selected={!!active[command]}
				onChange={() => run(command)}
				disabled={disabled}
				onMouseDown={keepSelection}
				className={cx(
					BUTTON,
					"disabled:opacity-100 [&_svg]:text-current aria-pressed:bg-primary_hover aria-pressed:text-editor-icon-fg_active aria-pressed:[&_svg]:text-current enabled:hover:text-editor-icon-fg_active enabled:hover:aria-pressed:bg-primary_hover",
				)}
			/>
		) : (
			<button
				ref={command === "createLink" ? linkButton : undefined}
				type="button"
				aria-haspopup={command === "generate" ? undefined : "dialog"}
				aria-pressed={command === "createLink" ? inLink : undefined}
				aria-label={name}
				title={title}
				disabled={disabled}
				onMouseDown={keepSelection}
				onClick={(e) =>
					command === "generate"
						? onGenerate?.()
						: openPanel(command === "insertImage", e.currentTarget)
				}
				className={cx(
					BUTTON,
					"aria-pressed:bg-primary_hover aria-pressed:text-editor-icon-fg_active",
				)}
			>
				<DynIcon icon={icon} size={20} />
			</button>
		);
		return tooltips ? <Tooltip title={name}>{control}</Tooltip> : control;
	};
	const colorButton = (
		<DialogTrigger
			onOpenChange={(open) => {
				if (open) save();
				holding.current = open;
				if (!open) afterMenu();
			}}
		>
			<Tooltip title={t.textColor}>
				<AriaButton
					aria-label={t.textColor}
					isDisabled={disabled}
					onPressStart={save}
					className={cx(BUTTON, "data-[pressed]:bg-primary_hover")}
				>
					<span
						aria-hidden="true"
						className={cx("size-4 rounded-full", HAIRLINE, !textColor && "bg-fg-primary")}
						style={textColor ? { backgroundColor: textColor } : undefined}
					/>
				</AriaButton>
			</Tooltip>
			<Floating
				placement="bottom start"
				offset={8}
				className={cx(RAISED, "z-30 w-52 rounded-xl p-3 shadow-[var(--shadow-xl)]")}
			>
				<Dialog aria-label={t.textColor} className="flex flex-col gap-3 outline-none">
					{({ close }) => (
						<>
							<div className="flex flex-wrap gap-2">
								{TEXT_COLORS.map((c) => (
									<AriaButton
										key={c}
										aria-label={c}
										onPress={() => {
											colorText(c);
											close();
										}}
										className={cx(
											"size-4 cursor-pointer rounded-full border-0 p-0 outline-none data-[focus-visible]:shadow-focus-ring",
											HAIRLINE,
										)}
										style={{ backgroundColor: c }}
									/>
								))}
							</div>
							<label className="flex items-center gap-3 text-sm font-semibold text-primary">
								{t.customColor}
								<input
									aria-label={t.customColor}
									defaultValue={textColor?.slice(1).toUpperCase() ?? ""}
									maxLength={7}
									onKeyDown={(e) => {
										if (e.key !== "Enter") return;
										e.preventDefault();
										const hex = HEX.exec(e.currentTarget.value.trim());
										if (!hex) return;
										colorText(`#${hex[1]}`);
										close();
									}}
									className="min-w-0 flex-1 rounded-md border-0 bg-primary px-3 py-2 text-sm pointer-coarse:text-md/5 font-normal text-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] outline-none focus:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)]"
								/>
							</label>
						</>
					)}
				</Dialog>
			</Floating>
		</DialogTrigger>
	);
	const item = (name: Item) => {
		switch (name) {
			case "bold":
				return button("bold", Bold01, t.bold);
			case "italic":
				return button("italic", Italic01, t.italic);
			case "underline":
				return button("underline", Underline01, t.underline);
			case "list":
				return button("insertUnorderedList", Dotpoints01, t.list);
			case "link":
				return button("createLink", Link01, t.link);
			case "image":
				return button("insertImage", Image01, t.image);
			case "generate":
				return button("generate", Stars02, t.generate);
			case "left":
				return button("justifyLeft", AlignLeft, t.alignLeft);
			case "center":
				return button("justifyCenter", AlignCenter, t.alignCenter);
			case "color":
				return colorButton;
		}
	};
	const groups = (kind: "simple" | "advanced") =>
		(kind === "simple" ? SIMPLE : ADVANCED)
			// Generate only appears with onGenerate: a button without an action is no use
			.map((g) => g.filter((n) => n !== "generate" || onGenerate))
			.filter((g) => g.length > 0)
			.flatMap((g, i) => [
				i > 0 ? <span key={`s${g[0]}`} aria-hidden="true" className={SEPARATOR} /> : null,
				...g.map((n) => (
					<span key={n} className="contents">
						{item(n)}
					</span>
				)),
			]);
	const selects = (
		<div className="flex items-center gap-2">
			<div className="w-[152px]">
				<OptionSelect
					options={FONTS}
					disabled={disabled}
					repeats
					onChange={(v) =>
						afterMenu(() => {
							exec("styleWithCSS", "true");
							exec("fontName", v);
						})
					}
					aria-label={t.font}
					size="sm"
					variant="field"
					icon={Type01}
				/>
			</div>
			<div className="w-[88px]">
				<OptionSelect
					options={SIZES}
					disabled={disabled}
					defaultValue="3"
					repeats
					onChange={(v) =>
						afterMenu(() => {
							exec("styleWithCSS", "false");
							exec("fontSize", v);
						})
					}
					aria-label={t.fontSize}
					size="sm"
					variant="field"
				/>
			</div>
		</div>
	);
	const over = maxLength === undefined ? 0 : Math.max(0, count - maxLength);
	const below =
		maxLength === undefined
			? (hint ?? null)
			: over
				? t.charactersOver(over)
				: t.charactersLeft(maxLength - count);
	const small = size === "sm";

	let bar: ReactNode = null;
	if (toolbar === undefined) {
		const separator = (
			<span aria-hidden="true" className="mx-1.5 h-5 w-px bg-[var(--border-secondary)]" />
		);
		bar = (
			<Toolbar aria-label={t.toolbar} className="flex flex-wrap items-center gap-0.5">
				{button("bold", Bold01, t.bold)}
				{button("italic", Italic01, t.italic)}
				{button("underline", Underline01, t.underline)}
				{separator}
				{button("insertUnorderedList", Dotpoints01, t.list)}
				{button("createLink", Link01, t.link)}
				{separator}
				{button("justifyLeft", AlignLeft, t.alignLeft)}
				{button("justifyCenter", AlignCenter, t.alignCenter)}
				{button("justifyRight", AlignRight, t.alignRight)}
			</Toolbar>
		);
	} else if (toolbar === "simple" || toolbar === "advanced") {
		bar = (
			<Toolbar aria-label={t.toolbar} className="flex flex-wrap items-center gap-x-3 gap-y-2">
				{toolbar === "advanced" ? selects : null}
				<div className="flex flex-wrap items-center gap-0.5">{groups(toolbar)}</div>
			</Toolbar>
		);
	} else if (float) {
		bar = (
			<Toolbar
				ref={floatBar}
				aria-label={t.toolbar}
				onMouseDown={(e) => {
					// Between the buttons, without losing the selection
					if (!(e.target instanceof HTMLInputElement)) e.preventDefault();
				}}
				style={{ left: float.x, top: float.y - 8 }}
				className={cx(
					RAISED,
					"absolute z-20 flex -translate-x-1/2 -translate-y-full items-center gap-0.5 shadow-[inset_0_0_0_1px_var(--border-secondary_alt),var(--shadow-lg)]",
					small ? "rounded-lg p-1" : "rounded-xl p-2",
				)}
			>
				{groups(small ? "simple" : "advanced")}
			</Toolbar>
		);
	}

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: it only catches Escape from the floating bar and the area, which are already interactive
		<div
			ref={root}
			onKeyDown={(e) => {
				if (e.key !== "Escape" || !float) return;
				dismissed.current = true;
				holding.current = false;
				setFloat(null);
				area.current?.focus();
			}}
			className={cx(
				"flex min-w-0 flex-col gap-1.5 font-body",
				floating && "relative",
				disabled && "opacity-50",
				className,
			)}
		>
			{label ? (
				// The editable area does not accept <label for>: the label names it with aria-labelledby
				// biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: a click takes the focus to the text, as a <label> does; with the keyboard, Tab does it
				<span
					id={`${id}-label`}
					onClick={disabled ? undefined : () => area.current?.focus()}
					className="text-sm font-medium text-secondary"
				>
					{label}
				</span>
			) : null}
			{bar}
			{/* biome-ignore lint/a11y/useSemanticElements: rich text with contentEditable; a <textarea> only accepts plain text */}
			<div
				id={id}
				ref={area}
				role="textbox"
				tabIndex={disabled ? -1 : 0}
				aria-multiline="true"
				aria-labelledby={label ? `${id}-label` : undefined}
				aria-label={label ? undefined : placeholder}
				aria-describedby={below !== null ? `${id}-hint` : undefined}
				aria-disabled={disabled || undefined}
				aria-invalid={over > 0 || undefined}
				contentEditable={!disabled}
				suppressContentEditableWarning
				data-placeholder={placeholder}
				data-empty={empty || undefined}
				// biome-ignore lint/security/noDangerouslySetInnerHtml: the initial HTML is given by whoever uses the component (the card asks to clean it before saving)
				dangerouslySetInnerHTML={initial}
				onInput={changed}
				onPaste={(e) => {
					insert(e, e.clipboardData)?.();
				}}
				onDragStart={() => {
					ownDrag.current = true;
				}}
				onDragEnd={() => {
					ownDrag.current = false;
				}}
				onDrop={drop}
				onKeyDown={(e) => {
					const linkKey =
						(e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k";
					if (!linkKey || disabled || !(full || toolbar === undefined)) return;
					// The app can have its search in the same keys
					e.preventDefault();
					e.stopPropagation();
					openPanel(false, linkButton.current ?? area.current);
				}}
				onKeyUp={refresh}
				onMouseUp={refresh}
				style={minHeight ? { minHeight } : undefined}
				className={cx(
					"min-h-40 bg-primary text-primary shadow-[var(--shadow-xs),inset_0_0_0_1px_var(--border-primary)] outline-none [overflow-wrap:anywhere] focus:shadow-[var(--shadow-xs),inset_0_0_0_2px_var(--border-brand)] data-empty:before:pointer-events-none data-empty:before:float-left data-empty:before:h-0 data-empty:before:text-placeholder data-empty:before:content-[attr(data-placeholder)] [&_a]:text-brand-secondary [&_a]:underline [&_ol]:list-decimal [&_ol]:pl-10 [&_p]:mt-0 [&_p]:mb-2 [&_ul]:mt-0 [&_ul]:mb-2 [&_ul]:list-disc [&_ul]:pl-10",
					small ? "rounded-md p-4 text-sm pointer-coarse:text-md/5" : "rounded-xl p-5 text-md",
					toolbar !== undefined && "[&_img]:max-w-full",
				)}
			/>
			{full || toolbar === undefined ? (
				<Floating
					triggerRef={anchor}
					isOpen={asking}
					onOpenChange={(open) => {
						if (!open) closePanel();
					}}
					placement="bottom start"
					offset={8}
					className={cx(
						RAISED,
						"z-30 w-72 max-w-[calc(100vw-24px)] rounded-xl p-3 shadow-[var(--shadow-xl)]",
					)}
				>
					<AddressPanel
						name={ask?.image ? t.image : t.link}
						label={ask?.image ? t.imagePrompt : t.linkPrompt}
						image={ask?.image}
						defaultUrl={ask?.link?.getAttribute("href") ?? ""}
						extra={
							ask?.image
								? { label: t.imageAlt, hint: t.imageAltHint }
								: ask?.link || ask?.selected
									? undefined
									: { label: t.linkText }
						}
						invalid={t.addressInvalid}
						apply={t.apply}
						onApply={putAddress}
						remove={t.removeLink}
						onRemove={
							ask?.link
								? () =>
										closePanel(() => {
											selectLink();
											exec("unlink");
										})
								: undefined
						}
					/>
				</Floating>
			) : null}
			{below !== null ? (
				<p
					id={`${id}-hint`}
					className={cx("m-0 text-sm", over ? "text-error-primary" : "text-tertiary")}
				>
					{below}
				</p>
			) : null}
			{maxLength !== undefined ? (
				<span role="status" className="sr-only">
					{over ? below : ""}
				</span>
			) : null}
		</div>
	);
}

/** What counts as something with no letters in it. */
const HAS_CONTENT = /<(?:img|li)\b/i;

/** Characters of the area as the user sees them: innerText separates blocks with line breaks. */
function visibleLength(el: HTMLElement | null): number {
	if (!el) return 0;
	// biome-ignore lint/performance/useDomNodeTextContent: textContent does not count the breaks between blocks, as the guide does
	return (el.innerText ?? el.textContent ?? "").trim().length;
}

/** Length of the visible text of an HTML, without tags or spaces at the sides. */
function textLength(html: string): number {
	return html
		.replace(/(?:<[^>]*>\s*)+/g, (tags) => {
			// As innerText does: two line breaks around a paragraph, one around any other block
			if (/<\/?p\b/i.test(tags)) return "\n\n";
			return /<(?:br|\/?(?:li|ul|ol|div|h[1-6]|blockquote))\b/i.test(tags)
				? "\n"
				: tags.replace(/<[^>]*>/g, "");
		})
		.replace(/&nbsp;/g, " ")
		.replace(/&[a-z]+;|&#\d+;/gi, "x")
		.trim().length;
}
