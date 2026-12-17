import React, { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';
import { Trans } from 'react-i18next';

import { currentHostAtom } from '/imports/state';
import {
  Box,
  Center,
  Checkbox,
  Flex,
  Input,
  RadioGroup,
  Text,
} from '/imports/ui/core';
import GenericColorPicker from '/imports/ui/generic/GenericColorPicker';
import Menu from '/imports/ui/generic/Menu';

import { BoxWiz, HeaderDemo, ResetButton } from './components';
import {
  borderRadiusOptions,
  borderStyleOptions,
  borderWidthOptions,
  defaultMenuStyle,
  fontOptions,
  fontSizeOptions,
  fontStyleOptions,
  layoutOptions,
  textTransformOptions,
} from './styleOptions';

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
      <BoxWiz title="Logo-Menu Position">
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

  return (
    <>
      <HeaderDemo />
      <BoxWiz title="Logo Size">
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

interface GenericMenuProps {
  onChange: (property: string, value: string, context: string) => void;
}

export function MenuColors({ onChange }: GenericMenuProps) {
  const [transparentBg, toggleBg] = useState<boolean>(false);

  const currentHost = useAtomValue(currentHostAtom);
  const theme = currentHost?.theme || {
    menu: defaultMenuStyle,
  };

  const menuStyle = theme?.menu || defaultMenuStyle;

  const { backgroundColor, color } = menuStyle;
  const bodyBg = theme?.body?.backgroundColor;

  useEffect(() => {
    if (!menuStyle) return;
    toggleBg(backgroundColor === 'transparent' || backgroundColor === bodyBg);
  }, []);

  const handleChange = (property: string, value: string) => {
    onChange(property, value, 'menu');
  };

  const handleBgChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { checked } = event.target;
    toggleBg(checked);
    if (checked) {
      onChange('backgroundColor', 'transparent', 'menu');
    } else {
      onChange('backgroundColor', backgroundColor, 'menu');
    }
  };

  return (
    <>
      <HeaderDemo />

      <BoxWiz title="Choose Menu Colors">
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
  const {
    backgroundColor,
    borderColor,
    borderRadius,
    borderStyle,
    borderWidth,
  } = menuStyle;

  useEffect(() => {
    toggleNoBorder(borderWidth === '0px');
  }, [borderWidth]);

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
    if (checked) {
      onChange('borderWidth', '0px', 'menu');
      toggleNoBorder(true);
    } else {
      onChange('borderWidth', '1px', 'menu');
      toggleNoBorder(false);
    }
  };

  const bgTransparent =
    backgroundColor === 'transparent' ||
    backgroundColor === theme?.body?.backgroundColor;

  return (
    <>
      <HeaderDemo />

      <BoxWiz title="Compose the Menu Border Style">
        <Center mb="6">
          <Checkbox
            id="menu-border-check"
            checked={noBorder}
            onChange={handleBorderChange}
          >
            <Text>No Border</Text>
          </Checkbox>
        </Center>

        {(!noBorder || !bgTransparent) && (
          <Center mb="6">
            <Flex align="center">
              <Text>Border Radius:</Text>
              <Menu
                buttonLabel={
                  <Trans
                    i18nKey={`admin:design.border.radiusOptions.${borderRadiusLabel}`}
                  />
                }
                options={borderRadiusOptions}
                onSelect={(selectedOption: { value: string }) =>
                  handleChange('borderRadius', selectedOption?.value)
                }
              >
                {(item) => (
                  <Trans
                    i18nKey={`admin:design.border.radiusOptions.${item.label}`}
                  />
                )}
              </Menu>
            </Flex>
          </Center>
        )}

        {!noBorder && (
          <Flex justify="center" gap="10" wrap="wrap">
            <Flex align="center" direction="column">
              <Text>Border Color:</Text>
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
              <Text>Border Style:</Text>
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
              <Text>Border Width:</Text>
              <Menu
                buttonLabel={
                  <Trans
                    i18nKey={`admin:design.border.widthOptions.${borderWidthLabel}`}
                  />
                }
                options={borderWidthOptions}
                onSelect={(selectedOption: { value: string }) =>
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
          </Flex>
        )}
      </BoxWiz>
    </>
  );
}

export function MenuTypography({ onChange }: GenericMenuProps) {
  const currentHost = useAtomValue(currentHostAtom);
  const theme = currentHost?.theme || {
    menu: defaultMenuStyle,
  };

  const { fontFamily, fontSize, fontStyle, textTransform } = theme?.menu || {};

  const fontSizeLabel =
    fontSizeOptions.find((option) => option.value === fontSize)?.label ||
    'medium';

  const handleChange = (property: string, value: string) => {
    onChange(property, value, 'menu');
  };

  return (
    <>
      <HeaderDemo />

      <BoxWiz title="Compose the Menu Typography">
        <Flex justify="center" gap="10" wrap="wrap">
          <Flex align="center" direction="column">
            <Text>Font:</Text>
            <Menu
              buttonLabel={
                fontOptions.find((option) => fontFamily === option.value)
                  ?.label || fontFamily
              }
              options={fontOptions}
              onSelect={(selectedOption: { value: string }) =>
                handleChange('fontFamily', selectedOption.value)
              }
            >
              {(item) => item.label}
            </Menu>
          </Flex>

          <Flex align="center" direction="column">
            <Text>Style:</Text>
            <Menu
              buttonLabel={
                <Trans
                  i18nKey={`admin:design.text.fontStyleOptions.${fontStyle}`}
                />
              }
              options={fontStyleOptions}
              onSelect={(selectedOption: { value: string }) =>
                handleChange('fontStyle', selectedOption.value)
              }
            >
              {(item) => (
                <Trans
                  i18nKey={`admin:design.text.fontStyleOptions.${item.value}`}
                />
              )}
            </Menu>
          </Flex>

          <Flex align="center" direction="column">
            <Text>Font Size:</Text>
            <Menu
              buttonLabel={
                <Trans
                  i18nKey={`admin:design.text.fontSizeOptions.${fontSizeLabel}`}
                />
              }
              options={fontSizeOptions}
              onSelect={(selectedOption: { value: string }) =>
                handleChange('fontSize', selectedOption.value)
              }
            >
              {(item) => (
                <Trans
                  i18nKey={`admin:design.text.fontSizeOptions.${item.label}`}
                />
              )}
            </Menu>
          </Flex>

          <Flex align="center" direction="column">
            <Text>Transform:</Text>
            <Menu
              buttonLabel={
                <Trans
                  i18nKey={`admin:design.text.textTransformOptions.${textTransform}`}
                />
              }
              options={textTransformOptions}
              onSelect={(selectedOption: { value: string }) =>
                handleChange('textTransform', selectedOption.value)
              }
            >
              {(item) => (
                <Trans
                  i18nKey={`admin:design.text.textTransformOptions.${item.value}`}
                />
              )}
            </Menu>
          </Flex>
        </Flex>
      </BoxWiz>
    </>
  );
}
