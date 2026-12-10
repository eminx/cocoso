import React, { ReactNode, useState } from 'react';
import { Trans } from 'react-i18next';

import { Button, Flex, Heading, Modal } from '/imports/ui/core';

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
    <div>
      <Modal
        confirmButtonProps={{
          colorScheme: 'red',
        }}
        // hideHeader
        hideFooter
        id="wizard"
        open={open}
        size="full"
        title={steps[step]?.title}
        onClose={onClose}
      >
        <Flex direction="column" justify="space-between">
          {steps[step]?.content}
          <Flex justify="space-between">
            <Button
              variant="outline"
              css={{ visibility: firstStep ? 'hidden' : 'visible' }}
              onClick={handleBack}
            >
              <Trans i18nKey="common:actions.previous" />
            </Button>
            <Button onClick={lastStep ? handleFinish : handleNext}>
              <Trans
                i18nKey={`common:actions.${lastStep ? 'finish' : 'next'}`}
              />
            </Button>
          </Flex>
        </Flex>
      </Modal>
    </div>
  );
}
