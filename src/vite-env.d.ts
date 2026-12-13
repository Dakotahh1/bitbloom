/// <reference types="svelte" />
/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
declare const __BUILD_DATE__: string;

interface ImportMetaEnv {
  /** The ranking server. Without it the ranking stays hidden. */
  readonly VITE_RANKING_URL?: string;
}
