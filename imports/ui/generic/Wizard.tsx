import React, { ReactNode, useState } from 'react';
import { Trans } from 'react-i18next';
import { useSearchParams } from 'react-router';
import ChevronLeftIcon from 'lucide-react/dist/esm/icons/chevron-left';
import ChevronRightIcon from 'lucide-react/dist/esm/icons/chevron-right';

import { Box, IconButton, Modal } from '/imports/ui/core';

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

  return (
    <>
      <Modal
        confirmText={
          <Trans
            i18nKey={`common:actions.${
              lastStep ? 'saveAndFinish' : 'saveAndClose'
            }`}
          >
            {lastStep ? 'Save & Finish' : 'Save & Close'}
          </Trans>
        }
        cancelText={
          <Trans i18nKey="common:actions.closeWithoutSaving">
            Close without Saving
          </Trans>
        }
        dark
        id="wizard"
        open={open}
        size="full"
        title={steps[step]?.title}
        onClose={handleRequestClose}
        onCancel={handleRequestClose}
        onConfirm={handleFinish}
      >
        <Box bg="gray.800" w="100%">
          <Box
            css={{
              left: '1rem',
              position: 'fixed',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
            }}
          >
            <IconButton
              aria-label="Previous"
              disabled={firstStep}
              icon={<ChevronLeftIcon height="24" width="24" />}
              variant="outline"
              onClick={handleBack}
            />
          </Box>
          <Box css={{ paddingLeft: '4rem', paddingRight: '4rem' }}>
            {steps[step]?.content}
          </Box>
          <Box
            css={{
              position: 'fixed',
              right: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
            }}
          >
            <IconButton
              aria-label="Next"
              disabled={lastStep}
              icon={<ChevronRightIcon height="24" width="24" />}
              variant="outline"
              onClick={handleNext}
            />
          </Box>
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
