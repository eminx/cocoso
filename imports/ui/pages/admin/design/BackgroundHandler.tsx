import React, { useEffect, useState } from 'react';
import { Trans } from 'react-i18next';
import { useAtom } from 'jotai';

import { Button, Center, Flex, Checkbox, Text } from '/imports/ui/core';
import FileDropper from '/imports/ui/forms/FileDropper';
import { currentHostAtom } from '/imports/state';
import {
  resizeBeforeUpload,
  uploadImage,
} from '/imports/api/_utils/services/clientUpload';
import { message } from '/imports/ui/generic/message';
import GenericColorPicker from '/imports/ui/generic/GenericColorPicker';

import { BoxWiz, FontsDemo } from './components';
import { backgroundColorPresets } from './styleOptions';

interface BackgroundHandlerProps {
  uploadPing: boolean;
  onStyleChange: (key: string, value: string) => void;
  onUploadFinish: (bgImage: string) => void;
  onUploadError: () => void;
  initialValues?: {
    backgroundColor?: string;
  };
}

export default function BackgroundHandler({
  uploadPing,
  onStyleChange,
  onUploadFinish,
  onUploadError,
  initialValues,
}: BackgroundHandlerProps) {
  const [currentHost, setCurrentHost] = useAtom(currentHostAtom);
  const [state, setState] = useState({
    uploadingBgImage: false,
    uploadableBgImage: null,
    uploadableBgImageLocal: null,
  });

  const backgroundColor = currentHost?.theme?.body?.backgroundColor;
  const backgroundImage = currentHost?.theme?.body?.backgroundImage;
  const existingBackgroundImage =
    (backgroundImage !== 'none' && backgroundImage) || null;
  const backgroundRepeat =
    currentHost?.theme?.body?.backgroundRepeat === 'repeat';

  useEffect(() => {
    if (!uploadPing) {
      return;
    }
    if (state.uploadingBgImage) {
      return;
    }

    setState((prevState) => ({
      ...prevState,
      uploadingBgImage: true,
    }));
    uploadBgImage();
  }, [uploadPing]);

  const setUploadableImage = (files) => {
    if (files.length > 1) {
      message.error(<Trans i18nKey="admin:logo.message.fileDropper" />);
      return;
    }
    const uploadableImage = files[0];
    const reader = new FileReader();
    reader.readAsDataURL(uploadableImage);
    reader.addEventListener(
      'load',
      () => {
        setState((prevState) => ({
          ...prevState,
          uploadableBgImage: uploadableImage,
          uploadableBgImageLocal: reader.result,
        }));

        setCurrentHost((prevState) => ({
          ...prevState,
          theme: {
            ...prevState.theme,
            body: {
              ...prevState.theme.body,
              backgroundImage: reader.result,
            },
          },
        }));
      },
      false
    );
  };

  const uploadBgImage = async () => {
    if (
      !backgroundImage ||
      backgroundImage === 'none' ||
      backgroundImage.substring(0, 4) === 'http' ||
      backgroundImage.substring(0, 5) !== 'data:'
    ) {
      setState((prevState) => ({
        ...prevState,
        uploadingBgImage: false,
      }));
      onUploadFinish(backgroundImage);
      return;
    }

    if (state.uploadableBgImage.size > 400000) {
      message.error(<Trans i18nKey="admin:messages.upload.imageTooLarge" />);
      onUploadError();
      setState((prevState) => ({
        ...prevState,
        uploadingBgImage: false,
      }));
      return;
    }

    try {
      const resizedImage = await resizeBeforeUpload(
        state.uploadableBgImage,
        800
      );
      const result = await uploadImage(resizedImage!, 'entry');
      onStyleChange('backgroundImage', result.variants.full);
      onUploadFinish(result.variants.full);
    } catch (error) {
      console.error('Error uploading:', error);
      message.error(error.reason);
    }
  };

  return (
    <>
      <FontsDemo />
      <Flex>
        <BoxWiz title={<Trans i18nKey="admin:design.background.color" />}>
          <Flex align="center" direction="column" gap="2">
            <GenericColorPicker
              color={backgroundColor}
              minLightness={80}
              presetColors={backgroundColorPresets}
              onChange={(selectedOption) => {
                onStyleChange('backgroundColor', selectedOption);
              }}
            />
            <Button
              colorScheme="red"
              size="xs"
              variant="ghost"
              onClick={() =>
                onStyleChange(
                  'backgroundColor',
                  initialValues?.backgroundColor ?? '#f0ebe6'
                )
              }
            >
              <Trans i18nKey="admin:design.color.revert" />
            </Button>
          </Flex>
        </BoxWiz>

        <BoxWiz title={<Trans i18nKey="admin:design.background.image" />}>
          <Text fontWeight="light" size="sm">
            <Trans i18nKey="admin:messages.upload.helper" />
          </Text>
          <Center mt="4">
            <FileDropper
              imageUrl={existingBackgroundImage}
              height="180px"
              setUploadableImage={setUploadableImage}
              uploadableImageLocal={state.uploadableBgImageLocal}
            />
          </Center>

          <Center>
            <Button
              colorScheme="red"
              mt="2"
              size="xs"
              variant="ghost"
              onClick={() => onStyleChange('backgroundImage', 'none')}
            >
              <Trans i18nKey="common:actions.remove" />
            </Button>
          </Center>

          {backgroundImage && backgroundImage !== 'none' && (
            <Center pt="4">
              <Checkbox
                checked={backgroundRepeat}
                id="background-repeat"
                onChange={(event) => {
                  const checked = event.target.checked;
                  onStyleChange(
                    'backgroundRepeat',
                    checked ? 'repeat' : 'no-repeat'
                  );
                }}
              >
                <Text color="gray.600">
                  <Trans i18nKey="admin:design.background.repeat" />
                </Text>
              </Checkbox>
            </Center>
          )}
        </BoxWiz>
      </Flex>
    </>
  );
}
