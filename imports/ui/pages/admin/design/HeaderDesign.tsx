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

export function MenuDemo() {
  const currentHost = useAtomValue(currentHostAtom);
  const pageTitles = useAtomValue(pageTitlesAtom);
  const body = currentHost?.theme?.body;

  return (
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

export default function HeaderDesign({ onChange }: HeaderDesignProps) {
  const currentHost = useAtomValue(currentHostAtom);

  const theme = currentHost?.theme;

  const handleLayoutChange = (value: string) => {
    console.log(value);
    onChange('placement', value, 'logo');
  };

  return (
    <>
      <MenuDemo />
      <BoxWiz
        title="Layout"
        question="How would you like to position the logo and the menu?"
      >
        <RadioGroup
          options={layoutOptions}
          value={theme?.logo?.placement ?? 'center'}
          onChange={handleLayoutChange}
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

  return (
    <>
      <MenuDemo />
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
