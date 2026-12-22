import { Button } from "@jotis-me/react";
import { Plus } from "@untitledui/icons";

export const iconography = {
	"line-icon": () => <Button iconLeading={Plus}>Nuevo gasto</Button>,
	"emoji-icon": () => <Button iconLeading={<span>💸</span>}>Nuevo gasto</Button>,
	"control-sizes-icon": () => (
		<>
			<Button size="xs" hierarchy="secondary" iconLeading={Plus}>
				Nuevo gasto
			</Button>
			<Button iconLeading={Plus}>Nuevo gasto</Button>
		</>
	),
	"oversized-icon": () => <Button iconLeading={<Plus size={28} aria-hidden="true" />}>Nuevo gasto</Button>,
	"same-stroke": () => (
		<svg
			width="48"
			height="48"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
			className="text-fg-secondary"
		>
			<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h1a2.5 2.5 0 0 1 0 5h-1M8 3v2m5-2v2" />
		</svg>
	),
	"other-stroke": () => (
		<svg
			width="48"
			height="48"
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className="text-fg-secondary"
		>
			<path d="M4 9h13v1h2v5h-2v4H4V9Zm4-6h1v3H8V3Zm4 0h1v3h-1V3Z" />
		</svg>
	),
};
