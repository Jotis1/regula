// Dropdown en el ejemplo interactivo (un fichero por componente: design D4). Its menu starts open, with room under the
// button: closed, most of its props are not seen.
import { IntegrationClaudeLogo, IntegrationFigmaLogo, IntegrationGithubLogo } from "@jotis-me/assets/logos";
import { AvatarLabel, Dropdown, type DropdownProps } from "@jotis-me/react";
import { type ContentOption, codeOfValue, type Tweak } from "../../lib/playground";

function OpenDropdown(props: DropdownProps) {
	return (
		<div className="min-h-100 w-60">
			<Dropdown defaultOpen {...props} />
		</div>
	);
}

export { OpenDropdown as Component };

const option = (label: string, value: object[]): ContentOption => ({
	label,
	value,
	code: codeOfValue(value),
});

export const tweaks: Record<string, Tweak> = {
	items: {
		kind: "content",
		options: [
			option("Acciones", [
				{ icon: "Edit02", label: "Editar", shortcut: "⌘E" },
				{ icon: "Copy01", label: "Duplicar", shortcut: "⌘D" },
				{ divider: true },
				{ icon: "Trash01", label: "Eliminar", danger: true },
			]),
			option("Grupos con título", [
				{ heading: "Equipos" },
				{ icon: "Users01", label: "Diseño" },
				{ icon: "Users01", label: "Desarrollo" },
				{ divider: true },
				{ heading: "Tu cuenta" },
				{ icon: "User01", label: "Perfil" },
				{ icon: "LogOut01", label: "Salir" },
			]),
			option("Una opción desactivada", [
				{ icon: "Download01", label: "Descargar" },
				{ icon: "Send01", label: "Enviar por correo", disabled: true },
				{ icon: "Link01", label: "Copiar enlace" },
			]),
			{
				label: "Integraciones",
				value: [
					{ icon: <IntegrationFigmaLogo />, label: "Figma" },
					{ icon: <IntegrationGithubLogo />, label: "GitHub" },
					{ icon: <IntegrationClaudeLogo />, label: "Claude" },
				],
				code: [
					"[",
					'\t{ icon: <IntegrationFigmaLogo />, label: "Figma" },',
					'\t{ icon: <IntegrationGithubLogo />, label: "GitHub" },',
					'\t{ icon: <IntegrationClaudeLogo />, label: "Claude" },',
					"]",
				].join("\n"),
				imports: {
					"@jotis-me/assets/logos": [
						"IntegrationClaudeLogo",
						"IntegrationFigmaLogo",
						"IntegrationGithubLogo",
					],
				},
			},
		],
	},
	header: {
		kind: "content",
		options: [
			{
				label: "Persona",
				value: <AvatarLabel initials="AD" name="Arthur Dent" supporting="arthur@example.com" />,
				code: '<AvatarLabel initials="AD" name="Arthur Dent" supporting="arthur@example.com" />',
				imports: ["AvatarLabel"],
			},
			{ label: "Texto", value: "Plan gratuito", code: '"Plan gratuito"' },
		],
	},
	footer: {
		kind: "content",
		options: [{ label: "Versión", value: "Versión 2.4", code: '"Versión 2.4"' }],
	},
};
