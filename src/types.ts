/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum DesignEngine {
  MINIMALIST = "minimalist",
  FUTURISTIC = "futuristic",
  EDITORIAL = "editorial",
  BRUTALIST = "brutalist",
}

export interface EngineOption {
  id: DesignEngine;
  name: string;
  description: string;
  previewColor: string;
  recipe: string;
}

export interface GeneratedSite {
  html: string;
  css: string;
  explanation: string;
}

export type AppStage = "landing" | "selection" | "builder";
