/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DesignEngine, EngineOption } from "./types";

export const ENGINES: EngineOption[] = [
  {
    id: DesignEngine.MINIMALIST,
    name: "Pure Minimalist",
    description: "Focus on white space, typography, and essential elements. Clean and trustworthy.",
    previewColor: "#f5f5f5",
    recipe: "Clean Utility / Minimal - Focus on SF Pro fonts, subtle grays, and 24px+ rounded corners."
  },
  {
    id: DesignEngine.FUTURISTIC,
    name: "Cyber Glass",
    description: "High-tech feel with glow effects, glassmorphism, and neon accents.",
    previewColor: "#050505",
    recipe: "Atmospheric / Immersive - Layered radial gradients, glass-morphism, and blue/orange neon glows."
  },
  {
    id: DesignEngine.EDITORIAL,
    name: "Modern Editorial",
    description: "Bold typography and dramatic layouts inspired by high-end fashion magazines.",
    previewColor: "#ffffff",
    recipe: "Magazine Hero - Massive typography (20vw+), tight line-height, and negative letter-spacing."
  },
  {
    id: DesignEngine.BRUTALIST,
    name: "Digital Brutalist",
    description: "Raw, unpolished, and high-energy contrast with thick borders and marquee effects.",
    previewColor: "#00ff00",
    recipe: "Brutalist / Creative Tool - Neon accents on white, numbered columns, and thick 1px borders."
  }
];
