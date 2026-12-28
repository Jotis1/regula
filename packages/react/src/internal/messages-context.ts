"use client";

import { createContext } from "react";
import type { Messages } from "../messages/es.js";

/** The catalog of the nearest `RegulaMessages`. Without the Spanish one, for who reads one text and must not carry them all. */
export const MessagesContext = createContext<Messages | undefined>(undefined);
