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
  return (
    <Helmet>
      <title>{Host.settings?.name}</title>
      <link rel="canonical" href={`https://${Host.host}`} />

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
