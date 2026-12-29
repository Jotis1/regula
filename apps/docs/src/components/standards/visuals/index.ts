// The drawn examples of the standards: a rule names one in `visual` (content/standards/*.yaml). A drawing paints only
// the specimen; its verdict and its caption come from the YAML. A test checks that each one exists and is used.
import type { ReactNode } from "react";
import { accessibility } from "./accessibility";
import { backgrounds } from "./backgrounds";
import { brand } from "./brand";
import { color } from "./color";
import { components } from "./components";
import { composition } from "./composition";
import { content } from "./content";
import { iconography } from "./iconography";
import { layout } from "./layout";
import { localization } from "./localization";
import { print } from "./print";
import { states } from "./states";
import { stream } from "./stream";
import { typography } from "./typography";

export const VISUALS: Record<string, () => ReactNode> = {
	...accessibility,
	...backgrounds,
	...brand,
	...color,
	...components,
	...composition,
	...content,
	...iconography,
	...layout,
	...localization,
	...print,
	...states,
	...stream,
	...typography,
};
