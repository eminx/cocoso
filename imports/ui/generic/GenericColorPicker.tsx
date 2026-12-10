import React from 'react';
import { HexColorPicker, HexColorInput } from 'react-colorful';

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
      <HexColorPicker
        className="hex-color-picker"
        color={color}
        onChangeEnd={onChange}
      />
      <Center>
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
    </>
  );

  // return (
  //   <Menu
  //     button={
  //       <Box bg={color} p="4" mb="4">
  //         <Button size="sm" variant="outline">
  //           <Trans i18nKey="admin:design.color.pick" />
  //         </Button>
  //       </Box>
  //     }
  //   >
  //     <ChromePicker color={color} onChange={onChange} />
  //   </Menu>
  // );
}
