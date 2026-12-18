import React, { ReactNode, useState } from 'react';
import { Trans } from 'react-i18next';
import { useSearchParams } from 'react-router';
import ChevronLeftIcon from 'lucide-react/dist/esm/icons/chevron-left';
import ChevronRightIcon from 'lucide-react/dist/esm/icons/chevron-right';

import { Box, Button, Modal } from '/imports/ui/core';

const darkOutlineButtonCss = {
  backgroundColor: 'var(--cocoso-colors-gray-700)',
  borderColor: 'var(--cocoso-colors-gray-600)',
  color: 'var(--cocoso-colors-gray-100)',
  '&:hover': {
    backgroundColor: 'var(--cocoso-colors-gray-600)',
  },
  '&:focus': {
    backgroundColor: 'var(--cocoso-colors-gray-600)',
  },
};

interface WizardProps {
  activeStep?: number;
  open: boolean;
  steps: {
    title: string;
    content: ReactNode;
  }[];
  currentStep?: number;
  onDiscard?: () => void | Promise<void>;
  onFinish: () => void | Promise<void>;
  onClose: () => void;
}

export default function Wizard({
  activeStep,
  steps,
  open,
  onClose,
  onFinish,
  onDiscard,
  currentStep,
}: WizardProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [discardConfirmOpen, setDiscardConfirmOpen] = useState(false);

  const stepParam = searchParams.get('step');
  const parsedStep = stepParam !== null ? Number(stepParam) : NaN;
  const fallbackStep = currentStep ?? activeStep ?? 0;
  const lastStepIndex = Math.max(0, steps.length - 1);
  const step =
    stepParam === null
      ? Math.min(Math.max(fallbackStep, 0), lastStepIndex)
      : Number.isInteger(parsedStep) &&
        parsedStep >= 0 &&
        parsedStep <= lastStepIndex
      ? parsedStep
      : 0;

  const setStep = (nextStep: number) => {
    setSearchParams((params) => {
      const next = new URLSearchParams(params);
      next.set('step', String(nextStep));
      return next;
    });
  };

  const handleNext = () => {
    if (step === lastStepIndex) return;
    setStep(step + 1);
  };
  const handleBack = () => {
    if (step === 0) return;
    setStep(step - 1);
  };

  const handleFinish = async () => {
    await onFinish();
    onClose();
  };

  const handleRequestClose = () => {
    setDiscardConfirmOpen(true);
  };

  const handleConfirmDiscard = async () => {
    await onDiscard?.();
    setDiscardConfirmOpen(false);
    onClose();
  };

  const firstStep = step === 0;
  const lastStep = step === lastStepIndex;

  const wizardFooter = (
    <Box
      css={{
        alignItems: 'center',
        display: 'grid',
        gridTemplateAreas: '"prev save next"',
        gridTemplateColumns: '1fr auto 1fr',
        rowGap: '0.75rem',
        width: '100%',
        '@media (max-width: 640px)': {
          gridTemplateAreas: '"prev next" "save save"',
          gridTemplateColumns: '1fr 1fr',
        },
      }}
    >
      <Box css={{ gridArea: 'prev', justifySelf: 'start' }}>
        <Button
          disabled={firstStep}
          leftIcon={<ChevronLeftIcon height="18" width="18" />}
          variant="outline"
          css={darkOutlineButtonCss}
          onClick={handleBack}
        >
          <Trans i18nKey="common:actions.previous">Previous</Trans>
        </Button>
      </Box>

      <Box
        css={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem',
          gridArea: 'save',
          justifyContent: 'center',
          justifySelf: 'center',
          '@media (max-width: 640px)': {
            justifySelf: 'stretch',
            width: '100%',
          },
        }}
      >
        <Button
          variant="outline"
          css={darkOutlineButtonCss}
          onClick={handleRequestClose}
        >
          <Trans i18nKey="common:actions.closeWithoutSaving">
            Close without Saving
          </Trans>
        </Button>
        <Button
          variant={lastStep ? 'solid' : 'outline'}
          css={lastStep ? undefined : darkOutlineButtonCss}
          onClick={handleFinish}
        >
          <Trans
            i18nKey={`common:actions.${
              lastStep ? 'saveAndFinish' : 'saveAndClose'
            }`}
          >
            {lastStep ? 'Save & Finish' : 'Save & Close'}
          </Trans>
        </Button>
      </Box>

      <Box css={{ gridArea: 'next', justifySelf: 'end' }}>
        <Button
          disabled={lastStep}
          rightIcon={<ChevronRightIcon height="18" width="18" />}
          variant="solid"
          onClick={handleNext}
        >
          <Trans i18nKey="common:actions.next">Next</Trans>
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      <Modal
        dark
        footer={wizardFooter}
        id="wizard"
        open={open}
        size="full"
        title={steps[step]?.title}
        onClose={handleRequestClose}
      >
        <Box bg="gray.800" w="100%">
          {steps[step]?.content}
        </Box>
      </Modal>

      <Modal
        id="wizard-discard-confirm"
        open={discardConfirmOpen}
        size="sm"
        title={<Trans i18nKey="common:modals.confirm.discard.title" />}
        cancelText={<Trans i18nKey="common:modals.confirm.discard.no" />}
        confirmText={<Trans i18nKey="common:modals.confirm.discard.yes" />}
        onCancel={() => setDiscardConfirmOpen(false)}
        onClose={() => setDiscardConfirmOpen(false)}
        onConfirm={handleConfirmDiscard}
      >
        <Trans i18nKey="common:modals.confirm.discard.body" />
      </Modal>
    </>
  );
}
