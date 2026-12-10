import React from 'react';
import { useAtomValue } from 'jotai';
import { Trans } from 'react-i18next';

import { currentHostAtom, pageTitlesAtom } from '/imports/state';
import { Box, Center } from '/imports/ui/core';
import Header from '/imports/ui/layout/Header';

import MenuDesign from './MenuDesign';

export default function HeaderDesign() {
  const currentHost = useAtomValue(currentHostAtom);
  const pageTitles = useAtomValue(pageTitlesAtom);

  const body = currentHost?.theme?.body;

  return (
    <div>
      <Center
        css={{
          backgroundColor: body?.background,
          position: 'sticky',
          top: 0,
        }}
      >
        <Header currentHost={currentHost} pageTitles={pageTitles} />
      </Center>
      <Box bg="bluegray.100">
        <MenuDesign />
      </Box>
    </div>
  );
}
