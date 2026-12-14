import React from 'react';
import { useAtomValue } from 'jotai';
import { Trans } from 'react-i18next';

import { currentHostAtom } from '/imports/state';
import { Box, Center, Flex, Text } from '/imports/ui/core';
import Menu from '/imports/ui/generic/Menu';

import { BoxWiz, FontsDemo, MixDemo } from './components';
import { borderRadiusOptions, fontOptions } from './styleOptions';

type Option = {
  label: string;
  value: string;
};

interface SelectorProps {
  onChange: (label: string, value: string, context: string) => void;
}

export function FontSelector({ onChange }: SelectorProps) {
  const currentHost = useAtomValue(currentHostAtom);

  const bodyFont = currentHost?.theme?.body?.fontFamily || 'Raleway';
  const headingFont = currentHost?.theme?.heading?.fontFamily || 'Raleway';

  return (
    <Flex justify="space-between" w="100%" wrap="wrap">
      <Flex flex="1" py="8" css={{ flexBasis: '540px' }}>
        <Center>
          <BoxWiz title="Compose General Typography">
            <Flex direction="column">
              <Flex align="center">
                <Text>Title Font:</Text>
                <Menu
                  buttonLabel={
                    fontOptions.find((option) => headingFont === option.value)
                      ?.label || headingFont
                  }
                  options={fontOptions}
                  onSelect={(selectedOption: Option) =>
                    onChange('fontFamily', selectedOption?.value, 'heading')
                  }
                >
                  {(item) => item.label}
                </Menu>
              </Flex>

              <Flex align="center">
                <Text>Body Font:</Text>

                <Menu
                  buttonLabel={
                    fontOptions.find((option) => bodyFont === option.value)
                      ?.label || bodyFont
                  }
                  options={fontOptions}
                  onSelect={(selectedOption: Option) =>
                    onChange('fontFamily', selectedOption?.value, 'body')
                  }
                >
                  {(item) => item.label}
                </Menu>
              </Flex>
            </Flex>
          </BoxWiz>
        </Center>
      </Flex>

      <Box flex="1" css={{ flexBasis: '540px' }}>
        <FontsDemo />
      </Box>
    </Flex>
  );
}

export function BorderRadiusSelector({ onChange }: SelectorProps) {
  const currentHost = useAtomValue(currentHostAtom);
  const currentTheme = currentHost?.theme;
  const currentBorderRadius = borderRadiusOptions?.find(
    (option) => option?.value === currentTheme?.body?.borderRadius
  );

  return (
    <Flex justify="space-between" w="100%" wrap="wrap">
      <Flex flex="1" css={{ flexBasis: '540px' }}>
        <Center>
          <BoxWiz title="Select Main Color">
            <Flex align="center" direction="column">
              <Text>Border Radius:</Text>
              <Menu
                buttonLabel={
                  <Trans
                    i18nKey={`admin:design.border.radiusOptions.${currentBorderRadius?.label}`}
                  />
                }
                options={borderRadiusOptions}
                onSelect={(selectedOption: { value: string }) =>
                  onChange('borderRadius', selectedOption?.value, 'body')
                }
              >
                {(item) => (
                  <Trans
                    i18nKey={`admin:design.border.radiusOptions.${item.label}`}
                  />
                )}
              </Menu>
            </Flex>
          </BoxWiz>
        </Center>
      </Flex>
      <Box flex="1" css={{ flexBasis: '540px' }}>
        <MixDemo />
      </Box>
    </Flex>
  );
}
