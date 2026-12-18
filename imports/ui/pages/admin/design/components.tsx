import React, { ReactNode } from 'react';
import { Trans } from 'react-i18next';
import { useAtomValue } from 'jotai';
import MessagesSquare from 'lucide-react/dist/esm/icons/messages-square';

import { currentHostAtom, pageTitlesAtom } from '/imports/state';
import {
  Center,
  Box,
  Button,
  Flex,
  Heading,
  IconButton,
  Tabs,
  Tag,
  Text,
} from '/imports/ui/core';
import Header from '/imports/ui/layout/Header';
import { UserThumb } from '/imports/ui/layout/UserPopup';
import NewGridThumb from '/imports/ui/listing/NewGridThumb';
import { getCssBackgroundImage } from '/imports/ui/utils/imageHelper';

import Boxling from '../Boxling';

function LiveDemoText() {
  return (
    <Box css={demoTextStyles} px="1.5" py="0.5">
      <Text color="purple" fontWeight="bold" size="sm">
        <Trans i18nKey="admin:design.liveDemo" />
      </Text>
    </Box>
  );
}

function DemoText() {
  return (
    <>
      <p>
        Poet Fernando António Nogueira Pêssoa was born in Lisbon, Portugal. His
        father died when Pessoa was five years old, and the family moved with
        his mother’s new husband, a consul, to Durban, South Africa, where
        Pessoa attended an English school. At thirteen Pessoa returned to
        Portugal for a year-long visit, and returned there permanently in 1905.
        He studied briefly at the University of Lisbon, and began to publish
        criticism, prose, and poetry soon thereafter while working as a
        commercial translator.
      </p>
    </>
  );
}

const tabs = [
  { title: 'Tab 1', path: 'tab1' },
  { title: 'Tab 2', path: 'tab2' },
  { title: 'Tab 3', path: 'tab3' },
];

const demoBorderContainerStyles = {
  border: '2px dashed #ff74bb',
  transform: 'translateY(-1.5rem)',
};

const demoContainerStyles = {
  pointerEvents: 'none',
  position: 'sticky',
  top: 0,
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
    <Box p="1" css={demoBorderContainerStyles}>
      <Center
        className="cocoso-theme-font"
        w="100%"
        css={{
          ...demoContainerStyles,
          backgroundColor: body?.backgroundColor,
          backgroundImage: getCssBackgroundImage(body?.backgroundImage),
          backgroundRepeat: body?.backgroundRepeat,
        }}
      >
        <LiveDemoText />
        <Header currentHost={currentHost} pageTitles={pageTitles} />
      </Center>
    </Box>
  );
}

export function FontsDemo() {
  const currentHost = useAtomValue(currentHostAtom);
  const body = currentHost?.theme?.body;

  return (
    <Box p="1" css={demoBorderContainerStyles}>
      <Box
        className="cocoso-theme-font"
        p="4"
        css={{ ...demoContainerStyles, backgroundColor: body?.backgroundColor }}
      >
        <LiveDemoText />
        <Box maxH="40vh" css={{ overflowY: 'auto' }}>
          <Center color="#000" pt="6" pb="4">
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
              <DemoText />
            </Box>
          </Center>
        </Box>
      </Box>
    </Box>
  );
}

export function MixDemo() {
  const currentHost = useAtomValue(currentHostAtom);
  const body = currentHost?.theme?.body;

  return (
    <Box p="1" css={demoBorderContainerStyles}>
      <Box
        className="cocoso-theme-font"
        p="12"
        css={{ ...demoContainerStyles, backgroundColor: body?.backgroundColor }}
      >
        <LiveDemoText />
        <Flex align="center" justify="center" gap="8" wrap="wrap">
          <Flex wrap="wrap">
            <Tag>keywords</Tag>
            <Tag>color</Tag>
            <Tag>lightly</Tag>
          </Flex>
          <Flex align="center" justify="center">
            <Button size="lg">
              <Trans i18nKey="admin:design.theme.button" />
            </Button>
            <Button variant="outline">
              <Trans i18nKey="admin:design.theme.button" />
            </Button>
            <Button variant="ghost">
              <Trans i18nKey="admin:design.theme.button" />
            </Button>
          </Flex>
          <IconButton
            aria-label="Chat button"
            icon={<MessagesSquare />}
            variant="outline"
          />
          <Tabs index={0} tabs={tabs} />
        </Flex>
      </Box>
    </Box>
  );
}

export function BorderRadiusDemo() {
  const currentHost = useAtomValue(currentHostAtom);
  const body = currentHost?.theme?.body;

  return (
    <Box p="1" css={demoBorderContainerStyles}>
      <Box
        className="cocoso-theme-font"
        p="12"
        css={{ ...demoContainerStyles, backgroundColor: body?.backgroundColor }}
      >
        <LiveDemoText />
        <Flex align="center" justify="center" gap="8" wrap="wrap">
          <NewGridThumb title="Sample Content" />
          <UserThumb />
          <Flex wrap="wrap">
            <Tag>keywords</Tag>
            <Tag>color</Tag>
            <Tag>lightly</Tag>
          </Flex>
          <Flex align="center" justify="center">
            <Button size="lg">
              <Trans i18nKey="admin:design.theme.button" />
            </Button>
            <Button variant="outline">
              <Trans i18nKey="admin:design.theme.button" />
            </Button>
          </Flex>
          <IconButton
            aria-label="Chat button"
            icon={<MessagesSquare />}
            variant="outline"
          />
        </Flex>
      </Box>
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
