import React, { useState } from 'react';
import { OklchColorPicker } from 'react-colorful';
import { Trans } from 'react-i18next';
import { useAtom } from 'jotai';
import type { OklchColor } from 'react-colorful';

import { currentHostAtom } from '/imports/state';
import { Box, Button, Center, Code, Flex, Text } from '/imports/ui/core';
import { getThemeStepColor } from '/imports/ui/utils/globalStylesManager';

import { BoxWiz, MixDemo } from './components';

const getColorForPicker = (oklchHue: number): OklchColor => ({
  h: oklchHue,
  c: 0.16,
  l: 0.5,
});

export default function HuePicker() {
  const [currentHost, setCurrentHost] = useAtom(currentHostAtom);
  const [initialHue] = useState(currentHost?.theme?.hue);

  const handleChange = (pickedColor: OklchColor) => {
    const pickedHue = Number(pickedColor?.h);
    if (!Number.isFinite(pickedHue)) {
      return;
    }

    setCurrentHost((prevState) => ({
      ...prevState,
      theme: {
        ...prevState?.theme,
        hue: Math.round(pickedHue).toString(),
      },
    }));
  };

  const resetHue = () => {
    setCurrentHost((prevState) => ({
      ...prevState,
      theme: { ...prevState?.theme, hue: initialHue },
    }));
  };

  const hue = Number(currentHost?.theme?.hue);
  const safeHue = Number.isFinite(hue) ? hue : 220;
  const color = getColorForPicker(safeHue);

  return (
    <Flex justify="space-between" w="100%" wrap="wrap">
      <Flex flex="1" css={{ flexBasis: '540px' }}>
        <Center>
          <BoxWiz title="Select Main Color">
            <Box pb="4">
              <p>
                <Text css={{ fontWeight: 'bold' }}>
                  <Trans i18nKey="admin:design.color.select" />
                </Text>
              </p>
              <Text size="sm">
                <Trans i18nKey="admin:design.color.info" />
              </Text>
            </Box>

            <Center>
              <OklchColorPicker
                className="hue-color-picker"
                color={color}
                onChange={handleChange}
              />
            </Center>

            <Center
              p="4"
              css={{ backgroundColor: getThemeStepColor(safeHue, '100') }}
            >
              <Flex
                css={{
                  alignItems: 'center',
                  borderRadius: '50%',
                  backgroundColor: getThemeStepColor(safeHue, '500'),
                  flexDirection: 'column',
                  justifyContent: 'center',
                  height: '120px',
                  width: '120px',
                }}
              >
                <Code
                  color="white"
                  size="sm"
                  css={{ backgroundColor: 'transparent', fontWeight: 'bold' }}
                >
                  hue: {safeHue}
                </Code>
              </Flex>
            </Center>

            <Center pt="4">
              <Button
                colorScheme="red"
                size="sm"
                variant="ghost"
                onClick={resetHue}
              >
                <Trans i18nKey="admin:design.color.revert" />
              </Button>
            </Center>
          </BoxWiz>
        </Center>
      </Flex>
      <Box flex="1" css={{ flexBasis: '540px' }}>
        <MixDemo />
      </Box>
    </Flex>
  );
}
