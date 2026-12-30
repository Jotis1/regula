import type { RecipesTexts } from "../es/recipes";

export const recipes: RecipesTexts = {
	labels: {
		"product-home": "Home page of a plant watering app: it says which ones are due today and shows them",
		"local-business":
			"Website of a restaurant: a photo of the harbour and, next to it, whether it is open, where it is and how to book",
		catalogue: "Menu of a bakery: each loaf with its price on the right",
		pricing: "Prices of a coworking space: two plans, at €90 and €180 a month",
		dashboard: "Spending dashboard: what is left this month, a notice and the budgets",
		"management-list": "Orders of a pottery workshop, in a table with search and filters",
		form: "Form for an appointment at the vet, with an error next to the time",
		board: "Board of a bike workshop, with three columns of repairs",
		calendar: "A music teacher's month, with the lessons and today marked",
		"live-panel": "Panel for somebody who draws live: their status, the chat and the latest events",
	},
	pricing: {
		period: "Period",
		monthly: "Monthly",
		yearly: "Yearly, two months free",
		perMonth: "a month",
		plans: {
			flexible: {
				name: "Any desk",
				price: "€90",
				description: "If you come in a few days a week and don't mind where you sit.",
				features: ["Monday to Friday, 8:00 to 20:00", "Two hours of meeting room a month"],
				choose: "Choose any desk",
			},
			fixed: {
				name: "Your own desk",
				price: "€180",
				description: "If you come in every day and want to leave your things overnight.",
				features: [
					"At any time, bank holidays included",
					"Ten hours of meeting room a month",
					"Locker and letterbox",
				],
				choose: "Choose your own desk",
			},
		},
		note: "VAT included. Cancel whenever you like and pay only until the end of the month.",
	},
};
