import React from 'react';
import { HexColorPicker, HexColorInput } from 'react-colorful';

import Menu from '/imports/ui/generic/Menu';
import { Box, Button } from '/imports/ui/core';
import { Trans } from 'react-i18next';

import { Center, Flex, Text } from '/imports/ui/core';

export interface HexColorPickerProps {
  color?: string;
  onChange?: (color: any) => void;
}

export default function GenericColorPicker({
  color,
  onChange,
}: HexColorPickerProps) {
  return (
    <>
      <Menu
        button={
          <Box
            bg={color}
            p="4"
            css={{ border: '1px solid #ccc', borderRadius: '4px' }}
          >
            <Button
              size="xs"
              variant="ghost"
              css={{
                color: 'var(--cocoso-colors-theme-600)',
                backgroundColor: 'rgba(255, 255,255, 0.6)',
              }}
            >
              <Trans i18nKey="admin:design.color.pick" />
            </Button>
          </Box>
        }
      >
        <Box px="2">
          <HexColorPicker
            className="hex-color-picker"
            color={color}
            onChangeEnd={onChange}
          />
          <Center mt="2">
            <Flex align="center" gap="1">
              <Text color="gray.500">#</Text>
              <HexColorInput
                className="hex-color-picker-input"
                color={color}
                onChange={onChange}
              />
              <Text css={{ visibility: 'hidden' }}>#</Text>
            </Flex>
          </Center>
        </Box>
      </Menu>
    </>
  );
}
