import React, { useMemo, useState } from 'react';
import { Trans } from 'react-i18next';
import { useAtom } from 'jotai';

import { currentHostAtom } from '/imports/state';
import {
  Box,
  Button,
  Center,
  Flex,
  Heading,
  Loader,
  RadioGroup,
  Text,
} from '/imports/ui/core';
import Wizard from '/imports/ui/generic/Wizard';
import { call } from '/imports/api/_utils/shared';
import { message } from '/imports/ui/generic/message';
import Boxling from '/imports/ui/pages/admin/Boxling';

import BackgroundHandler from './BackgroundHandler';
import {
  HeaderLayout,
  LogoSize,
  MenuBorder,
  MenuColors,
  MenuTypography,
} from './HeaderDesign';
import HuePicker from './HuePicker';
import { BorderRadiusSelector, FontSelector } from './Selectors';
import { themeOptions, getCustomTheme, getGrayTheme } from './styleOptions';

export default function AdminDesign() {
  const [currentHost, setCurrentHost] = useAtom(currentHostAtom);

  const [state, setState] = useState({
    updating: false,
    uploadingBackgroundImage: false,
    hasChanges: false,
    wizardOpen: false,
  });

  const currentTheme = currentHost?.theme;

  const handleThemeChange = (selectedValue: string) => {
    const newTheme =
      selectedValue === 'custom'
        ? getCustomTheme(currentTheme)
        : selectedValue === 'gray'
        ? getGrayTheme(currentTheme)
        : null;

    if (!newTheme) {
      message.error(<Trans i18nKey="admin:design.message.error" />);
      return;
    }

    setCurrentHost((prevState) => ({
      ...prevState,
      theme: { ...newTheme },
    }));
  };

  const handleStyleChange = (
    key: string,
    value: string,
    context: string = 'body'
  ) => {
    setCurrentHost((prevState) => {
      const newTheme = {
        ...prevState?.theme,
        [context]: {
          ...prevState?.theme?.[context],
          [key]: value,
        },
      };

      return {
        ...prevState,
        theme: { ...newTheme },
      };
    });
  };

  const updateHostTheme = async () => {
    if (!currentHost?.theme) {
      return;
    }

    const newTheme = {
      ...currentHost.theme,
    };
    try {
      await call('updateHostTheme', newTheme);
      setCurrentHost(await call('getCurrentHost'));
      message.success(<Trans i18nKey="common:message.success.update" />);
    } catch (error) {
      message.error(error.error || error.reason);
    } finally {
      setState((prevState) => ({
        ...prevState,
        updating: false,
        uploadingBackgroundImage: false,
      }));
    }
  };

  if (!currentHost) {
    return <Loader />;
  }

  const wizardSteps = useMemo(
    () => [
      {
        title: 'Design: Header Layout',
        content: <HeaderLayout onChange={handleStyleChange} />,
      },
      {
        title: 'Design: Logo Size',
        content: <LogoSize onChange={handleStyleChange} />,
      },
      {
        title: 'Design: Menu Colors',
        content: <MenuColors onChange={handleStyleChange} />,
      },
      {
        title: 'Design: Menu Border',
        content: <MenuBorder onChange={handleStyleChange} />,
      },
      {
        title: 'Design: Menu Typography',
        content: <MenuTypography onChange={handleStyleChange} />,
      },
      {
        title: 'Design: Typography',
        content: <FontSelector onChange={handleStyleChange} />,
      },
      {
        title: 'Design: Main Color',
        content: <HuePicker />,
      },
      {
        title: 'Design: Border Radius',
        content: <BorderRadiusSelector onChange={handleStyleChange} />,
      },
      {
        title: 'Design: Background',
        content: (
          <BackgroundHandler
            uploadPing={state.uploadingBackgroundImage}
            onStyleChange={handleStyleChange}
            onUploadError={() => {
              setState((prevState) => ({
                ...prevState,
                updating: false,
                uploadingBackgroundImage: false,
              }));
            }}
            onUploadFinish={(bgImage: string) =>
              handleStyleChange('backgroundImage', bgImage)
            }
          />
        ),
      },
      // Footer bg
    ],
    []
  );

  return (
    <>
      <Center py="8">
        <Button
          size="lg"
          onClick={() =>
            setState((prevState) => ({ ...prevState, wizardOpen: true }))
          }
        >
          Start the Wizard
        </Button>
      </Center>
      <Flex directin="column" mt="4">
        <Boxling mb="8">
          <Heading size="sm">Header</Heading>
          <Flex>
            <Box w="128px">Layout:</Box>
          </Flex>
        </Boxling>
      </Flex>
      <Wizard
        activeStep={0}
        steps={wizardSteps}
        open={state?.wizardOpen}
        onClose={() =>
          setState((prevState) => ({ ...prevState, wizardOpen: false }))
        }
        onFinish={updateHostTheme}
      />

      <Box py="4">
        <Text size="lg" css={{ fontWeight: '300' }}>
          <Trans i18nKey="admin:design.color.description" />
        </Text>
      </Box>

      <Boxling mb="12">
        <RadioGroup
          direction="row"
          options={themeOptions}
          value={currentTheme?.variant}
          onChange={handleThemeChange}
        />
      </Boxling>

      <Box bg="red.100" p="4" my="8">
        <Text>
          <Trans i18nKey="admin:design.color.alert1" />
        </Text>{' '}
        <Text>
          <Trans i18nKey="admin:design.color.alert2" />
        </Text>
      </Box>
    </>
  );
}
