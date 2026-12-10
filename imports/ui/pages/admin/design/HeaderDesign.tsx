import React from 'react';
import { useAtomValue } from 'jotai';
import { Trans } from 'react-i18next';

import { currentHostAtom, pageTitlesAtom } from '/imports/state';
import { Box, Center, Flex, Heading, RadioGroup, Text } from '/imports/ui/core';
import Header from '/imports/ui/layout/Header';

import Boxling, { BoxlingColumn } from '../Boxling';

import MenuDesign from './MenuDesign';

const layoutOptions = [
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

interface HeaderDesignProps {
  onChange: (key: string, value: string, context: string) => void;
}

export default function HeaderDesign({ onChange }: HeaderDesignProps) {
  const currentHost = useAtomValue(currentHostAtom);
  const pageTitles = useAtomValue(pageTitlesAtom);

  const theme = currentHost?.theme;
  const body = theme?.body;

  const handleLayoutChange = (value: string) => {
    console.log(value);
    onChange('placement', value, 'logo');
  };

  return (
    <>
      <Center
        w="100%"
        css={{
          backgroundColor: body?.backgroundColor,
          cursor: 'not-allowed !important',
          pointerEvents: 'none',
          position: 'sticky',
          top: 0,
          transform: 'translateY(-1.5rem)',
          zIndex: 1000,
        }}
      >
        <Header currentHost={currentHost} pageTitles={pageTitles} />
      </Center>
      <Center w="100%" px="4" pb="8">
        <Box>
          <Heading color="gray.100" size="sm" textAlign="center">
            Layout
          </Heading>
          <Boxling bg="gray.100">
            <Box pb="4">
              <Text size="lg">
                How would you like to position the logo and the menu?
              </Text>
              <br />
              <Center>
                <Text size="sm" textAlign="center">
                  Only for desktop
                </Text>
              </Center>
            </Box>
            <Center>
              <RadioGroup
                options={layoutOptions}
                value={theme?.logo?.placement ?? 'center'}
                onChange={handleLayoutChange}
              />
            </Center>
          </Boxling>
        </Box>
      </Center>
    </>
  );
}
