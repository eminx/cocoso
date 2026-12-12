import React, { ReactNode } from 'react';
import { useAtomValue } from 'jotai';
import { Trans } from 'react-i18next';

import { currentHostAtom, pageTitlesAtom } from '/imports/state';
import {
  Box,
  Center,
  Flex,
  Heading,
  Input,
  RadioGroup,
  Text,
} from '/imports/ui/core';
import Header from '/imports/ui/layout/Header';

import Boxling from '../Boxling';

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

export function HeaderDemo() {
  const currentHost = useAtomValue(currentHostAtom);
  const pageTitles = useAtomValue(pageTitlesAtom);
  const body = currentHost?.theme?.body;

  return (
    <Center
      w="100%"
      css={{
        border: '2px dashed purple',
        backgroundColor: body?.backgroundColor,
        cursor: 'not-allowed !important',
        pointerEvents: 'none',
        position: 'sticky',
        top: 0,
        transform: 'translateY(-1.5rem)',
        zIndex: 1000,
      }}
    >
      <Box
        css={{
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          left: '0',
          position: 'absolute',
          top: '0',
        }}
        px="1.5"
        py="0.5"
      >
        <Text color="purple" fontWeight="bold" size="sm">
          DEMO
        </Text>
      </Box>
      <Header currentHost={currentHost} pageTitles={pageTitles} />
    </Center>
  );
}

export function BoxWiz({
  question,
  title,
  children,
}: {
  question: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Center w="100%" px="4" pb="8">
      <Box>
        <Heading color="gray.100" size="sm" textAlign="center">
          {title}
        </Heading>
        <Boxling bg="gray.100">
          <Box pb="4">
            <Text size="lg">{question}</Text>
          </Box>
          <Center>{children}</Center>
        </Boxling>
      </Box>
    </Center>
  );
}

interface HeaderDesignProps {
  onChange: (key: string, value: string, context: string) => void;
}

export function HeaderLayout({ onChange }: HeaderDesignProps) {
  const currentHost = useAtomValue(currentHostAtom);

  const theme = currentHost?.theme;

  const handleChange = (value: string) => {
    console.log(value);
    onChange('placement', value, 'logo');
  };

  return (
    <>
      <HeaderDemo />
      <BoxWiz
        title="Layout"
        question="How would you like to position the logo and the menu?"
      >
        <RadioGroup
          options={layoutOptions}
          value={theme?.logo?.placement ?? 'center'}
          onChange={handleChange}
        />
      </BoxWiz>
    </>
  );
}

interface LogoSizeProps {
  onChange: (key: string, value: string, context: string) => void;
}

export function LogoSize({ onChange }: LogoSizeProps) {
  const currentHost = useAtomValue(currentHostAtom);

  const theme = currentHost?.theme;

  const handleSizeChange = (value: string) => {
    console.log(value, typeof value);
    onChange('height', value, 'logo');
  };

  const value = theme?.logo?.height;
  console.log('value read:', value);

  return (
    <>
      <HeaderDemo />
      <BoxWiz title="Logo Size" question="How large should the logo be?">
        <Input
          type="range"
          min="80"
          max="150"
          value={value || '96'}
          onChange={(e) => handleSizeChange(e.target.value)}
        />
      </BoxWiz>
    </>
  );
}
