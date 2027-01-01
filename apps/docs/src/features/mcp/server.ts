// The MCP server (spec mcp-server): stateless Streamable HTTP over Web `Request`/`Response`, so it runs on Vercel and
// in a test with no network. A server and a transport are created per request and nothing is kept between requests.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { readRequestBody } from "@modelcontextprotocol/sdk/server/requestBody.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import type { Lang } from "../../lib/i18n";
import { API_VERSION } from "./contract";
import type { RegulaData } from "./data";
import { langParam, TOOLS } from "./tools";

export interface McpOptions {
	/** The data, loaded the first time a tool needs it: `initialize` and `tools/list` do not fetch anything. */
	load: (lang: Lang) => Promise<RegulaData>;
}

export const SERVER_NAME = "regula";
const GUIDE = "https://regula.jotis.me/start/mcp/";

/** Sent with `initialize`: without it an agent never decides to search, and builds what Regula already has (AGT-013). */
export const INSTRUCTIONS =
	"Regula is the design system and the rulebook of the jotis.me suite. A new app starts with `get_guide` and the name `install`: what to install, the style sheet and the layout. Before you compose a page, call `list_standards` with `area: composition` and `detail`: they say what to decide, not what the page looks like, and no two pages should come out the same. In every standard, `must` is mandatory and `should` is a recommendation that you can depart from with a reason. Before you create a component, a screen or a style, search Regula with `search` or `list_components`, read the card with `get_component`, and use what exists, composing it if needed. Create your own only when nothing fits, and say in the PR what you searched for. The standards, design rules included, are in `list_standards` (with `area` and `detail` to read a whole area) and `get_standard`: read them instead of guessing. Before you update Regula in an app, read the installed version (`node_modules` or the lockfile, not the range in `package.json`), call `list_changes` with it and read `get_guide` with the name `update`.";

export function createServer({ load }: McpOptions): McpServer {
	// The version it announces is the contract's, not the one of the packages it documents (VER-012)
	const server = new McpServer({ name: SERVER_NAME, version: API_VERSION }, { instructions: INSTRUCTIONS });
	for (const tool of TOOLS) {
		server.registerTool(
			tool.name,
			{
				title: tool.title,
				description: tool.description,
				inputSchema: { ...tool.inputSchema, lang: langParam },
				// Nothing here writes, deletes or calls another service (spec mcp-server, «Servidor MCP remoto»)
				annotations: {
					readOnlyHint: true,
					destructiveHint: false,
					idempotentHint: true,
					openWorldHint: false,
				},
			},
			async (args: Record<string, unknown>) => {
				try {
					const { text, isError } = tool.run(await load(args.lang as Lang), args);
					return { content: [{ type: "text" as const, text }], ...(isError ? { isError } : {}) };
				} catch (error) {
					const message = error instanceof Error ? error.message : String(error);
					return {
						content: [{ type: "text" as const, text: `${tool.name} failed: ${message}` }],
						isError: true,
					};
				}
			},
		);
	}
	return server;
}

/** Only `POST` carries MCP messages here; the rest is answered with a pointer to the guide. */
const notAllowed = () =>
	Response.json(
		{
			jsonrpc: "2.0",
			error: {
				code: -32000,
				message: `Method not allowed. Send MCP messages with POST. Guide: ${GUIDE}`,
			},
			id: null,
		},
		{ status: 405, headers: { Allow: "POST", Link: `<${GUIDE}>; rel="help"` } },
	);

/** Each message can run a tool and its answer adds up, so a few are enough. The SDK accepts 100. */
export const MAX_MESSAGES = 3;

/** Reads a copy: an unreadable body or one that is too big is answered by the transport. */
async function tooManyMessages(request: Request): Promise<boolean> {
	try {
		const body = await readRequestBody(request.clone());
		const messages: unknown = body.tooLarge ? null : JSON.parse(body.text);
		return Array.isArray(messages) && messages.length > MAX_MESSAGES;
	} catch {
		return false;
	}
}

export async function handle(request: Request, options: McpOptions): Promise<Response> {
	if (request.method !== "POST") return notAllowed();
	if (await tooManyMessages(request))
		return Response.json(
			{
				jsonrpc: "2.0",
				error: {
					code: -32600,
					message: `Invalid Request: at most ${MAX_MESSAGES} messages per request`,
				},
				id: null,
			},
			{ status: 400 },
		);
	const server = createServer(options);
	const transport = new WebStandardStreamableHTTPServerTransport({
		sessionIdGenerator: undefined,
		enableJsonResponse: true,
	});
	await server.connect(transport);
	try {
		return await transport.handleRequest(request);
	} finally {
		await server.close();
	}
}
