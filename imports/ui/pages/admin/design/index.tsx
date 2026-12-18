import React, { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { useAtom } from 'jotai';
import { useSearchParams } from 'react-router';
import WandIcon from 'lucide-react/dist/esm/icons/wand';

import { currentHostAtom } from '/imports/state';
import type { Host } from '/imports/ui/types';
import {
  Box,
  Button,
  Center,
  Flex,
  Heading,
  Loader,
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
import {
  borderRadiusOptions,
  borderStyleOptions,
  borderWidthOptions,
  fontOptions,
  fontSizeOptions,
  fontStyleOptions,
  getCustomTheme,
  getGrayTheme,
  textTransformOptions,
} from './styleOptions';

function StyleCell({ title, value }: { title: string; value: string }) {
  return (
    <Flex css={{ fontFamily: 'monospace' }}>
      <Box w="192px">
        <Text color="var(--cocoso-colors-gray-600)">{title}:</Text>
      </Box>
      <Box>
        <Text color="var(--cocoso-colors-gray-700)">{value}</Text>
      </Box>
    </Flex>
  );
}

export default function AdminDesign({ Host }: { Host?: Host }) {
  const [t] = useTranslation('admin');
  const [currentHost, setCurrentHost] = useAtom(currentHostAtom);
  const [searchParams, setSearchParams] = useSearchParams();

  const [baselineTheme, setBaselineTheme] = useState<any>(Host?.theme ?? null);
  const baselineInitialized = useRef(Boolean(Host?.theme));

  useEffect(() => {
    if (!baselineInitialized.current && currentHost?.theme) {
      baselineInitialized.current = true;
      setBaselineTheme(currentHost.theme);
    }
  }, [currentHost?.theme]);

  const [state, setState] = useState({
    updating: false,
    uploadingBackgroundImage: false,
    hasChanges: false,
  });

  const wizardOpen = searchParams.get('wizard') === 'true';

  const setQueryParams = (
    updates: Record<string, string | number | boolean | null | undefined>
  ) => {
    setSearchParams((params) => {
      const next = new URLSearchParams(params);
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === undefined || value === false) {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });
      return next;
    });
  };

  const currentTheme = currentHost?.theme;

  const getTranslatedOptionLabel = (
    options: { label: string; value: string }[],
    value: string | undefined,
    translationKey: string,
    keyField: 'label' | 'value' = 'label'
  ) => {
    const option = options.find((item) => item.value === value);
    if (!option) {
      return value ?? 'default';
    }
    const key = keyField === 'value' ? option.value : option.label;
    return t(`design.${translationKey}.${key}`, {
      defaultValue: option.label,
    });
  };

  const getFontLabel = (fontFamily: string | undefined) =>
    fontOptions.find((option) => option.value === fontFamily)?.label ||
    fontFamily ||
    'Raleway';

  const styleData = useMemo(() => {
    const placement = currentTheme?.logo?.placement ?? 'center';

    return [
      {
        title: 'Placement',
        titleKey: 'placement',
        value: t(`design.header.${placement}`, { defaultValue: placement }),
        context: 'logoPlacement',
      },
      {
        title: 'Height',
        titleKey: 'size',
        value: `${currentTheme?.logo?.height ?? '96'}px`,
        context: 'logoSize',
      },
      {
        title: 'Background Color',
        titleKey: 'backgroundColor',
        value: currentTheme?.menu?.backgroundColor ?? 'white',
        context: 'menuColors',
      },
      {
        title: 'Text Color',
        titleKey: 'textColor',
        value: currentTheme?.menu?.color ?? 'default',
        context: 'menuColors',
      },
      {
        title: 'Color',
        titleKey: 'borderColor',
        value: currentTheme?.menu?.borderColor ?? 'default',
        context: 'menuBorder',
      },
      {
        title: 'Radius',
        titleKey: 'borderRadius',
        value: getTranslatedOptionLabel(
          borderRadiusOptions,
          currentTheme?.menu?.borderRadius,
          'border.radiusOptions'
        ),
        context: 'menuBorder',
      },
      {
        title: 'Style',
        titleKey: 'borderStyle',
        value: getTranslatedOptionLabel(
          borderStyleOptions,
          currentTheme?.menu?.borderStyle,
          'border.styleOptions',
          'value'
        ),
        context: 'menuBorder',
      },
      {
        title: 'Width',
        titleKey: 'borderWidth',
        value: getTranslatedOptionLabel(
          borderWidthOptions,
          currentTheme?.menu?.borderWidth,
          'border.widthOptions'
        ),
        context: 'menuBorder',
      },
      {
        title: 'Font Family',
        titleKey: 'fontFamily',
        value: getFontLabel(currentTheme?.menu?.fontFamily),
        context: 'menuTypography',
      },
      {
        title: 'Font Size',
        titleKey: 'menuFontSize',
        value: getTranslatedOptionLabel(
          fontSizeOptions,
          currentTheme?.menu?.fontSize,
          'text.fontSizeOptions'
        ),
        context: 'menuTypography',
      },
      {
        title: 'Font Style',
        titleKey: 'menuFontStyle',
        value: getTranslatedOptionLabel(
          fontStyleOptions,
          currentTheme?.menu?.fontStyle,
          'text.fontStyleOptions',
          'value'
        ),
        context: 'menuTypography',
      },
      {
        title: 'Font Transform',
        titleKey: 'menuFontTransform',
        value: getTranslatedOptionLabel(
          textTransformOptions,
          currentTheme?.menu?.textTransform,
          'text.textTransformOptions',
          'value'
        ),
        context: 'menuTypography',
      },
      {
        title: 'Hue',
        titleKey: 'mainColor',
        value: currentTheme?.hue ?? 'default',
        context: 'mainColor',
      },
      {
        title: 'Radius',
        titleKey: 'borderRounding',
        value: getTranslatedOptionLabel(
          borderRadiusOptions,
          currentTheme?.body?.borderRadius,
          'border.radiusOptions'
        ),
        context: 'borderRounding',
      },
      {
        title: 'Color',
        titleKey: 'bodyBackgroundColor',
        value: currentTheme?.body?.backgroundColor ?? 'default',
        context: 'background',
      },
      {
        title: 'Image',
        titleKey: 'backgroundImage',
        value: currentTheme?.body?.backgroundImage ?? 'none',
        context: 'background',
      },
      {
        title: 'Repeat',
        titleKey: 'backgroundRepeat',
        value: currentTheme?.body?.backgroundRepeat ?? 'none',
        context: 'background',
      },
      {
        title: 'Titles Font Family',
        titleKey: 'titlesFont',
        value: getFontLabel(currentTheme?.heading?.fontFamily),
        context: 'bodyTypography',
      },
      {
        title: 'Body Font',
        titleKey: 'bodyFont',
        value: getFontLabel(currentTheme?.body?.fontFamily),
        context: 'bodyTypography',
      },
    ];
  }, [currentTheme, t]);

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

  const discardHostThemeChanges = async () => {
    const refreshedHost = await call('getCurrentHost');
    setCurrentHost(refreshedHost);
    setBaselineTheme(refreshedHost?.theme ?? null);
    baselineInitialized.current = true;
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
      const refreshedHost = await call('getCurrentHost');
      setCurrentHost(refreshedHost);
      setBaselineTheme(refreshedHost?.theme ?? null);
      baselineInitialized.current = true;
      message.success(<Trans i18nKey="admin:design.message.success" />);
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

  const stepTitle = (context: string) =>
    `${t('design.title')}: ${t(`design.context.${context}`, {
      defaultValue: context,
    })}`;

  const wizardSteps = useMemo(
    () => [
      {
        title: stepTitle('logoPlacement'),
        content: <HeaderLayout onChange={handleStyleChange} />,
        context: 'logoPlacement',
      },
      {
        title: stepTitle('logoSize'),
        content: <LogoSize onChange={handleStyleChange} />,
        context: 'logoSize',
      },
      {
        title: stepTitle('menuColors'),
        content: (
          <MenuColors
            initialValues={{
              backgroundColor: baselineTheme?.menu?.backgroundColor,
              color: baselineTheme?.menu?.color,
            }}
            onChange={handleStyleChange}
          />
        ),
        context: 'menuColors',
      },
      {
        title: stepTitle('menuBorder'),
        content: (
          <MenuBorder
            initialValues={{
              borderColor: baselineTheme?.menu?.borderColor,
            }}
            onChange={handleStyleChange}
          />
        ),
        context: 'menuBorder',
      },
      {
        title: stepTitle('menuTypography'),
        content: <MenuTypography onChange={handleStyleChange} />,
        context: 'menuTypography',
      },
      {
        title: stepTitle('mainColor'),
        content: <HuePicker />,
        context: 'mainColor',
      },
      {
        title: stepTitle('borderRounding'),
        content: <BorderRadiusSelector onChange={handleStyleChange} />,
        context: 'borderRounding',
      },
      {
        title: stepTitle('background'),
        content: (
          <BackgroundHandler
            initialValues={{
              backgroundColor: baselineTheme?.body?.backgroundColor,
            }}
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
        context: 'background',
      },
      {
        title: stepTitle('bodyTypography'),
        content: <FontSelector onChange={handleStyleChange} />,
        context: 'bodyTypography',
      },
    ],
    [t, baselineTheme]
  );

  if (!currentHost) {
    return <Loader />;
  }

  return (
    <>
      <Center bg="theme.100" py="6">
        <Button
          rightIcon={<WandIcon />}
          size="lg"
          onClick={() => setQueryParams({ wizard: true, step: 0 })}
        >
          <Trans i18nKey="admin:design.startWizard" />
        </Button>
      </Center>
      <Flex direction="column" mt="4">
        <Boxling mb="8">
          <Heading size="sm">
            <Trans i18nKey="admin:design.themeDetails" />
          </Heading>
          <Flex direction="column">
            {styleData.map((style, index) => {
              const isFirstOfContext =
                index === 0 || styleData[index - 1].context !== style.context;

              return (
                <Fragment key={`${style.context}-${style.title}-${index}`}>
                  {isFirstOfContext && (
                    <Flex
                      justify="space-between"
                      mb="1"
                      mt={index === 0 ? '0' : '8'}
                      w="100%"
                    >
                      <Text
                        color="gray.500"
                        fontSize="sm"
                        fontWeight="bold"
                        css={{
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {t(`design.context.${style.context}`, {
                          defaultValue: style.context,
                        })}
                      </Text>

                      <Button
                        size="sm"
                        variant="ghost"
                        css={{ transform: 'translateY(-0.2rem)' }}
                        onClick={() => {
                          const stepIndex = wizardSteps.findIndex(
                            (wizardStep) => wizardStep.context === style.context
                          );
                          setQueryParams({
                            wizard: true,
                            step: stepIndex >= 0 ? stepIndex : 0,
                          });
                        }}
                      >
                        <Trans i18nKey="common:actions.update" />
                      </Button>
                    </Flex>
                  )}
                  <StyleCell
                    title={
                      t(`design.styleFields.${style.titleKey}`, {
                        defaultValue: style.title,
                      }) as string
                    }
                    value={style.value}
                  />
                </Fragment>
              );
            })}
          </Flex>
        </Boxling>
      </Flex>
      <Wizard
        activeStep={0}
        currentStep={Number(searchParams.get('step')) || 0}
        steps={wizardSteps}
        open={wizardOpen}
        onClose={() => setQueryParams({ wizard: null, step: null })}
        onDiscard={discardHostThemeChanges}
        onFinish={updateHostTheme}
      />
      {/*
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
      </Boxling>*/}

      {/*<Box bg="red.100" p="4" my="8">
        <Text>
          <Trans i18nKey="admin:design.color.alert1" />
        </Text>{' '}
        <Text>
          <Trans i18nKey="admin:design.color.alert2" />
        </Text>
      </Box>*/}
    </>
  );
}
