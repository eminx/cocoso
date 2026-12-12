import React, from 'react';
import { Trans } from 'react-i18next';
import { useAtomValue } from 'jotai';

import { currentHostAtom } from '/imports/state';
import { Box, Button, Center, Flex, Text } from '/imports/ui/core';
import GenericColorPicker from '/imports/ui/generic/GenericColorPicker';
import Menu from '/imports/ui/generic/Menu';

import { HeaderDemo, BoxWiz } from './HeaderDesign';
import {
  borderRadiusOptions,
  borderStyleOptions,
  borderWidthOptions,
  fontStyleOptions,
  textTransformOptions,
} from './styleOptions';

const defaultMenuStyle = {
  backgroundColor: 'var(--cocoso-colors-theme-50)',
  borderColor: 'var(--cocoso-colors-theme-200)',
  color: 'var(--cocoso-colors-theme-700)',
  fontStyle: 'normal',
  fontWeight: 'normal',
  textTransform: 'none',
};

export default function MenuDesign({
  onChange,
}: {
  onChange: (property: string, value: string, type: string) => void;
}) {
  const currentHost = useAtomValue(currentHostAtom);
  const theme = currentHost?.theme || {
    menu: defaultMenuStyle,
  };

  const fontStyle = theme?.menu?.fontStyle || defaultMenuStyle.fontStyle;
  const textTransform =
    theme?.menu?.textTransform || defaultMenuStyle.textTransform;

  const menuStyle = theme?.menu || defaultMenuStyle;

  const {
    backgroundColor,
    borderColor,
    borderRadius,
    borderStyle,
    borderWidth,
    color,
  } = menuStyle;

  const handleChange = (property, value) => {
    onChange(property, value, 'menu');
  };

  const borderRadiusLabel =
    borderRadiusOptions.find((option) => option.value === borderRadius)
      ?.label || borderRadius;
  const borderWidthLabel =
    borderWidthOptions.find((option) => option.value === borderWidth)?.label ||
    borderWidth;

  return (
    <>
      <HeaderDemo />

      <BoxWiz title="Menu" question="Please compose the menu style">
        <Flex>
          <Flex align="center" direction="column">
            <Text>Background Color</Text>
            <GenericColorPicker
              color={backgroundColor}
              onChange={(selectedOption) =>
                handleChange('backgroundColor', selectedOption)
              }
            />

            <Button
              size="xs"
              variant="ghost"
              onClick={() =>
                handleChange(
                  'backgroundColor',
                  defaultMenuStyle.backgroundColor
                )
              }
            >
              <Trans i18nKey="common:actions.reset" />
            </Button>
          </Flex>

          <Flex align="center" direction="column">
            <Text>Text Color</Text>
            <GenericColorPicker
              color={color}
              onChange={(selectedOption) =>
                handleChange('color', selectedOption)
              }
            />

            <Button
              size="xs"
              variant="ghost"
              onClick={() => handleChange('color', defaultMenuStyle.color)}
            >
              <Trans i18nKey="common:actions.reset" />
            </Button>
          </Flex>

          <Flex align="center" direction="column">
            <Text>Border Color</Text>
            <GenericColorPicker
              color={borderColor}
              onChange={(selectedOption) =>
                handleChange('borderColor', selectedOption)
              }
            />
            <Button
              size="xs"
              variant="ghost"
              onClick={() =>
                handleChange('color', defaultMenuStyle.borderColor)
              }
            >
              <Trans i18nKey="common:actions.reset" />
            </Button>
          </Flex>

          <Flex align="center" direction="column">
            <Box>
              <Text>Border Radius</Text>
              <Menu
                buttonLabel={
                  <Trans
                    i18nKey={`admin:design.border.radiusOptions.${borderRadiusLabel}`}
                  />
                }
                options={borderRadiusOptions}
                onSelect={(selectedOption) =>
                  handleChange('borderRadius', selectedOption.value)
                }
              >
                {(item) => (
                  <Trans
                    i18nKey={`admin:design.border.radiusOptions.${item.label}`}
                  />
                )}
              </Menu>
            </Box>

            <Box>
              <Text>Border Style</Text>
              <Menu
                buttonLabel={
                  <Trans
                    i18nKey={`admin:design.border.styleOptions.${borderStyle}`}
                  />
                }
                options={borderStyleOptions}
                onSelect={(selectedOption) =>
                  handleChange('borderStyle', selectedOption.value)
                }
              >
                {(item) => (
                  <Trans
                    i18nKey={`admin:design.border.styleOptions.${item.value}`}
                  />
                )}
              </Menu>
            </Box>

            <Box>
              <Text>Border Width</Text>
              <Menu
                buttonLabel={
                  <Trans
                    i18nKey={`admin:design.border.widthOptions.${borderWidthLabel}`}
                  />
                }
                options={borderWidthOptions}
                onSelect={(selectedOption) =>
                  handleChange('borderWidth', selectedOption.value)
                }
              >
                {(item) => (
                  <Trans
                    i18nKey={`admin:design.border.widthOptions.${item.label}`}
                  />
                )}
              </Menu>
            </Box>
          </Flex>

          <Flex align="center" direction="column">
            <Box>
              <Text>Italic?</Text>
              <Menu
                buttonLabel={
                  <Trans
                    i18nKey={`admin:design.text.fontStyleOptions.${fontStyle}`}
                  />
                }
                options={fontStyleOptions}
                onSelect={(selectedOption) =>
                  handleChange('fontStyle', selectedOption.value)
                }
              >
                {(item) => (
                  <Trans
                    i18nKey={`admin:design.text.fontStyleOptions.${item.value}`}
                  />
                )}
              </Menu>
            </Box>

            <Box>
              <Text>Transform?</Text>
              <Menu
                buttonLabel={
                  <Trans
                    i18nKey={`admin:design.text.textTransformOptions.${textTransform}`}
                  />
                }
                options={textTransformOptions}
                onSelect={(selectedOption) =>
                  handleChange('textTransform', selectedOption.value)
                }
              >
                {(item) => (
                  <Trans
                    i18nKey={`admin:design.text.textTransformOptions.${item.value}`}
                  />
                )}
              </Menu>
            </Box>
          </Flex>
        </Flex>
      </BoxWiz>
    </>
  );
}
