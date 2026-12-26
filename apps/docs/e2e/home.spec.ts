// Portada del rediseño (redesign-docs-site-v2, design D4; lienzo Home, HomeDark y HomeMobile): las cifras son las de
// los paquetes, las cinco reglas se cuentan como una historia y «Así se ve» enseña los dos temas a la vez.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { colors } from "@jotis-me/tokens";
import type { Locator, Page } from "@playwright/test";
// biome-ignore lint/performance/noNamespaceImport: iterates over every export of the module
import * as lineIcons from "@untitledui/icons";
import { STEPS } from "../src/components/home/demo";
import { STORY, thousands } from "../src/components/home/story";
import { COMPONENT_GROUPS, STANDARD_AREAS } from "../src/lib/catalog";
import { expect, islandOf, hydrated as islandReady, test } from "./fixtures";

const standards = join(import.meta.dirname, "../src/content/standards");
const ruleCount = readdirSync(standards)
	.map((f) => readFileSync(join(standards, f), "utf8").match(/^ {4}- id: /gm)?.length ?? 0)
	.reduce((a, b) => a + b, 0);
const components = readdirSync(join(import.meta.dirname, "../src/content/components")).filter((f) =>
	f.endsWith(".md"),
).length;
// Cifras del catálogo, sin números escritos: crecen con cada componente
const iconCount = thousands(Object.keys(lineIcons).length);

const section = (page: Page, id: string) => page.locator(`section[aria-labelledby='${id}']`);
/** Waits until the island that holds `inside` is hydrated and has run its effects. */
async function hydrated(_page: Page, inside: Locator) {
	await inside.scrollIntoViewIfNeeded();
	// `inside` hangs from the page, not from the island: use its nearest island
	await islandReady(islandOf(inside));
}
/** Suma de los tres canales de un `rgb(…)`: alta en un fondo claro, baja en uno oscuro. */
/** Fondo y color de texto de un elemento: cambia cuando cambia su jerarquía o su color. */
const paint = (locator: Locator) =>
	locator.evaluate((el) => {
		const s = getComputedStyle(el);
		return `${s.backgroundColor} ${s.color}`;
	});
const brightness = (locator: Locator) =>
	locator.evaluate((el) =>
		(getComputedStyle(el).backgroundColor.match(/\d+/g) ?? [])
			.slice(0, 3)
			.reduce((n, c) => n + Number(c), 0),
	);

test.describe("escritorio", () => {
	test.use({ viewport: { width: 1440, height: 900 } });

	test("cifras reales: componentes, iconos y tokens son los de los paquetes", async ({ page }) => {
		await page.goto("/");
		await expect(page.locator("[data-counts]")).toContainText(
			`${components} componentes, ${iconCount} iconos y ${ruleCount} normas para las apps de jotis.me.`,
		);
		const meta = page.locator("[data-map-meta]");
		await expect(meta).toHaveText([
			`${ruleCount} normas en ${STANDARD_AREAS.length} áreas y ${Object.keys(colors).length} tokens de color.`,
			`${components} componentes en ${COMPONENT_GROUPS.length} grupos.`,
			`${iconCount} iconos.`,
			"Normas, componentes, tokens e iconos.",
		]);
	});

	test("un solo titular sin nada encima, y la instalación sigue en un enlace bajo el comando", async ({
		page,
	}) => {
		await page.goto("/");
		const h1 = page.getByRole("heading", { level: 1 });
		await expect(h1).toHaveText("Busca antes de construir.");
		// No eyebrow: the headline is the first text of the hero
		expect(await h1.evaluate((el) => el.previousElementSibling)).toBeNull();
		// The headline, the sentence and the search fit in the first screen, centred
		const field = page.locator("main").getByRole("textbox", { name: "Buscar en Regula" });
		const box = await field.boundingBox();
		expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThan(900);
		const title = await h1.boundingBox();
		const width = page.viewportSize()?.width ?? 0;
		expect(Math.abs((title?.x ?? 0) + (title?.width ?? 0) / 2 - width / 2)).toBeLessThan(2);
		const follow = page.getByRole("link", { name: "Seguir la instalación" });
		await expect(follow).toHaveAttribute("href", "/start/install/");
		const command = await page.locator("[data-install]").boundingBox();
		const link = await follow.boundingBox();
		expect(link?.x).toBe(command?.x);
		expect(link?.y ?? 0).toBeGreaterThanOrEqual((command?.y ?? 0) + (command?.height ?? 0));
		await expect(page.locator("main h2")).toHaveText([
			"Instálalo en un minuto",
			"Llega así. En cinco pasos, deja de doler.",
			"Una pantalla, dos temas, cero capturas.",
			"Por dónde seguir",
			"La suite",
		]);
	});

	test("el campo de búsqueda abre la búsqueda global, con el ratón y con el teclado", async ({ page }) => {
		await page.goto("/");
		await expect(
			page.locator("astro-island:not([ssr])").filter({ hasText: "Buscar" }).first(),
		).toBeAttached();
		const field = page.locator("main").getByRole("textbox", { name: "Buscar en Regula" });
		await expect(field).toHaveAttribute("placeholder", "Prueba con «fecha» o «aviso»");
		await expect(field).toHaveAttribute("readonly", "");
		const dialog = page.getByRole("dialog", { name: "Buscar en Regula" });
		await field.click();
		await expect(dialog).toBeVisible();
		await page.keyboard.press("Escape");
		await expect(dialog).toBeHidden();
		await field.focus();
		await page.keyboard.press("Enter");
		await expect(dialog).toBeVisible();
	});

	test("una búsqueda frecuente abre la búsqueda con su término escrito", async ({ page }) => {
		// The search island arrives after the click: the click is not lost
		let release = () => {};
		const held = new Promise<void>((resolve) => {
			release = resolve;
		});
		await page.route(/SiteSearch[^/]*\.js/, async (route) => {
			await held;
			await route.continue();
		});
		await page.goto("/");
		await page.locator("[data-frequent]").getByRole("button", { name: "Fechas" }).click();
		const dialog = page.getByRole("dialog", { name: "Buscar en Regula" });
		await expect(dialog).toHaveCount(0);
		release();
		await expect(dialog).toBeVisible();
		await expect(dialog.getByRole("combobox")).toHaveValue("fechas");
	});

	const stage = (page: Page) => page.locator("[data-home-stage]");
	const tile = (page: Page, id: string) => stage(page).locator(`[data-tile="${id}"]`);

	test("alrededor del titular hay al menos diez componentes de verdad, uno de ellos del directo", async ({
		page,
	}) => {
		await page.goto("/");
		expect(await stage(page).locator("[data-tile]").count()).toBeGreaterThanOrEqual(10);
		await expect(tile(page, "alert")).toContainText("nuevo seguidor");
		// Out of the tab order and of the accessibility tree
		await expect(stage(page)).toHaveAttribute("aria-hidden", "true");
		await page.getByRole("navigation", { name: "Secciones" }).getByRole("link").last().focus();
		for (let i = 0; i < 4; i++) {
			await page.keyboard.press("Tab");
			expect(await page.evaluate(() => !!document.activeElement?.closest("[data-home-stage]"))).toBe(
				false,
			);
		}
	});

	test("el puntero de muestra usa el interruptor: su tarjeta se enfoca y cambia, y luego se desenfoca", async ({
		page,
	}) => {
		await page.goto("/");
		const toggle = tile(page, "toggle");
		await expect(toggle.getByRole("switch", { includeHidden: true })).not.toBeChecked();
		await expect(toggle).toHaveAttribute("data-active", "", { timeout: 10_000 });
		await expect(toggle).toHaveCSS("filter", "none");
		await expect(stage(page).locator("[data-pointer]")).toHaveCSS("opacity", "1");
		await expect(toggle.getByRole("switch", { includeHidden: true })).toBeChecked();
		// What the action brings comes into focus with it, and the pointer stays where it was
		await expect(tile(page, "alert")).toHaveAttribute("data-active", "");
		await expect(toggle).not.toHaveAttribute("data-active", "");
		await expect(toggle).not.toHaveCSS("filter", "none");
	});

	test("the tip of the pointer is on the control that changes, in every step of a loop", async ({
		page,
	}) => {
		await page.clock.install();
		await page.goto("/");
		await expect(page.locator("astro-island:not([ssr])").filter({ has: stage(page) })).toBeAttached();
		const seen = new Set<string>();
		// Only the first loop: in the second one some controls already start changed
		for (let ms = 0; ms < 21_000 && seen.size < STEPS.length; ms += 100) {
			await page.clock.runFor(100);
			const hit = await stage(page).evaluate(async (el) => {
				const card = [...el.querySelectorAll<HTMLElement>("[data-active]")].find((c) => {
					const id = c.dataset.tile;
					return id !== "alert" && id !== "badge";
				});
				const pointer = el.querySelector("[data-pointer]");
				if (!card || !pointer) return null;
				// What tells that each component has just changed is also the control to be on
				const all = (selector: string) => [...card.querySelectorAll<HTMLElement>(selector)];
				const input = all("input")[0] as HTMLInputElement | undefined;
				const controls: Record<string, () => Element | null | undefined> = {
					toggle: () => (input?.checked ? all("label")[0] : null),
					input: () => (input?.value ? input : null),
					slider: () => (input?.value === "75" ? input.closest("[data-rac]") : null),
					check: () => {
						const box = all("input")[1] as HTMLInputElement | undefined;
						return box?.checked ? box.closest("label") : null;
					},
					tabs: () => {
						const tab = all('[role="tab"][aria-selected="true"]')[0];
						return tab?.textContent === "Movimientos" ? tab : null;
					},
					button: () => all('[aria-busy="true"]')[0],
					number: () => (input?.value === "3" ? all("button").at(-1) : null),
					chart: () => {
						const bars = all("[data-bar]");
						const lit = bars.filter((b) => b.querySelector('path[opacity="1"]'));
						return lit.length === 1 ? lit[0] : null;
					},
				};
				const id = card.dataset.tile ?? "";
				const control = controls[id]?.();
				if (!control) return null;
				await Promise.allSettled(pointer.getAnimations().map((a) => a.finished));
				const drawn = [...pointer.querySelectorAll("path")].map((p) => p.getBoundingClientRect());
				const x = Math.min(...drawn.map((d) => d.left));
				const y = Math.min(...drawn.map((d) => d.top));
				const box = control.getBoundingClientRect();
				return { id, on: x >= box.left && x <= box.right && y >= box.top && y <= box.bottom };
			});
			if (!hit) continue;
			seen.add(hit.id);
			expect(hit.on, hit.id).toBe(true);
		}
		expect([...seen].sort()).toEqual([...STEPS].sort());
	});

	test("nothing sticks out of its card in a whole loop, the loading button included", async ({ page }) => {
		await page.clock.install();
		await page.goto("/");
		await expect(page.locator("astro-island:not([ssr])").filter({ has: stage(page) })).toBeAttached();
		const saving = tile(page, "button").locator('[aria-busy="true"]');
		let saved = false;
		// Saving keeps the width of the button and of its card, at rest and while it loads
		const widths = new Set<string>();
		// Half a second at a time: the button is loading for 700 ms of its step
		for (let ms = 0; ms < 22_000; ms += 500) {
			await page.clock.runFor(500);
			saved ||= (await saving.count()) > 0;
			widths.add(
				await tile(page, "button").evaluate((card) =>
					[card, ...card.querySelectorAll("button")]
						.map((x) => Math.round(x.getBoundingClientRect().width))
						.join(" "),
				),
			);
			const out = await stage(page).evaluate(async (el) => {
				// What grows inside a card, not the pointer that travels between them
				const inside = el
					.getAnimations({ subtree: true })
					.filter(
						(a) =>
							a.effect?.getComputedTiming().endTime !== Infinity &&
							(a.effect as KeyframeEffect).target?.closest("[data-tile] *"),
					);
				await Promise.allSettled(inside.map((a) => a.finished));
				return [...el.querySelectorAll<HTMLElement>("[data-tile]")].flatMap((card) => {
					const box = card.getBoundingClientRect();
					const { paddingLeft, paddingRight } = getComputedStyle(card);
					return [...card.querySelectorAll("button, label, [role]")]
						.map((x) => x.getBoundingClientRect())
						.filter(
							(x) =>
								x.width > 1 &&
								(x.left < box.left + Number.parseFloat(paddingLeft) - 1 ||
									x.right > box.right - Number.parseFloat(paddingRight) + 1),
						)
						.map((x) => `${card.dataset.tile}: ${Math.round(x.width)} px`);
				});
			});
			expect(out).toEqual([]);
		}
		expect(saved).toBe(true);
		expect([...widths]).toHaveLength(1);
	});

	test("una tarjeta desenfocada se enfoca al pasar el ratón por encima", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.goto("/");
		const keys = tile(page, "keys");
		await expect(keys).not.toHaveCSS("filter", "none");
		await keys.hover();
		await expect(keys).toHaveCSS("filter", "none");
	});

	test("con movimiento reducido no hay puntero y nada cambia solo", async ({ page }) => {
		await page.emulateMedia({ reducedMotion: "reduce" });
		await page.clock.install();
		await page.goto("/");
		await expect(page.locator("astro-island:not([ssr])").filter({ has: stage(page) })).toBeAttached();
		// What a person sees, not the markup: React Aria settles its ids at some point after hydrating
		const seen = async () => ({
			text: await stage(page).innerText(),
			fields: await stage(page)
				.locator("input")
				.evaluateAll((all) =>
					all.map((el) => [(el as HTMLInputElement).value, (el as HTMLInputElement).checked]),
				),
		});
		const before = await seen();
		await page.clock.runFor(30_000);
		expect(await seen()).toEqual(before);
		await expect(stage(page).locator("[data-pointer]")).toHaveCSS("opacity", "0");
		await expect(stage(page).locator("[data-active]")).toHaveCount(0);
	});

	test("ninguna sección lleva antetítulo: lo primero de cada una es su título", async ({ page }) => {
		await page.goto("/");
		for (const id of ["instalar-t", "reglas-t", "asi-t", "mapa-t", "suite-t"]) {
			const first = (await section(page, id).innerText()).trim().split("\n")[0];
			expect(first, id).toBe(await section(page, id).locator("h2").first().innerText());
		}
	});

	test("la instalación sale del README, con los comandos de Next.js y de Astro", async ({ page }) => {
		await page.goto("/");
		const install = page.locator("[data-install]");
		await expect(install).toContainText("bun add @jotis-me/react tailwindcss @tailwindcss/postcss");
		await expect(install).not.toContainText("@jotis/regula");
		await hydrated(page, install.getByRole("tab", { name: "Astro" }));
		await install.getByRole("tab", { name: "Astro" }).click();
		await expect(install).toContainText("bunx astro add react");
		await expect(install).toContainText("bun add @jotis-me/react tailwindcss @tailwindcss/vite");
	});

	test("historia de las reglas: dos veces «Siguiente regla» deja dos reglas puestas y señala la segunda", async ({
		page,
	}) => {
		await page.goto("/");
		const story = section(page, "reglas-t").locator("[data-story='steps']");
		const next = story.getByRole("button", { name: "Siguiente regla" });
		await hydrated(page, next);
		const steps = story.getByRole("list", { name: "La pantalla, regla a regla" }).locator("> li");
		await expect(steps).toHaveCount(STORY.length);
		await expect(steps.nth(0)).toHaveAttribute("aria-current", "step");
		// Tal como llega: tres botones primarios, etiquetas de colores y nada señalado
		const screen = story.locator("[data-story-screen]");
		await expect(screen).toHaveAttribute("data-story-screen", "0");
		await expect(story.locator("[data-spotlight-ring]")).toHaveCount(0);
		await expect(story.getByRole("button", { name: "Anterior" })).toBeDisabled();
		const cancelBefore = await paint(screen.getByRole("button", { name: "Cancelar" }));
		const tagBefore = await paint(screen.getByText("Casa", { exact: true }));

		await next.click();
		await next.click();

		// La segunda regla es el paso actual y su texto está a la vista
		await expect(steps.nth(2)).toHaveAttribute("aria-current", "step");
		await expect(story.locator("[aria-current='step']")).toHaveCount(1);
		await expect(steps.nth(2)).toContainText(STORY[2]?.text ?? "");
		await expect(steps.nth(2)).toContainText("De tres botones primarios queda uno: guardar.");
		// Las dos reglas aplicadas: las etiquetas ya no son de colores (regla 1) y «Cancelar» deja de ser primario (regla 2)
		await expect(screen).toHaveAttribute("data-story-screen", "2");
		// Con `poll`: el color cambia con una transición de 100 ms
		await expect.poll(() => paint(screen.getByText("Casa", { exact: true }))).not.toBe(tagBefore);
		await expect
			.poll(() => paint(screen.getByRole("button", { name: "Cancelar" })))
			.not.toBe(cancelBefore);
		// Las que no se han aplicado siguen sin aplicar: el importe sin formato y los campos sin etiqueta visible
		await expect(screen).toContainText("1284.5 EUR");
		await expect(screen.getByText("Concepto", { exact: true })).toHaveCount(0);
		// Lo que cambió con la segunda, y solo eso, está señalado
		await expect(story.locator("[data-spotlight-ring]")).toHaveCount(1);
		await expect(screen.locator("[data-zone='acciones'] [data-spotlight-ring]")).toBeVisible();
		await expect(story.locator("figcaption")).toHaveText(
			"Regla 2 de 5 aplicada. El marco índigo señala lo que acaba de cambiar.",
		);
	});

	test("historia de las reglas: los pasos, los puntos y «Anterior» también la mueven", async ({ page }) => {
		await page.goto("/");
		const story = section(page, "reglas-t").locator("[data-story='steps']");
		await hydrated(page, story.getByRole("button", { name: "Siguiente regla" }));
		const screen = story.locator("[data-story-screen]");
		await story.getByRole("button", { name: "Cifras con formato español" }).click();
		await expect(screen).toHaveAttribute("data-story-screen", "5");
		await expect(screen).toContainText("1.284,50 €");
		await expect(screen).toContainText("29 oct 2026");
		await expect(screen.getByText("Pagado")).toBeVisible();
		await expect(story.getByRole("button", { name: "Volver a empezar" })).toBeVisible();
		await story.getByRole("button", { name: "Anterior" }).click();
		await expect(screen).toHaveAttribute("data-story-screen", "4");
		await story.getByRole("button", { name: "Ir al paso 2 de 6" }).click();
		await expect(screen).toHaveAttribute("data-story-screen", "1");
		await expect(screen.locator("[data-zone='etiquetas'] [data-spotlight-ring]")).toBeVisible();
	});

	test("claro y oscuro a la vez: con la web en oscuro, la línea al 30 % deja el 30 % izquierdo en claro", async ({
		page,
	}) => {
		await page.addInitScript(() => localStorage.setItem("regula-theme", "dark"));
		await page.goto("/");
		await expect(page.locator("html")).toHaveClass(/dark-mode/);
		const view = section(page, "asi-t");
		const line = view.getByRole("slider", { name: "Mover la línea entre claro y oscuro" });
		await hydrated(page, line);
		await expect(line).toBeEnabled();
		await expect(line).toHaveValue("55");

		// Con el teclado: dos saltos de 10 y cinco pasos de 1 hacia la izquierda
		await line.focus();
		await page.keyboard.press("PageDown");
		await page.keyboard.press("PageDown");
		for (let i = 0; i < 5; i++) await page.keyboard.press("ArrowLeft");
		await expect(line).toHaveValue("30");

		const light = view.locator("[data-theme-layer='light']");
		const dark = view.locator("[data-theme-layer='dark']");
		// La capa clara sigue en claro aunque la web esté en oscuro, y la oscura, en oscuro
		expect(await brightness(light)).toBeGreaterThan(600);
		expect(await brightness(dark)).toBeLessThan(150);
		// La oscura va encima y se recorta por la izquierda en la línea: a su izquierda se ve la clara
		const geometry = await dark.evaluate((el) => {
			const clipped = el.parentElement as HTMLElement;
			return getComputedStyle(clipped).clipPath;
		});
		expect(geometry).toMatch(/^inset\(0(px)? 0(px)? 0(px)? 30%\)$/);
		// La misma pantalla en las dos capas
		for (const layer of [light, dark]) {
			await expect(layer.locator("table tbody tr")).toHaveCount(4);
			await expect(layer).toContainText("1.284,50 €");
		}

		await view.getByRole("button", { name: "Todo oscuro" }).click();
		await expect(line).toHaveValue("0");
		await view.getByRole("button", { name: "Todo claro" }).click();
		await expect(line).toHaveValue("100");
	});

	test("el mapa lleva a las cuatro secciones y la suite enseña las seis apps con su icono", async ({
		page,
	}) => {
		await page.goto("/");
		const cards = section(page, "mapa-t").getByRole("link");
		await expect(cards).toHaveCount(4);
		for (const [i, href] of ["/standards/", "/components/", "/icons/", "/start/mcp/"].entries())
			await expect(cards.nth(i)).toHaveAttribute("href", href);
		// Las muestras son perezosas: ninguna imagen del mapa se pide al cargar
		for (const img of await section(page, "mapa-t").locator("img").all())
			await expect(img).toHaveAttribute("loading", "lazy");
		const apps = section(page, "suite-t").locator("li");
		await expect(apps).toHaveText([/Ornatus/, /Vinculum/, /Pecunia/, /Emptor/, /Regula/, /Scaena/]);
		await expect(apps.nth(4).locator("svg:visible path").first()).toHaveAttribute("fill", "#4b004f");
	});
});

test.describe("móvil", () => {
	test.use({ viewport: { width: 390, height: 844 } });

	async function strip(page: Page) {
		await page.goto("/");
		const reglas = section(page, "reglas-t");
		// Por debajo de `lg` no se pintan los pasos de escritorio
		await expect(reglas.locator("[data-story='steps']")).toBeHidden();
		const list = reglas.getByRole("list", { name: "La pantalla, regla a regla" });
		await expect(list).toBeVisible();
		await list.scrollIntoViewIfNeeded();
		const frames = list.locator("> li");
		await expect(frames).toHaveCount(STORY.length);
		// Un fotograma por paso, con su pantalla y su texto
		for (const [i, step] of STORY.entries()) {
			await expect(frames.nth(i).locator(`[data-story-screen='${i}']`)).toHaveCount(1);
			await expect(frames.nth(i).getByRole("heading", { level: 3 })).toHaveText(step.title);
		}
		// Es una tira: más ancha que su caja, con desplazamiento horizontal y parada en cada fotograma
		const scroll = await list.evaluate((el) => {
			const s = getComputedStyle(el);
			return {
				overflows: el.scrollWidth > el.clientWidth,
				overflowX: s.overflowX,
				snap: s.scrollSnapType,
			};
		});
		expect(scroll.overflows).toBe(true);
		expect(scroll.overflowX).toBe("auto");
		expect(scroll.snap).toContain("x");
		// Y se desliza: al desplazarla, el último fotograma entra en pantalla
		await expect(frames.last()).not.toBeInViewport();
		await list.evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: "instant" }));
		await expect(frames.last()).toBeInViewport();
		await expect(frames.last()).toContainText("1.284,50 €");
		// La página no se desplaza de lado
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
			true,
		);
		return { list, frames };
	}

	test("reglas en móvil: una tira deslizable con un fotograma por paso", async ({ page }) => {
		const { list } = await strip(page);
		// Hidratada, los puntos siguen a la tira
		await hydrated(page, list);
		await list.evaluate((el) => el.scrollTo({ left: 0, behavior: "instant" }));
		await expect(section(page, "reglas-t").getByText("1 de 6", { exact: true })).toBeAttached();
		await list.evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: "instant" }));
		await expect(section(page, "reglas-t").getByText("6 de 6", { exact: true })).toBeAttached();
	});

	test.describe("sin JavaScript", () => {
		test.use({ javaScriptEnabled: false });

		test("reglas en móvil: la tira se ve y se desliza igual", async ({ page }) => {
			await strip(page);
		});

		test("«Así se ve» enseña los dos temas en su posición inicial, con el mando desactivado", async ({
			page,
		}) => {
			await page.goto("/");
			const view = section(page, "asi-t");
			await expect(view.getByRole("slider")).toBeDisabled();
			expect(await brightness(view.locator("[data-theme-layer='light']"))).toBeGreaterThan(600);
			expect(await brightness(view.locator("[data-theme-layer='dark']"))).toBeLessThan(150);
		});
	});

	test("en móvil las tarjetas van bajo el buscador y sin puntero", async ({ page }) => {
		await page.goto("/");
		await expect(page.locator("[data-home-stage]")).toBeHidden();
		const column = page.locator("[data-home-column]");
		await expect(column).toBeVisible();
		await expect(column.locator("[data-tile]")).toHaveCount(5);
		await expect(column.locator("[data-pointer]")).toHaveCount(0);
		const field = page.locator("main").getByRole("textbox", { name: "Buscar en Regula" });
		const [fieldBox, columnBox] = [await field.boundingBox(), await column.boundingBox()];
		expect(columnBox?.y).toBeGreaterThan((fieldBox?.y ?? 0) + (fieldBox?.height ?? 0));
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
		// El mapa va sin muestras y la pantalla de «Así se ve», sin tabla
		await expect(section(page, "mapa-t").locator("img:visible")).toHaveCount(0);
		await expect(section(page, "asi-t").locator("table:visible")).toHaveCount(0);
	});
});
