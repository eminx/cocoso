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
          position: 'sticky',
          top: 0,
          transform: 'translateY(-1.5rem)',
          zIndex: 1000,
        }}
      >
        <Header currentHost={currentHost} pageTitles={pageTitles} />
      </Center>
      <Flex w="100%" px="4">
        <Box
          css={{
            flex: 1,
          }}
        >
          <Heading color="gray.100" size="sm">
            Layout
          </Heading>
          <Boxling>
            <Box pb="4">
              <Text>
                Select how you would like to position the logo and the menu
              </Text>
            </Box>
            <RadioGroup
              options={layoutOptions}
              value={theme?.logo?.placement ?? 'center'}
              onChange={handleLayoutChange}
            />
          </Boxling>
        </Box>
        <Box css={{ flex: 1 }}>
          <MenuDesign />
        </Box>
      </Flex>
    </>
  );
}
