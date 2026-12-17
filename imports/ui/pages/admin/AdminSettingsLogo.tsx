import React, { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { useTranslation } from 'react-i18next';

import FileDropper from '/imports/ui/forms/FileDropper';
import FormField from '/imports/ui/forms/FormField';
import { currentHostAtom } from '/imports/state';
import {
  Box,
  Button,
  Center,
  Checkbox,
  Flex,
  Heading,
  Input,
  Text,
} from '/imports/ui/core';
import { message } from '/imports/ui/generic/message';
import { call } from '/imports/api/_utils/shared';
import {
  resizeBeforeUpload,
  uploadImage,
} from '/imports/api/_utils/services/clientUpload';

import Boxling from './Boxling';

export default function AdminSettingsLogo() {
  const [currentHost, setCurrentHost] = useAtom(currentHostAtom);
  const [uploading, setUploading] = useState(false);
  const [localImage, setLocalImage] = useState(null);
  const [tagline, setTagline] = useState(currentHost?.tagline || '');
  const [taglineActive, setTaglineActive] = useState(
    Boolean(currentHost?.taglineActive)
  );
  const [savingTagline, setSavingTagline] = useState(false);
  const [t] = useTranslation('admin');
  const [tc] = useTranslation('common');

  useEffect(() => {
    if (!currentHost) return;
    setTagline(currentHost.tagline || '');
    setTaglineActive(Boolean(currentHost.taglineActive));
  }, [currentHost]);

  const setUploadableImage = (files) => {
    if (files.length > 1) {
      message.error(t('logo.message.fileDropper'));
      return;
    }
    const uploadableImage = files[0];
    const reader = new FileReader();
    reader.readAsDataURL(uploadableImage);
    reader.addEventListener(
      'load',
      () => {
        setLocalImage({
          uploadableImage,
          uploadableImageLocal: reader.result,
        });
      },
      false
    );
  };

  const uploadLogo = async () => {
    setUploading(true);
    try {
      const resizedImage = await resizeBeforeUpload(
        localImage?.uploadableImage,
        800
      );
      const result = await uploadImage(resizedImage!, 'logo');
      await call('assignHostLogo', result.variants.full, result.pngUrl);
      setCurrentHost(await call('getCurrentHost'));
      message.success(t('logo.message.success'));
    } catch (error: any) {
      message.error(error.reason);
    } finally {
      setUploading(false);
    }
  };

  const isImage =
    (localImage && localImage.uploadableImageLocal) ||
    (currentHost && currentHost.logo);

  const isTaglineDirty =
    (currentHost?.tagline || '') !== tagline ||
    Boolean(currentHost?.taglineActive) !== taglineActive;

  const saveTagline = async () => {
    const trimmedTagline = tagline.trim();
    if ((taglineActive || trimmedTagline) && trimmedTagline.length < 3) {
      message.error(t('logo.tagline.message.tooShort'));
      return;
    }

    setSavingTagline(true);
    try {
      await call('updateHostTagline', {
        tagline: trimmedTagline,
        taglineActive,
      });
      setCurrentHost(await call('getCurrentHost'));
      message.success(t('logo.tagline.message.success'));
    } catch (error: any) {
      message.error(error.reason || error.message);
    } finally {
      setSavingTagline(false);
    }
  };

  return (
    <Box py="6">
      <Heading as="h3" size="sm" mb="4">
        {t('logo.info')}
      </Heading>

      <Boxling>
        <Center>
          <FileDropper
            imageUrl={currentHost && currentHost.logo}
            height={isImage && '120px'}
            width={isImage && '280px'}
            round={false}
            setUploadableImage={setUploadableImage}
            uploadableImageLocal={localImage && localImage.uploadableImageLocal}
          />
        </Center>
        {localImage && localImage.uploadableImageLocal && (
          <Center p="4">
            <Button loading={uploading} onClick={() => uploadLogo()}>
              {tc('actions.submit')}
            </Button>
          </Center>
        )}
      </Boxling>

      <Box mb="4" mt="8">
        <Heading as="h4" size="sm">
          {t('logo.tagline.title')}
        </Heading>
      </Box>

      <Boxling>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            saveTagline();
          }}
        >
          <Box mb="4">
            <Checkbox
              id="tagline-active"
              checked={taglineActive}
              onChange={(event) => setTaglineActive(event.target.checked)}
            >
              <Text color="gray.600">{t('logo.tagline.active')}</Text>
            </Checkbox>
          </Box>

          <FormField
            label={t('logo.tagline.label')}
            helper={t('logo.tagline.helper')}
          >
            <Input
              id="tagline"
              disabled={!taglineActive}
              maxLength={100}
              placeholder={t('logo.tagline.placeholder') as string}
              value={tagline}
              onChange={(event) => setTagline(event.target.value)}
            />
          </FormField>

          <Flex justify="flex-end" pt="2">
            <Button
              disabled={!isTaglineDirty || savingTagline}
              loading={savingTagline}
              type="submit"
            >
              {tc('actions.submit')}
            </Button>
          </Flex>
        </form>
      </Boxling>
    </Box>
  );
}
