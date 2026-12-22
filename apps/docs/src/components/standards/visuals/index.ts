// The drawn examples of the standards: a rule names one in `visual` (content/standards/*.yaml). A drawing paints only
// the specimen; its verdict and its caption come from the YAML. A test checks that each one exists and is used.
import type { ReactNode } from "react";

export const VISUALS: Record<string, () => ReactNode> = {};
