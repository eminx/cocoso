import React from 'react';
import { HexColorPicker, HexColorInput } from 'react-colorful';
import { Trans } from 'react-i18next';

import { Box, Button, Center, Flex, Text } from '/imports/ui/core';
import Menu from '/imports/ui/generic/Menu';

export interface HexColorPickerProps {
  color?: string;
  minLightness?: number;
  onChange?: (color: any) => void;
  presetColors?: string[];
}

interface Rgb {
  r: number;
  g: number;
  b: number;
}

interface Oklch {
  c: number;
  h: number;
  l: number;
}

const parseHexColor = (value?: string): Rgb | null => {
  if (!value) return null;
  let hex = value.trim().replace(/^#/, '');
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((char) => char + char)
      .join('');
  }
  if (!/^[0-9a-f]{6}$/i.test(hex)) return null;
  return {
    r: parseInt(hex.slice(0, 2), 16) / 255,
    g: parseInt(hex.slice(2, 4), 16) / 255,
    b: parseInt(hex.slice(4, 6), 16) / 255,
  };
};

const rgbToHex = ({ r, g, b }: Rgb) =>
  `#${[r, g, b]
    .map((channel) =>
      Math.round(Math.min(1, Math.max(0, channel)) * 255)
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`;

const toLinear = (channel: number) =>
  channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

const linearToSrgb = (channel: number) =>
  channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055;

// sRGB -> OKLCH (L is 0–1, C is chroma, h is degrees).
const rgbToOklch = ({ r, g, b }: Rgb): Oklch => {
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);

  const l = Math.cbrt(
    0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb
  );
  const m = Math.cbrt(
    0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb
  );
  const s = Math.cbrt(
    0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb
  );

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const b2 = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const c = Math.hypot(a, b2);
  const hue = (Math.atan2(b2, a) * 180) / Math.PI;

  return { c, h: hue < 0 ? hue + 360 : hue, l: L };
};

// OKLCH -> linear-light sRGB. Values outside 0–1 are out of gamut.
const oklchToLinearRgb = ({ c, h, l }: Oklch) => {
  const radians = (h * Math.PI) / 180;
  const a = c * Math.cos(radians);
  const b = c * Math.sin(radians);

  const l1 = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m1 = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s1 = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [
    4.0767416621 * l1 - 3.3077115913 * m1 + 0.2309699292 * s1,
    -1.2684380046 * l1 + 2.6097574011 * m1 - 0.3413193965 * s1,
    -0.0041960863 * l1 - 0.7034186147 * m1 + 1.707614701 * s1,
  ];
};

const isInSrgbGamut = (rgb: number[]) =>
  rgb.every((channel) => channel >= -0.0001 && channel <= 1.0001);

// Highest chroma that still renders in sRGB at this lightness and hue.
const maxChroma = (l: number, h: number) => {
  let low = 0;
  let high = 0.4;
  for (let i = 0; i < 24; i += 1) {
    const mid = (low + high) / 2;
    if (isInSrgbGamut(oklchToLinearRgb({ c: mid, h, l }))) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return low;
};

const oklchToHex = ({ c, h, l }: Oklch) => {
  const clampedChroma = Math.min(c, maxChroma(l, h) * 0.98);
  const [r, g, b] = oklchToLinearRgb({ c: clampedChroma, h, l }).map(
    linearToSrgb
  );
  return rgbToHex({ r, g, b });
};

const clampColorLightness = (color: string, minLightness?: number) => {
  if (minLightness === undefined || typeof color !== 'string') return color;
  const rgb = parseHexColor(color);
  if (!rgb) return color;
  const oklch = rgbToOklch(rgb);
  const minL = minLightness / 100;
  if (oklch.l >= minL) return color;
  return oklchToHex({ ...oklch, l: minL });
};

export default function GenericColorPicker({
  color,
  minLightness,
  onChange,
  presetColors,
}: HexColorPickerProps) {
  const displayColor = clampColorLightness(color ?? '', minLightness);

  const handleChange = (nextColor: string) => {
    onChange?.(clampColorLightness(nextColor, minLightness));
  };

  return (
    <>
      <Menu
        button={
          <Box
            bg={displayColor}
            p="4"
            css={{ border: '1px solid #ccc', borderRadius: '4px' }}
          >
            <Button
              size="xs"
              variant="ghost"
              css={{
                color: 'var(--cocoso-colors-theme-600)',
                backgroundColor: 'rgba(255,255,255, 0.6)',
              }}
            >
              <Trans i18nKey="admin:design.color.pick" />
            </Button>
          </Box>
        }
      >
        <Box px="2">
          <HexColorPicker
            className="hex-color-picker"
            color={displayColor}
            onChange={handleChange}
          />
          <Center mt="2">
            <Flex align="center" gap="1">
              <Text color="gray.500">#</Text>
              <HexColorInput
                className="hex-color-picker-input"
                color={displayColor}
                onChange={handleChange}
              />
              <Text css={{ visibility: 'hidden' }}>#</Text>
            </Flex>
          </Center>
          {presetColors && presetColors.length > 0 && (
            <Box
              mt="3"
              css={{
                display: 'grid',
                gap: '0.25rem',
                gridTemplateColumns: 'repeat(6, 1.75rem)',
                justifyContent: 'center',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              {presetColors.map((preset) => {
                const isSelected =
                  displayColor?.toLowerCase() === preset.toLowerCase();

                return (
                  <Box
                    as="button"
                    type="button"
                    key={preset}
                    title={preset}
                    aria-label={preset}
                    onClick={() => handleChange(preset)}
                    css={{
                      appearance: 'none',
                      backgroundColor: preset,
                      border: isSelected
                        ? '2px solid var(--cocoso-colors-theme-500)'
                        : '1px solid #ccc',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      height: '1.75rem',
                      padding: 0,
                      width: '1.75rem',
                    }}
                  />
                );
              })}
            </Box>
          )}
        </Box>
      </Menu>
    </>
  );
}
