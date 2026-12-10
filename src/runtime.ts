/**
 * Minimal structural types for the runtime objects the factory receives.
 *
 * The plugin is bundled against the Harness's own React instance and UI
 * primitives package, which are supplied through the loader's `require` at
 * call time — so they cannot be imported, only described. These interfaces
 * cover exactly the surface this plugin touches; widen them when the plugin
 * starts using more.
 */

import type { LocaleDict, TokenMap } from './types';

/** A React function component. */
export type Component = (props: never) => unknown;

/** The slice of the React package used here. */
export interface ReactLike {
  createElement(
    type: unknown,
    props?: Record<string, unknown> | null,
    ...children: unknown[]
  ): unknown;
  useState<T>(initial: T | (() => T)): [T, (next: T | ((prev: T) => T)) => void];
}

/** The slice of `@deepseek-ai/dsh-client-ui-primitives` used here. */
export interface PrimitivesLike {
  Menu: unknown;
  IconChevronDownOutlineRegular: unknown;
}

/** A single Settings row contributed to the `settings.general.item` slot. */
export interface SlotDefinition {
  name: string;
  id: string;
  order: number;
  locale: string;
  inject: () => Record<string, unknown>;
}

/** The Cordis plugin context, narrowed to what this plugin injects. */
export interface PluginContext {
  effect(execute: () => void | (() => void), label?: string): () => void;
  theme: {
    overrideTokens(id: string, tokens: TokenMap): () => void;
  };
  slots: {
    inject(name: string, register: () => void): void;
    register(definition: SlotDefinition, component: unknown): () => void;
  };
  locale: {
    register(namespace: string, language: string, dictionary: LocaleDict): () => void;
  };
}

/** Translator handed to a slot component by the locale service. */
export type TranslateFn = (key: string) => string;
