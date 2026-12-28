// Breadcrumbs en el ejemplo interactivo (un fichero por componente: design D4): los avatares y el menú de cuenta son nodos,
// que se eligen entre opciones preparadas.
import { Avatar, Dropdown } from "@jotis-me/react";
import { type ContentOption, codeOfValue, type Tweak } from "../../lib/playground";

export { Breadcrumbs as Component } from "@jotis-me/react";

const option = (label: string, value: object[]): ContentOption => ({
	label,
	value,
	code: codeOfValue(value),
});

export const tweaks: Record<string, Tweak> = {
	items: {
		kind: "content",
		options: [
			option("Tres pasos", [
				{ label: "Inicio", href: "#", icon: "HomeLine" },
				{ label: "Gastos", href: "#" },
				{ label: "Octubre" },
			]),
			option("Cinco pasos", [
				{ label: "Inicio", href: "#" },
				{ label: "Documentos", href: "#" },
				{ label: "Casa", href: "#" },
				{ label: "Facturas", href: "#" },
				{ label: "Octubre" },
			]),
			{
				label: "Cuenta y proyecto",
				value: [
					{
						label: "Cuenta",
						menu: (
							<Dropdown
								variant="account-breadcrumb"
								aria-label="Cuenta"
								items={[{ accounts: true }]}
								accounts={[
									{
										value: "arthur",
										name: "Arthur Dent",
										email: "arthur@example.com",
										initials: "AD",
									},
									{
										value: "ford",
										name: "Ford Prefect",
										email: "ford@example.com",
										initials: "FP",
									},
								]}
							/>
						),
					},
					{ label: "Web", href: "#", avatar: <Avatar size="xs" initials="W" /> },
				],
				code: [
					"[",
					"\t{",
					'\t\tlabel: "Cuenta",',
					"\t\tmenu: (",
					"\t\t\t<Dropdown",
					'\t\t\t\tvariant="account-breadcrumb"',
					'\t\t\t\taria-label="Cuenta"',
					"\t\t\t\titems={[{ accounts: true }]}",
					"\t\t\t\taccounts={[",
					'\t\t\t\t\t{ value: "arthur", name: "Arthur Dent", email: "arthur@example.com", initials: "AD" },',
					'\t\t\t\t\t{ value: "ford", name: "Ford Prefect", email: "ford@example.com", initials: "FP" },',
					"\t\t\t\t]}",
					"\t\t\t/>",
					"\t\t),",
					"\t},",
					'\t{ label: "Web", href: "#", avatar: <Avatar size="xs" initials="W" /> },',
					"]",
				].join("\n"),
				imports: ["Avatar", "Dropdown"],
			},
		],
	},
};
