// The MCP server end to end (spec mcp-server, «Servidor comprobado»): a real MCP client talks to `handle` through a
// fetch that calls the handler directly, with no network.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { describe, expect, it } from "vitest";
import { dataOrigin, loadData } from "../src/features/mcp/data";
import { handle, SERVER_NAME } from "../src/features/mcp/server";
import { TOOLS } from "../src/features/mcp/tools";
import { data, VERSION } from "./mcp-fixture";

const URL_MCP = "https://regula.jotis.me/mcp";
const options = { load: async () => data };

async function connect() {
	const transport = new StreamableHTTPClientTransport(new URL(URL_MCP), {
		fetch: (input, init) => handle(new Request(input, init), options),
	});
	const client = new Client({ name: "test", version: "0.0.0" });
	await client.connect(transport);
	return client;
}

const text = (result: Awaited<ReturnType<Client["callTool"]>>) =>
	(result.content as { type: string; text: string }[])[0]?.text ?? "";

describe("conexión", () => {
	it("initialize devuelve el nombre, la versión del contrato y la capacidad de herramientas, sin credenciales", async () => {
		const client = await connect();
		expect(client.getServerVersion()).toMatchObject({ name: SERVER_NAME, version: "0.17.0" });
		expect(client.getServerCapabilities()).toHaveProperty("tools");
		await client.close();
	});

	it("initialize trae instrucciones que piden buscar en Regula antes de crear un componente", async () => {
		const client = await connect();
		const instructions = client.getInstructions() ?? "";
		expect(instructions).toContain("`search`");
		expect(instructions).toContain("`list_components`");
		expect(instructions).toMatch(/Before you create a component/);
		expect(instructions).toContain("`list_changes`");
		expect(instructions).toContain("A new app starts with `get_guide` and the name `install`");
		expect(instructions).toContain(
			"Before you compose a page, call `list_standards` with `area: composition` and `detail`",
		);
		expect(instructions).not.toMatch(/recipe/);
		expect(instructions).toContain("`node_modules` or the lockfile");
		await client.close();
	});

	it("tools/list devuelve las nueve herramientas, todas de solo lectura", async () => {
		const client = await connect();
		const { tools } = await client.listTools();
		expect(tools.map((t) => t.name)).toEqual(TOOLS.map((t) => t.name));
		expect(tools).toHaveLength(9);
		for (const t of tools) {
			expect(t.annotations?.readOnlyHint, t.name).toBe(true);
			expect(t.annotations?.openWorldHint, t.name).toBe(false);
		}
		await client.close();
	});

	it("`lang` pide los datos en su idioma, y sin él van en español", async () => {
		const asked: string[] = [];
		const load = async (lang: string) => {
			asked.push(lang);
			return data;
		};
		const transport = new StreamableHTTPClientTransport(new URL(URL_MCP), {
			fetch: (input, init) => handle(new Request(input, init), { load }),
		});
		const client = new Client({ name: "test", version: "0.0.0" });
		await client.connect(transport);
		await client.callTool({ name: "get_standard", arguments: { id: "CMP-001" } });
		await client.callTool({ name: "get_standard", arguments: { id: "CMP-001", lang: "en" } });
		await client.close();
		expect(asked).toEqual(["es", "en"]);
	});

	it("un GET responde 405 con un enlace a la guía", async () => {
		const response = await handle(new Request(URL_MCP), options);
		expect(response.status).toBe(405);
		expect(response.headers.get("Allow")).toBe("POST");
		expect(await response.text()).toContain("https://regula.jotis.me/start/mcp/");
	});
});

describe("una llamada con éxito y, si tiene parámetros, otra con error por herramienta", () => {
	const cases: {
		name: string;
		ok: Record<string, unknown>;
		okText: string;
		/** A tool without parameters has no call that can go wrong. */
		bad?: Record<string, unknown>;
		badText?: string;
	}[] = [
		{ name: "list_standards", ok: {}, okText: "NAM-001", bad: { area: "marketing" }, badText: "naming" },
		{
			name: "get_standard",
			ok: { id: "git-001" },
			okText: "GIT-001",
			bad: { id: "NAM-999" },
			badText: "list_standards",
		},
		{
			name: "list_components",
			ok: { group: "acciones" },
			okText: "Button",
			bad: { group: "nada" },
			badText: "acciones",
		},
		{
			name: "get_component",
			ok: { name: "button" },
			okText: "hierarchy",
			bad: { name: "Botón" },
			badText: "Button",
		},
		{
			name: "search_tokens",
			ok: { query: "text-secondary" },
			okText: "text-secondary",
			bad: {},
			badText: "query",
		},
		{ name: "search_icons", ok: { query: "search-lg" }, okText: "SearchLg", bad: {}, badText: "query" },
		{ name: "search", ok: { query: "dominio inverso" }, okText: "NAM-001", bad: {}, badText: "query" },
		{
			name: "list_changes",
			ok: { from: "^0.16.2" },
			okText: "0.17.0",
			bad: { from: "latest" },
			badText: VERSION,
		},
		{
			name: "get_guide",
			ok: { name: "install" },
			okText: "@tailwindcss/postcss",
			bad: { name: "instalar" },
			badText: "brand, install, mcp, typography, update",
		},
	];

	for (const c of cases)
		it(c.name, async () => {
			const client = await connect();
			const success = await client.callTool({ name: c.name, arguments: c.ok });
			expect(success.isError).toBeFalsy();
			expect(text(success)).toContain(c.okText);
			if (c.bad) {
				const failure = await client.callTool({ name: c.name, arguments: c.bad });
				expect(failure.isError, "error de herramienta, no de protocolo").toBe(true);
				expect(text(failure)).toContain(c.badText);
			}
			await client.close();
		});

	it("cubre todas las herramientas", () => {
		expect(cases.map((c) => c.name)).toEqual(TOOLS.map((t) => t.name));
	});

	it("un límite fuera de rango es un error de herramienta que nombra el parámetro", async () => {
		const client = await connect();
		const result = await client.callTool({
			name: "search_tokens",
			arguments: { query: "text", limit: 500 },
		});
		expect(result.isError).toBe(true);
		expect(text(result)).toContain("limit");
		await client.close();
	});

	it("un texto de más de 200 caracteres es un error de herramienta que nombra el parámetro", async () => {
		const client = await connect();
		const result = await client.callTool({
			name: "get_component",
			arguments: { name: "a".repeat(201) },
		});
		expect(result.isError).toBe(true);
		expect(text(result)).toContain("name");
		await client.close();
	});
});

// SEC-020 (A10): on a broken input or a failure, the server answers with a generic error, with no traces or paths
describe("errores sin trazas (SEC-020)", () => {
	const post = (body: string) =>
		handle(
			new Request(URL_MCP, {
				method: "POST",
				headers: {
					"content-type": "application/json",
					accept: "application/json, text/event-stream",
				},
				body,
			}),
			options,
		);
	/** A stack trace or a file path of the server. */
	const LEAK = /\n\s+at |node_modules|[A-Za-z]:\\|\/src\/|\.ts:\d+/;

	it("un cuerpo que no es JSON es un error JSON-RPC de parseo, sin traza", async () => {
		const response = await post("{ esto no es JSON");
		expect(response.status).toBe(400);
		const body = await response.text();
		expect(JSON.parse(body)).toMatchObject({ jsonrpc: "2.0", error: { code: -32700 } });
		expect(body).not.toMatch(LEAK);
	});

	it("un cuerpo de más de 4 MB se rechaza con 413 sin leerlo entero", async () => {
		const response = await post(`"${"x".repeat(4 * 1024 * 1024)}"`);
		expect(response.status).toBe(413);
		expect(await response.text()).not.toMatch(LEAK);
	});

	it("con 4 mensajes se rechaza entera, dice el límite y no carga datos; la petición más cara pesa menos de 500 kB", async () => {
		const call = (id: number) => ({
			jsonrpc: "2.0",
			id,
			method: "tools/call",
			params: { name: "list_changes", arguments: { from: "0.0.1" } },
		});
		const batch = (n: number) => JSON.stringify(Array.from({ length: n }, (_, i) => call(i + 1)));
		let loads = 0;
		const send = (n: number) =>
			handle(
				new Request(URL_MCP, {
					method: "POST",
					headers: {
						"content-type": "application/json",
						accept: "application/json, text/event-stream",
					},
					body: batch(n),
				}),
				{
					load: async () => {
						loads++;
						return data;
					},
				},
			);
		const refused = await send(4);
		expect(refused.status).toBe(400);
		expect((await refused.json()).error.message).toContain("at most 3 messages");
		expect(loads).toBe(0);
		const answered = await send(3);
		expect(answered.status).toBe(200);
		const body = await answered.text();
		expect(JSON.parse(body)).toHaveLength(3);
		expect(Buffer.byteLength(body)).toBeLessThan(500_000);
	});

	it("si los datos no cargan, la herramienta da un error con el mensaje y sin la traza", async () => {
		const failing = {
			load: async () => {
				throw new Error("No se pudo descargar /components.json");
			},
		};
		const transport = new StreamableHTTPClientTransport(new URL(URL_MCP), {
			fetch: (input, init) => handle(new Request(input, init), failing),
		});
		const client = new Client({ name: "test", version: "0.0.0" });
		await client.connect(transport);
		const result = await client.callTool({ name: "list_components", arguments: {} });
		expect(result.isError).toBe(true);
		expect(text(result)).toBe("list_components failed: No se pudo descargar /components.json");
		expect(text(result)).not.toMatch(LEAK);
		await client.close();
	});
});

describe("dataOrigin", () => {
	const preview = {
		VERCEL: "1",
		VERCEL_URL: "regula-abc.vercel.app",
		VERCEL_BRANCH_URL: "regula-git-x.vercel.app",
	};
	it.each([
		["https://regula.jotis.me/mcp", preview, "https://regula.jotis.me"],
		["https://ajeno.example/mcp", preview, "https://regula.jotis.me"],
		["https://localhost/mcp", preview, "https://regula.jotis.me"],
		["https://regula-abc.vercel.app/mcp", preview, "https://regula-abc.vercel.app"],
		["https://regula-git-x.vercel.app/mcp", preview, "https://regula-git-x.vercel.app"],
		["https://otra-app.vercel.app/mcp", preview, "https://regula.jotis.me"],
		["http://localhost:4321/mcp", {}, "http://localhost:4321"],
		["https://ajeno.example/mcp", {}, "https://regula.jotis.me"],
	])("%s con %o lee de %s", (url, env, origin) => {
		expect(dataOrigin(new URL(url), env)).toBe(origin);
	});
});

describe("loadData", () => {
	const files: Record<string, unknown> = {
		"/standards.json": data.standards,
		"/components.json": data.components,
		"/tokens.json": data.tokens,
		"/icons.json": data.icons,
		"/changes.json": data.changes,
		"/guides.json": data.guides,
	};

	it("descarga los seis JSON del mismo origen y los guarda", async () => {
		const asked: string[] = [];
		const get = async (url: string) => {
			asked.push(url);
			return Response.json(files[new URL(url).pathname]);
		};
		const first = await loadData("https://a.example", "es", get);
		await loadData("https://a.example", "es", get);
		expect(first.standards.version).toBe(VERSION);
		expect(asked.sort()).toEqual(
			Object.keys(files)
				.map((p) => `https://a.example${p}`)
				.sort(),
		);
	});

	it("un fallo no se guarda: la siguiente petición lo vuelve a intentar", async () => {
		let up = false;
		const get = async (url: string) =>
			up ? Response.json(files[new URL(url).pathname]) : new Response("no", { status: 503 });
		await expect(loadData("https://b.example", "es", get)).rejects.toThrow(/503/);
		up = true;
		await expect(loadData("https://b.example", "es", get)).resolves.toHaveProperty("tokens");
	});
});
