// Perceptual theme palette.
//
// The host stores `theme.hue` as an HSL hue (0–360) because that is what the
// existing hue picker and persisted themes use. OKLCH hue angles are *not* the
// same (HSL 220° blue ≈ OKLCH 264°, HSL 60° yellow ≈ OKLCH 110°), so the hue is
// converted before generating the ramp. Converting keeps existing themes in the
// same colour family instead of silently shifting them.
//
// OKLCH lightness is perceptually uniform: the same step looks equally bright
// for every hue, unlike HSL where yellow at 50% reads much lighter than blue at
// 50%. Chroma is clamped to the sRGB gamut per hue/step so the browser never
// has to gamut-map the colour (which shifts hue and muddies the ramp).

// Lightness ramp tuned to keep the middle/dark steps readable instead of
// collapsing 500–900 toward black. The old HSL ramp had a wider, more even
// visual spread across the whole scale; these OKLCH values approximate that
// while staying perceptually uniform across hues.
const LIGHTNESS: Record<string, number> = {
  '50': 0.97,
  '100': 0.93,
  '200': 0.87,
  '300': 0.79,
  '400': 0.71,
  '500': 0.61,
  '600': 0.5,
  '700': 0.39,
  '800': 0.29,
  '900': 0.19,
};

// Target chroma per step. This roughly matches the saturation of the old
// hsl(hue, 80%, L) ramp, but is lowered towards white/black where sRGB cannot
// hold much chroma.
const CHROMA: Record<string, number> = {
  '50': 0.02,
  '100': 0.04,
  '200': 0.08,
  '300': 0.12,
  '400': 0.15,
  '500': 0.16,
  '600': 0.14,
  '700': 0.11,
  '800': 0.07,
  '900': 0.05,
};

const toLinear = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

// Linear-light sRGB for an OKLCH colour. Values outside 0–1 are out of gamut.
const oklchToLinearRgb = (lightness: number, chroma: number, hue: number) => {
  const radians = (hue * Math.PI) / 180;
  const a = chroma * Math.cos(radians);
  const b = chroma * Math.sin(radians);

  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};

const isInSrgbGamut = (rgb: number[]) =>
  rgb.every((channel) => channel >= -0.0001 && channel <= 1.0001);

// Highest chroma that still renders in sRGB at this lightness and hue.
const maxChroma = (lightness: number, hue: number) => {
  let low = 0;
  let high = 0.4;
  for (let i = 0; i < 24; i += 1) {
    const mid = (low + high) / 2;
    if (isInSrgbGamut(oklchToLinearRgb(lightness, mid, hue))) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return low;
};

// Pure HSL hue (s = 100%, l = 50%) as sRGB.
const hslHueToRgb = (hue: number) => {
  const h = ((hue % 360) + 360) % 360;
  const sector = h / 60;
  const x = 1 - Math.abs((sector % 2) - 1);

  if (sector < 1) return [1, x, 0];
  if (sector < 2) return [x, 1, 0];
  if (sector < 3) return [0, 1, x];
  if (sector < 4) return [0, x, 1];
  if (sector < 5) return [x, 0, 1];
  return [1, 0, x];
};

const hslHueToOklchHue = (hue: number) => {
  const [r, g, b] = hslHueToRgb(hue).map(toLinear);

  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);

  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const b2 = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const angle = (Math.atan2(b2, a) * 180) / Math.PI;
  return angle < 0 ? angle + 360 : angle;
};

const getThemeHue = (theme: any) => {
  const hue = Number(theme?.hue);
  return theme?.hue !== '' && Number.isFinite(hue) ? hue : 220;
};

const getFontDefinition = (fontFamily?: string) =>
  `${fontFamily?.replace(/\+/g, ' ') || 'Raleway'}, sans-serif`;

// Used by app chrome (admin panel, UserPopup, modals, etc.) so controls stay
// legible and consistent regardless of the host's themed body font.
const SYSTEM_FONT_DEFINITION =
  "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

// Generic heading font for headings that aren't using the host's selected
// heading font: Arial/Helvetica-like look with portable fallbacks.
const UI_HEADING_FONT_DEFINITION =
  "'Helvetica Neue', Helvetica, Arial, 'Liberation Sans', sans-serif";

// The gray variant reuses the same ramp with a tiny warm tint, so it needs no
// separate hardcoded palette. GRAY_HUE is an HSL hue like `theme.hue`.
const GRAY_HUE = 30;
const GRAY_CHROMA_SCALE = 0.08;

/**
 * Build one palette step from a stored HSL hue.
 * Exported so the hue picker can preview the exact colours the site will use.
 */
export const getThemeStepColor = (
  hslHue: number,
  step: string,
  chromaScale = 1
) => {
  const lightness = LIGHTNESS[step] ?? LIGHTNESS['500'];
  const chroma = (CHROMA[step] ?? CHROMA['500']) * chromaScale;
  const oklchHue = hslHueToOklchHue(hslHue);
  const clampedChroma = Math.min(chroma, maxChroma(lightness, oklchHue) * 0.98);

  return `oklch(${lightness} ${clampedChroma.toFixed(4)} ${oklchHue.toFixed(
    2
  )})`;
};

/**
 * Create a CSS string for the given theme.
 * Shared between SSR + client.
 */
export const getGlobalStyles = (theme: any): string => {
  const hue = getThemeHue(theme);
  const variant = theme?.variant;
  const isGray = variant === 'gray';
  const bodyFontDefinition = getFontDefinition(theme?.body?.fontFamily);
  const menuFontDefinition = getFontDefinition(theme?.menu?.fontFamily);
  const headingFontDefinition = getFontDefinition(theme?.heading?.fontFamily);

  const color = (step: string) =>
    getThemeStepColor(
      isGray ? GRAY_HUE : hue,
      step,
      isGray ? GRAY_CHROMA_SCALE : 1
    );

  return `
    :root {
      --cocoso-colors-theme-50: ${color('50')};
      --cocoso-colors-theme-100: ${color('100')};
      --cocoso-colors-theme-200: ${color('200')};
      --cocoso-colors-theme-300: ${color('300')};
      --cocoso-colors-theme-400: ${color('400')};
      --cocoso-colors-theme-500: ${color('500')};
      --cocoso-colors-theme-600: ${color('600')};
      --cocoso-colors-theme-700: ${color('700')};
      --cocoso-colors-theme-800: ${color('800')};
      --cocoso-colors-theme-900: ${color('900')};

      --cocoso-border-color: ${theme?.body?.borderColor || 'transparent'};
      --cocoso-border-radius: ${theme?.body?.borderRadius || '0'};
      --cocoso-border-style: ${theme?.body?.borderStyle || 'solid'};
      --cocoso-border-width: ${theme?.body?.borderWidth || '0px'};
      --cocoso-box-shadow: 1px 1px 0px rgba(205, 205, 205, 0.5), 1px 1px 3px rgba(55, 55, 55, 0.5);
      --cocoso-system-font-family: ${SYSTEM_FONT_DEFINITION};
      --cocoso-ui-heading-font-family: ${UI_HEADING_FONT_DEFINITION};
      --cocoso-theme-body-font-family: ${bodyFontDefinition};
      --cocoso-theme-menu-font-family: ${menuFontDefinition};
      --cocoso-theme-heading-font-family: ${headingFontDefinition};
      --cocoso-body-font-family: var(--cocoso-theme-body-font-family);
      --cocoso-menu-font-family: var(--cocoso-theme-menu-font-family);
      --cocoso-menu-font-size: ${theme?.menu?.fontSize || '16px'};
      /* Headings default to the host's chosen heading font. System-font
         contexts (admin, modals, popups) reset this to the UI heading font. */
      --cocoso-heading-font-family: var(--cocoso-theme-heading-font-family);
    }

    /* General UI defaults to the system stack; user-generated body content
       (e.g. .text-content and the Quill editor) opts into the themed body
       font instead. */
    body {
      font-family: var(--cocoso-system-font-family);
    }

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      font-family: var(--cocoso-heading-font-family);
    }

    #main-menu,
    #main-menu-info,
    .main-menu-item,
    .main-menu-info-item-text {
      font-family: var(--cocoso-menu-font-family);
    }

    /* App chrome: admin panel, UserPopup, app modals, etc. */
    .cocoso-system-font {
      --cocoso-menu-font-family: var(--cocoso-system-font-family);
      --cocoso-heading-font-family: var(--cocoso-ui-heading-font-family);
      font-family: var(--cocoso-system-font-family);
    }

    /* Re-opt into the host's heading font inside system-font contexts (or
       for other elements that should share the heading font). */
    .cocoso-heading-font {
      --cocoso-heading-font-family: var(--cocoso-theme-heading-font-family);
      font-family: var(--cocoso-heading-font-family);
    }

    /* Opt into the host's body font (e.g. entry subtitles). */
    .cocoso-body-font {
      --cocoso-heading-font-family: var(--cocoso-theme-body-font-family);
      font-family: var(--cocoso-body-font-family);
    }

    /* Opt back into the host's themed fonts (e.g. admin design previews). */
    .cocoso-theme-font {
      --cocoso-body-font-family: var(--cocoso-theme-body-font-family);
      --cocoso-menu-font-family: var(--cocoso-theme-menu-font-family);
      --cocoso-heading-font-family: var(--cocoso-theme-heading-font-family);
      font-family: var(--cocoso-body-font-family);
    }
  `;
};

/**
 * CLIENT-SIDE: inject or update the <style id="global-theme"> tag.
 */
export const applyGlobalStyles = (theme: any) => {
  if (typeof document === 'undefined') return; // SSR safety

  const css = getGlobalStyles(theme);

  let tag = document.getElementById('global-theme') as HTMLStyleElement | null;
  if (!tag) {
    tag = document.createElement('style');
    tag.id = 'global-theme';
    document.head.appendChild(tag);
  }

  // Always overwrite completely for deterministic reactivity
  tag.innerHTML = css;
};

export const cocosoReactSelectAdapter = (base: any) => ({
  ...base,
  borderRadius: 'var(--cocoso-border-radius)',
  borderColor: 'var(--cocoso-colors-theme-200)',
  ':hover': {
    borderColor: 'var(--cocoso-colors-theme-300)',
  },
  ':focus': {
    borderColor: 'var(--cocoso-colors-theme-500)',
  },
});
