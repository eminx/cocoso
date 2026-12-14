import { Meteor } from 'meteor/meteor';
import React from 'react';
import { Helmet } from 'react-helmet';

const publicSettings = Meteor?.settings?.public;

export interface HelmetHybridProps {
  Host: any;
}

export default function HelmetHybrid({ Host }: HelmetHybridProps) {
  if (!Host) {
    return null;
  }
  const lang = Host.settings?.lang;
  const fontFamilies = Array.from(
    new Set(
      [
        Host?.theme?.body?.fontFamily,
        Host?.theme?.menu?.fontFamily,
        Host?.theme?.heading?.fontFamily,
      ].filter(Boolean)
    )
  );

  const fontHrefs = fontFamilies.map(
    (fontFamily) =>
      `https://fonts.googleapis.com/css2?family=${fontFamily}:ital,wght@0,300;0,400;0,500;0,700;1,400&display=swap`
  );

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{Host.settings?.name}</title>
      <link rel="canonical" href={`https://${Host.host}`} />

      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin />
      {fontHrefs.map((href) => (
        <link key={href} href={href} rel="stylesheet" />
      ))}

      <link
        rel="android-chrome-192x192"
        sizes="192x192"
        href={`${publicSettings.iconsBaseUrl}/android-chrome-192x192.png`}
      />
      <link
        rel="android-chrome-512x512"
        sizes="512x512"
        href={`${publicSettings.iconsBaseUrl}/android-chrome-512x512.png`}
      />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={`${publicSettings.iconsBaseUrl}/apple-touch-icon.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${publicSettings.iconsBaseUrl}/favicon-32x32.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={`${publicSettings.iconsBaseUrl}/favicon-16x16.png`}
      />
    </Helmet>
  );
}
