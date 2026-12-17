import { createThemeCss, type SchemeVariant } from "@authentiq-tech/tokens";

export interface ThemeStyleProps {
  /**
   * Selector for the element that carries the custom theme, e.g. `:root[data-tenant="ngoma"]`.
   * That element must also carry `data-mode` (and `data-contrast` if used).
   */
  selector: string;
  /** Seed color, e.g. a tenant's brand color. All M3 roles are generated from it. */
  seed: string;
  variant?: SchemeVariant;
  nonce?: string;
}

const HEX = /^#[0-9a-fA-F]{6}$/;
const UNSAFE_SELECTOR = /[{}<>;]/;

/**
 * Server Component that renders a generated M3 color scheme for a runtime seed (tenant branding).
 * Keeps the color math (Material Color Utilities) on the server.
 */
export function ThemeStyle({ selector, seed, variant = "tonal-spot", nonce }: ThemeStyleProps) {
  if (!HEX.test(seed)) throw new Error(`ThemeStyle: seed must be a #rrggbb color, got "${seed}"`);
  if (UNSAFE_SELECTOR.test(selector)) throw new Error("ThemeStyle: selector contains unsafe characters");
  return <style nonce={nonce} dangerouslySetInnerHTML={{ __html: createThemeCss(selector, seed, variant) }} />;
}

export { createThemeCss };
