import React, { useState } from 'react';
import { Trans } from 'react-i18next';
import { useAtomValue } from 'jotai';

import { currentHostAtom } from '/imports/state';
import { Box, Button, Checkbox, Flex, Text } from '/imports/ui/core';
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

function ResetButton({ onClick }: { onClick: () => void }) {
  return (
    <Button size="xs" variant="ghost" onClick={onClick}>
      <Trans i18nKey="common:actions.reset" />
    </Button>
  );
}

interface GenericMenuProps {
  onChange: (property: string, value: string, context: string) => void;
}

export function MenuColors({ onChange }: GenericMenuProps) {
  const [transparentBg, toggleBg] = useState<boolean>(false);
  const handleChange = (property: string, value: string) => {
    onChange(property, value, 'menu');
  };

  const currentHost = useAtomValue(currentHostAtom);
  const theme = currentHost?.theme || {
    menu: defaultMenuStyle,
  };

  const menuStyle = theme?.menu || defaultMenuStyle;

  const { backgroundColor, color } = menuStyle;
  const bodyBg = theme?.body?.backgroundColor;

  const handleBgChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = event.target;
    toggleBg(checked);
    if (checked) {
      onChange('backgroundColor', bodyBg, 'menu');
    } else {
      onChange('backgroundColor', backgroundColor, 'menu');
    }
  };

  return (
    <>
      <HeaderDemo />

      <BoxWiz
        title="Menu Colors"
        question="What colors would you like to use for the menu?"
      >
        <Flex gap="8">
          <Flex align="center" direction="column">
            <Text>Background Color</Text>
            <Checkbox
              id="menu-bg-color-check"
              checked={transparentBg}
              onChange={handleBgChange}
            >
              <Text color="gray.600" size="sm">
                Transparent
              </Text>
            </Checkbox>
            {!transparentBg && (
              <>
                <GenericColorPicker
                  color={backgroundColor}
                  onChange={(selectedOption) =>
                    handleChange('backgroundColor', selectedOption)
                  }
                />
                <ResetButton
                  onClick={() =>
                    handleChange(
                      'backgroundColor',
                      bodyBg ?? defaultMenuStyle?.backgroundColor
                    )
                  }
                />
              </>
            )}
          </Flex>

          <Flex align="center" direction="column">
            <Text>Text Color</Text>
            <Box style={{ visibility: 'hidden' }}>
              <Checkbox id="menu-bg-color-check-hide" />
            </Box>
            <GenericColorPicker
              color={color}
              onChange={(selectedOption) =>
                handleChange('color', selectedOption)
              }
            />
            <ResetButton
              onClick={() => handleChange('color', defaultMenuStyle?.color)}
            />
          </Flex>
        </Flex>
      </BoxWiz>
    </>
  );
}

export function MenuBorder({ onChange }: GenericMenuProps) {
  const currentHost = useAtomValue(currentHostAtom);
  const [noBorder, toggleNoBorder] = useState<boolean>(false);
  const theme = currentHost?.theme || {
    menu: defaultMenuStyle,
  };
  const menuStyle = theme?.menu || defaultMenuStyle;
  const { borderColor, borderRadius, borderStyle, borderWidth } = menuStyle;

  const handleChange = (property: string, value: string) => {
    onChange(property, value, 'menu');
  };

  const borderRadiusLabel =
    borderRadiusOptions.find((option) => option.value === borderRadius)
      ?.label || borderRadius;
  const borderWidthLabel =
    borderWidthOptions.find((option) => option.value === borderWidth)?.label ||
    borderWidth;

  const handleBorderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = event.target;
    toggleNoBorder(checked);
  };

  return (
    <>
      <HeaderDemo />

      <BoxWiz
        title="Menu Border"
        question="Please compose the menu border style"
      >
        <Flex align="center" direction="column">
          <Checkbox
            id="menu-border-check"
            checked={noBorder}
            onChange={handleBorderChange}
          >
            <Text color="gray.600" size="sm">
              Transparent
            </Text>
          </Checkbox>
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
        </Flex>

        {!noBorder && (
          <>
            <Flex align="center" direction="column">
              <Text>Border Color</Text>
              <GenericColorPicker
                color={borderColor}
                onChange={(selectedOption) =>
                  handleChange('borderColor', selectedOption)
                }
              />
              <ResetButton
                onClick={() =>
                  handleChange('borderColor', defaultMenuStyle.borderColor)
                }
              />
            </Flex>

            <Flex align="center" direction="column">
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
            </Flex>

            <Flex align="center" direction="column">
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
            </Flex>
          </>
        )}
      </BoxWiz>
    </>
  );
}

export function MenuTypography({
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

  const handleChange = (property: string, value: string) => {
    onChange(property, value, 'menu');
  };

  return (
    <>
      <HeaderDemo />

      <BoxWiz title="Menu" question="Please compose the menu style">
        <Flex>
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
