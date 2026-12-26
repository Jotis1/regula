import { Button, ButtonUtility, FeaturedIcon } from "@jotis-me/react";
import {
	Compass03,
	Cube01,
	Download01,
	Inbox01,
	Plus,
	Scissors01,
	Stars01,
	Trash01,
} from "@untitledui/icons";

/** A triangle whose box is centred in the circle. */
const Play = ({ className = "" }: { className?: string }) => (
	<span className="inline-flex size-16 items-center justify-center rounded-full bg-brand-solid text-fg-white">
		<svg
			width="20"
			height="24"
			viewBox="0 0 20 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
		>
			<path d="M0 0 20 12 0 24Z" />
		</svg>
	</span>
);

const NavRow = ({ size }: { size: number }) => (
	<span className="flex items-center gap-3 px-3 py-2 text-md font-semibold text-secondary">
		<Inbox01 size={size} aria-hidden="true" className="text-fg-quaternary" />
		Bandeja de entrada
	</span>
);

export const iconography = {
	"nav-icon": () => <NavRow size={20} />,
	"nav-icon-large": () => <NavRow size={24} />,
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
	"icon-with-text": () => (
		<Button hierarchy="secondary" iconLeading={Download01}>
			Exportar
		</Button>
	),
	"mystery-icons": () => (
		<>
			<ButtonUtility icon={Cube01} label="Archivar" tooltip={false} />
			<ButtonUtility icon={Stars01} label="Resumir" tooltip={false} />
			<ButtonUtility icon={Compass03} label="Explorar" tooltip={false} />
		</>
	),
	"familiar-icon": () => (
		<Button hierarchy="secondary" iconLeading={Trash01}>
			Eliminar
		</Button>
	),
	"clever-icon": () => (
		<Button hierarchy="secondary" iconLeading={Scissors01}>
			Eliminar
		</Button>
	),
	"featured-icon": () => <FeaturedIcon icon={Inbox01} size="lg" />,
	"giant-icon": () => <Inbox01 size={48} aria-hidden="true" className="text-fg-secondary" />,
	"optical-center": () => <Play className="translate-x-[2px]" />,
	"box-center": () => <Play />,
};
