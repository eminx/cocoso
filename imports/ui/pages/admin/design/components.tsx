import React, { ReactNode } from 'react';
import { Trans } from 'react-i18next';
import { useAtomValue } from 'jotai';

import { currentHostAtom, pageTitlesAtom } from '/imports/state';
import { Center, Box, Button, Flex, Heading, Text } from '/imports/ui/core';
import Header from '/imports/ui/layout/Header';

import Boxling from '../Boxling';

const demoContainerStyles = {
  border: '2px dashed purple',
  // pointerEvents: 'none',
  position: 'sticky',
  top: 0,
  transform: 'translateY(-1.5rem)',
  zIndex: 1000,
};

const demoTextStyles = {
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  left: '0',
  position: 'absolute',
  top: '0',
};

export function HeaderDemo() {
  const currentHost = useAtomValue(currentHostAtom);
  const pageTitles = useAtomValue(pageTitlesAtom);
  const body = currentHost?.theme?.body;

  return (
    <Center
      className="cocoso-theme-font"
      w="100%"
      css={{ ...demoContainerStyles, backgroundColor: body?.backgroundColor }}
    >
      <Box css={demoTextStyles} px="1.5" py="0.5">
        <Text color="purple" fontWeight="bold" size="sm">
          LIVE DEMO
        </Text>
      </Box>
      <Header currentHost={currentHost} pageTitles={pageTitles} />
    </Center>
  );
}

export function FontsDemo() {
  const currentHost = useAtomValue(currentHostAtom);
  const body = currentHost?.theme?.body;
  return (
    <Box
      className="cocoso-theme-font"
      p="4"
      css={{ ...demoContainerStyles, backgroundColor: body?.backgroundColor }}
    >
      <Box css={demoTextStyles} px="1.5" py="0.5">
        <Text color="purple" fontWeight="bold" size="sm">
          LIVE DEMO
        </Text>
      </Box>
      <Center color="#000" pt="8" pb="4">
        <Heading>About Fernando Pêssoa</Heading>
      </Center>
      <Center>
        <Box
          bg="white"
          className="text-content"
          color="#000"
          maxW="540px"
          p="6"
        >
          <p>
            Poet Fernando António Nogueira Pêssoa was born in Lisbon, Portugal.
            His father died when Pessoa was five years old, and the family moved
            with his mother’s new husband, a consul, to Durban, South Africa,
            where Pessoa attended an English school. At thirteen Pessoa returned
            to Portugal for a year-long visit, and returned there permanently in
            1905. He studied briefly at the University of Lisbon, and began to
            publish criticism, prose, and poetry soon thereafter while working
            as a commercial translator.
          </p>
          <p>
            During his life, most of Pessoa’s considerable creative output
            appeared only in journals, and he published just three collections
            of poetry in English—Antinous (1918), Sonnets (1918), and English
            Poems (1921)—and one collection in Portuguese, Mensagem (1933).
          </p>
        </Box>
      </Center>
    </Box>
  );
}

export function MixDemo() {
  return (
    <Box className="cocoso-theme-font" mb="8" mt="4">
      <Flex align="center" justify="center">
        <Button size="lg">
          <Trans i18nKey="admin:design.theme.button" />
        </Button>
        <Button variant="outline">
          <Trans i18nKey="admin:design.theme.button" />
        </Button>
      </Flex>
    </Box>
  );
}

export function BoxWiz({
  title,
  children,
}: {
  title: string | ReactNode;
  children: ReactNode;
}) {
  return (
    <Center w="100%" p="4">
      <Box>
        <Heading color="gray.100" size="sm" textAlign="center">
          {title}
        </Heading>
        <Boxling bg="gray.100" css={{ borderRadius: '16px' }}>
          {children}
        </Boxling>
      </Box>
    </Center>
  );
}

export function ResetButton({ onClick }: { onClick: () => void }) {
  return (
    <Button size="xs" variant="ghost" onClick={onClick}>
      <Trans i18nKey="common:actions.reset" />
    </Button>
  );
}
