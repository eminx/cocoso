import React, { useState } from 'react';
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

import { getBackgroundImageUrl } from '/imports/ui/utils/imageHelper';

import { BoxWiz, FontsDemo } from './components';
import { backgroundColorPresets } from './styleOptions';

interface BackgroundHandlerProps {
  onStyleChange: (key: string, value: string) => void;
  initialValues?: {
    backgroundColor?: string;
  };
}

export default function BackgroundHandler({
  onStyleChange,
  initialValues,
}: BackgroundHandlerProps) {
  const [currentHost] = useAtom(currentHostAtom);
  const [uploadingBgImage, setUploadingBgImage] = useState(false);
  const [uploadableBgImageLocal, setUploadableBgImageLocal] = useState<
    string | null
  >(null);

  const backgroundColor = currentHost?.theme?.body?.backgroundColor;
  const backgroundImage = currentHost?.theme?.body?.backgroundImage;
  const existingBackgroundImage = getBackgroundImageUrl(backgroundImage);
  const backgroundRepeat =
    currentHost?.theme?.body?.backgroundRepeat === 'repeat';

  const uploadBgImage = async (file: File) => {
    setUploadingBgImage(true);
    try {
      const resizedImage = await resizeBeforeUpload(file, 800);
      if (!resizedImage) {
        throw new Error('Image could not be processed');
      }
      const result = await uploadImage(resizedImage, 'entry');
      onStyleChange('backgroundImage', result.variants.full);
    } catch (error: any) {
      console.error('Error uploading background image:', error);
      message.error(error?.reason || error?.message);
    } finally {
      setUploadingBgImage(false);
      setUploadableBgImageLocal(null);
    }
  };

  const setUploadableImage = (files: File[]) => {
    if (!files?.length) {
      return;
    }
    if (files.length > 1) {
      message.error(<Trans i18nKey="admin:logo.message.fileDropper" />);
      return;
    }

    const uploadableImage = files[0];
    if (uploadableImage.size > 400000) {
      message.error(<Trans i18nKey="admin:messages.upload.imageTooLarge" />);
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(uploadableImage);
    reader.addEventListener(
      'load',
      () => {
        setUploadableBgImageLocal(reader.result as string);
      },
      false
    );

    uploadBgImage(uploadableImage);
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
              uploadableImageLocal={uploadableBgImageLocal}
            />
          </Center>

          {uploadingBgImage && (
            <Center pt="2">
              <Text size="sm">
                <Trans i18nKey="common:message.loading.uploading" />
              </Text>
            </Center>
          )}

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
