// The screens that open the recipes. `label` is what a screen reader hears instead of the drawing.
export const recipes = {
	labels: {
		"product-home": "Portada de una app para regar plantas: dice cuáles tocan hoy y las enseña",
		"local-business":
			"Web de un restaurante: una foto del puerto y, al lado, si está abierto, dónde está y reservar",
		catalogue: "Carta de una panadería: cada pan con su precio a la derecha",
		pricing: "Precios de un espacio de trabajo: dos planes, de 90 y 180 € al mes",
		dashboard: "Panel de gastos: lo que queda este mes, un aviso y los presupuestos",
		"management-list": "Pedidos de un taller de cerámica, en una tabla con buscador y filtros",
		form: "Formulario de una cita en el veterinario, con un error junto a la hora",
		board: "Tablero de un taller de bicis, con tres columnas de reparaciones",
		calendar: "Mes de una profesora de música, con sus clases y hoy marcado",
		"live-panel": "Panel de quien dibuja en directo: su estado, el chat y lo último que ha pasado",
	},
	pricing: {
		period: "Periodo",
		monthly: "Al mes",
		yearly: "Al año, dos meses gratis",
		perMonth: "al mes",
		plans: {
			flexible: {
				name: "Mesa libre",
				price: "90 €",
				description: "Si vienes algunos días y te da igual dónde sentarte.",
				features: ["De lunes a viernes, de 8 a 20 h", "Dos horas de sala al mes"],
				choose: "Elegir mesa libre",
			},
			fixed: {
				name: "Mesa fija",
				price: "180 €",
				description: "Si vienes a diario y quieres dejar tus cosas de un día para otro.",
				features: [
					"A cualquier hora, también en festivo",
					"Diez horas de sala al mes",
					"Taquilla y buzón",
				],
				choose: "Elegir mesa fija",
			},
		},
		note: "IVA incluido. Se cancela cuando quieras y pagas solo hasta fin de mes.",
	},
};
export type RecipesTexts = typeof recipes;
