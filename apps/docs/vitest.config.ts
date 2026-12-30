/// <reference types="vitest/config" />
import { getViteConfig } from "astro/config";

// Astro's Vite config, to be able to render .astro components in the tests (container API)
// `testTimeout`: the tests that load modules of the interactive example go over the default 5 s on the CI runners,
// and locally when turbo runs the build and the types at the same time.
export default getViteConfig({ test: { include: ["test/**/*.test.ts"], testTimeout: 30_000 } });
