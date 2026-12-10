import React, { ReactNode, useState } from 'react';
import { Trans } from 'react-i18next';

import { Box, Button, Flex, Modal } from '/imports/ui/core';

interface WizardProps {
  activeStep?: number;
  open: boolean;
  steps: {
    title: string;
    content: ReactNode;
  }[];
  onFinish: () => void;
  onClose: () => void;
}

export default function Wizard({
  activeStep,
  steps,
  open,
  onClose,
  onFinish,
}: WizardProps) {
  const [step, setStep] = useState(activeStep ?? 0);

  const handleNext = () => {
    if (step === steps.length - 1) return;
    setStep(step + 1);
  };
  const handleBack = () => {
    if (step === 0) return;
    setStep(step - 1);
  };
  const handleFinish = () => {
    onFinish();
  };

  const firstStep = step === 0;
  const lastStep = step === steps.length - 1;

  return (
    <Modal
      confirmText={
        <Trans i18nKey={`common:actions.${lastStep ? 'finish' : 'next'}`} />
      }
      cancelText={
        <Trans
          i18nKey={`common:actions.${firstStep ? 'cancel' : 'previous'}`}
        />
      }
      id="wizard"
      open={open}
      size="full"
      title={steps[step]?.title}
      onClose={onClose}
      onCancel={firstStep ? onClose : handleBack}
      onConfirm={lastStep ? handleFinish : handleNext}
    >
      <Box bg="gray.800" w="100%">
        {steps[step]?.content}
      </Box>
    </Modal>
  );
}
