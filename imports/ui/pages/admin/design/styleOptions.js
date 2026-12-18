import React from 'react';
import { Trans } from 'react-i18next';

export const borderRadiusOptions = [
  { label: 'none', value: '0' },
  { label: 'tiny', value: '0.25rem' },
  { label: 'small', value: '0.5rem' },
  { label: 'medium', value: '0.8rem' },
  { label: 'large', value: '1.25rem' },
  { label: 'xlarge', value: '2rem' },
];

export const borderStyleOptions = [
  { label: 'Solid', value: 'solid' },
  { label: 'Dotted', value: 'dotted' },
  { label: 'Dashed', value: 'dashed' },
  { label: 'Double', value: 'double' },
  { label: 'Groove', value: 'groove' },
  { label: 'Ridge', value: 'ridge' },
  { label: 'Inset', value: 'inset' },
  { label: 'Outset', value: 'outset' },
];

export const borderWidthOptions = [
  { label: 'thin', value: '1px' },
  { label: 'medium', value: '2px' },
  { label: 'thick', value: '4px' },
];

export const defaultMenuStyle = {
  backgroundColor: 'var(--cocoso-colors-theme-50)',
  borderColor: 'var(--cocoso-colors-theme-200)',
  color: 'var(--cocoso-colors-theme-700)',
  fontStyle: 'normal',
  fontWeight: 'normal',
  textTransform: 'none',
};

export const fontOptions = [
  {
    label: 'Amarna',
    value: 'Amarna',
  },
  {
    label: 'Apfel Grotezk',
    value: 'Apfel+Grotezk',
  },
  {
    label: 'Aspekta',
    value: 'Aspekta',
  },
  {
    label: 'Basically A Mono',
    value: 'Basically+A+Mono',
  },
  {
    label: 'Cascadia Mono', // mono
    value: 'Cascadia+Mono',
  },
  {
    label: 'Clarity City',
    value: 'Clarity+City',
  },
  {
    label: 'Figtree',
    value: 'Figtree',
  },
  {
    label: 'Geist',
    value: 'Geist',
  },
  {
    label: 'Geist Mono', // mono
    value: 'Geist+Mono',
  },
  {
    label: 'Geist Pixel Circle',
    value: 'Geist+Pixel+Circle',
  },
  {
    label: 'Geist Pixel Grid',
    value: 'Geist+Pixel+Grid',
  },
  {
    label: 'Geist Pixel Line',
    value: 'Geist+Pixel+Line',
  },
  {
    label: 'Geist Pixel Square',
    value: 'Geist+Pixel+Square',
  },
  {
    label: 'Geist Pixel Triangle',
    value: 'Geist+Pixel+Triangle',
  },
  {
    label: 'Geist Serif',
    value: 'Geist+Serif',
  },
  {
    label: 'Geist Serif Heart',
    value: 'Geist+Serif+Heart',
  },
  {
    label: 'Geist Serif Square',
    value: 'Geist+Serif+Square',
  },
  {
    label: 'Geist Serif Triangle',
    value: 'Geist+Serif+Triangle',
  },
  {
    label: 'Giphurs',
    value: 'Giphurs',
  },
  {
    label: 'Host Grotesk',
    value: 'Host+Grotesk',
  },
  {
    label: 'Inclusive Sans',
    value: 'Inclusive+Sans',
  },
  {
    label: 'Inconsolata', // mono
    value: 'Inconsolata',
  },
  {
    label: 'Instrument Sans',
    value: 'Instrument+Sans',
  },
  {
    label: 'Inter',
    value: 'Inter',
  },
  {
    label: 'League Spartan',
    value: 'League+Spartan',
  },
  {
    label: 'Literata',
    value: 'Literata',
  },
  {
    label: 'Necto Mono', // mono
    value: 'Necto+Mono',
  },
  {
    label: 'Noto Sans',
    value: 'Noto+Sans',
  },
  {
    label: 'Open Sans',
    value: 'Open+Sans',
  },
  {
    label: 'Opening Hours Sans',
    value: 'Opening+Hours+Sans',
  },
  {
    label: 'Overused Grotesk',
    value: 'Overused+Grotesk',
  },
  {
    label: 'Radio Canada',
    value: 'Radio+Canada',
  },
  {
    label: 'Raleway',
    value: 'Raleway',
  },
  {
    label: 'Roboto',
    value: 'Roboto',
  },
  {
    label: 'Ronzino',
    value: 'Ronzino',
  },
  {
    label: 'Sarabun',
    value: 'Sarabun',
  },
  {
    label: 'Ubuntu Sans',
    value: 'Ubuntu+Sans',
  },
  {
    label: 'Ubuntu Sans Mono', // mono
    value: 'Ubuntu+Sans+Mono',
  },
  {
    label: 'Uncut Sans',
    value: 'Uncut+Sans',
  },
  {
    label: 'Work Sans',
    value: 'Work+Sans',
  },
];

export const fontSizeOptions = [
  { label: 'smallest', value: '10px' },
  { label: 'smaller', value: '12px' },
  { label: 'small', value: '14px' },
  { label: 'medium', value: '16px' },
  { label: 'large', value: '18px' },
  { label: 'larger', value: '20px' },
  { label: 'largest', value: '24px' },
];

export const fontStyleOptions = [
  { label: 'Normal', value: 'normal' },
  { label: 'Italic', value: 'italic' },
];

export const layoutOptions = [
  {
    label: (
      <Trans i18nKey="admin:design.header.center">
        Both centered, Logo on top
      </Trans>
    ),
    value: 'center',
  },
  {
    label: (
      <Trans i18nKey="admin:design.header.left">Logo left, Menu right</Trans>
    ),
    value: 'left',
  },
  {
    label: (
      <Trans i18nKey="admin:design.header.right">Logo right, Menu left</Trans>
    ),
    value: 'right',
  },
];

export const textTransformOptions = [
  { label: 'None', value: 'none' },
  { label: 'Uppercase', value: 'uppercase' },
  { label: 'Lowercase', value: 'lowercase' },
  { label: 'Capitalize', value: 'capitalize' },
];

export const backgroundColorPresets = [
  '#FAF7F2', // Warm Ivory
  '#EEF4EA', // Soft Sage
  '#EAF2F7', // Mist Blue
  '#F9EEF0', // Blush Rose
  '#F2EEF9', // Pale Lavender
  '#F5EFE4', // Warm Sand
  '#E6D8BF', // Golden Sand
  '#D2E2C9', // Sage Green
  '#CCE1F0', // Sky Blue
  '#EFD2D9', // Dusty Rose
  '#DDD2F0', // Soft Lilac
  '#DED8CE', // Warm Stone
];

export const themeOptions = [
  {
    label: <Trans i18nKey="admin:design.theme.options.gray" />,
    value: 'gray',
  },
  {
    label: <Trans i18nKey="admin:design.theme.options.custom" />,
    value: 'custom',
  },
];

export const getGrayTheme = (theme) => ({
  hue: theme?.hue, // Keep for potential reverse case
  variant: 'gray',
  body: {
    backgroundColor: 'var(--cocoso-colors-gray-100)',
    backgroundImage: 'none',
    backgroundRepeat: 'no-repeat',
    borderRadius: theme?.body?.borderRadius,
    fontFamily: theme?.body?.fontFamily || 'sans-serif',
  },
  heading: theme?.heading,
  logo: theme?.logo,
  menu: {
    backgroundColor: 'var(--cocoso-colors-gray-50)',
    borderColor: 'var(--cocoso-colors-gray-200)',
    borderRadius: theme?.menu?.borderRadius || '0.25rem',
    borderStyle: theme?.menu?.borderStyle || 'solid',
    borderWidth: theme?.menu?.borderWidth || '0px',
    color: 'var(--cocoso-colors-gray-800)',
    fontFamily: theme?.menu?.fontFamily,
    fontStyle: theme?.menu?.fontStyle || 'normal',
    fontSize: theme?.menu?.fontSize,
    textTransform: theme?.menu?.textTransform || 'none',
  },
});

export const getCustomTheme = (theme) => ({
  hue: theme?.hue, // Keep for potential reverse case
  variant: 'custom',
  body: {
    backgroundColor: 'var(--cocoso-colors-theme-100)',
    backgroundImage: 'none',
    backgroundRepeat: 'no-repeat',
    borderRadius: theme?.body?.borderRadius || '0.25rem',
    fontFamily: theme?.body?.fontFamily || 'sans-serif',
  },
  heading: theme?.heading,
  logo: theme?.logo,
  menu: {
    backgroundColor: 'var(--cocoso-colors-theme-50)',
    borderColor: 'var(--cocoso-colors-theme-200)',
    borderRadius: theme?.menu?.borderRadius || '0.25rem',
    borderStyle: theme?.menu?.borderStyle || 'solid',
    borderWidth: theme?.menu?.borderWidth || '0px',
    color: 'var(--cocoso-colors-theme-800)',
    fontFamily: theme?.menu?.fontFamily,
    fontStyle: theme?.menu?.fontStyle || 'normal',
    fontSize: theme?.menu?.fontSize,
    textTransform: theme?.menu?.textTransform || 'none',
  },
});
