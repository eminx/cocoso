import React from 'react';
import { useAtomValue } from 'jotai';
import { Trans } from 'react-i18next';

import { currentHostAtom } from '/imports/state';
import { Box, Center, Flex, Text } from '/imports/ui/core';
import Menu from '/imports/ui/generic/Menu';

import { BorderRadiusDemo, BoxWiz, FontsDemo } from './components';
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
    <>
      <FontsDemo />
      <BoxWiz title={<Trans i18nKey="admin:design.wizard.generalTypography" />}>
        <Flex wrap="wrap" gap="12">
          <Flex align="center" direction="column">
            <Text>
              <Trans i18nKey="admin:design.fonts.heading.title" />:
            </Text>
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

          <Flex align="center" direction="column">
            <Text>
              <Trans i18nKey="admin:design.fonts.body.title" />:
            </Text>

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
    </>
  );
}

export function BorderRadiusSelector({ onChange }: SelectorProps) {
  const currentHost = useAtomValue(currentHostAtom);
  const currentTheme = currentHost?.theme;
  const currentBorderRadius = borderRadiusOptions?.find(
    (option) => option?.value === currentTheme?.body?.borderRadius
  );

  return (
    <>
      <BorderRadiusDemo />
      <BoxWiz title={<Trans i18nKey="admin:design.wizard.borderRounding" />}>
        <Flex align="center" direction="column">
          <Text>
            <Trans i18nKey="admin:design.border.radius" />:
          </Text>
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
    </>
  );
}
