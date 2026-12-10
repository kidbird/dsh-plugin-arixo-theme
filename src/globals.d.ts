/**
 * Ambient declarations for the browser globals this bundle talks to.
 *
 * The client bundle is NOT an ES module at runtime: it is a plain script that
 * registers a factory with the Harness module loader, which then calls
 * `factory(require)` with a CommonJS-shaped `require`. Everything below is the
 * slice of that contract this plugin actually uses.
 */

/** One bundle registration handed to `window.__ModuleLoader__.load`. */
export interface ModuleLoaderEntry {
  id: string;
  factory(require: (specifier: string) => unknown): unknown;
}

export interface ModuleLoader {
  load(entry: ModuleLoaderEntry): void;
}

declare global {
  interface Window {
    __ModuleLoader__: ModuleLoader;
  }
}
