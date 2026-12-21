import React from 'react';
import { Controller, useForm, Control, UseFormRegister } from 'react-hook-form';
import { Trans } from 'react-i18next';
import { useAtomValue } from 'jotai';

import {
  Box,
  Button,
  Checkbox,
  Flex,
  Input,
  NumberInput,
  Select,
  Textarea,
} from '/imports/ui/core';
import { loaderAtom } from '/imports/ui/utils/loaderHandler';

import Quill from './Quill';
import FormField from './FormField';

interface Option {
  value: string;
  label: string;
}

interface FormFieldItem {
  type: 'input' | 'textarea' | 'checkbox' | 'select' | 'quill' | 'number';
  value?: string | boolean;
  checked?: boolean;
  id?: string;
  props?: Record<string, any>;
  placeholder?: string | undefined;
  options?: Option[];
  helper?: string;
  label?: string;
  children?: string | React.ReactNode;
}

interface FieldItemHandlerProps {
  control: Control<any>;
  item: FormFieldItem;
  register: UseFormRegister<any>;
}

interface GenericEntryFormProps {
  childrenIndex?: number;
  children?: React.ReactNode;
  defaultValues?: Record<string, any> | null;
  formFields: () => FormFieldItem[];
  isSubmitButtonDisabled: boolean;
  onSubmit: (formValues: Record<string, any>) => void;
}

function FieldItemHandler({ control, item, register }: FieldItemHandlerProps) {
  const props = {
    ...register(item.value as string),
    ...item.props,
    placeholder: item.placeholder,
  };

  switch (item.type) {
    case 'input':
      return <Input {...props} />;
    case 'textarea':
      return <Textarea {...props} />;
    case 'checkbox':
      return (
        <Controller
          control={control}
          name={item.value as string}
          render={({ field }) => (
            <Checkbox
              id={item.id}
              size="lg"
              checked={field.value}
              onChange={field.onChange}
              disabled={field.disabled ?? false}
            >
              {item.label}
            </Checkbox>
          )}
        />
      );
    case 'select':
      return (
        <Select {...props}>
          {item.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      );
    case 'number':
      return <NumberInput {...props} min={1} max={1000} step={1} />;
    case 'quill':
      return (
        <Controller
          control={control}
          name={item.value as string}
          render={({ field }) => <Quill {...field} />}
        />
      );
    default:
      return <Input {...props} />;
  }
}

export default function GenericEntryForm({
  childrenIndex,
  children,
  defaultValues,
  formFields,
  isSubmitButtonDisabled = false,
  onSubmit,
}: GenericEntryFormProps) {
  const { control, handleSubmit, register } = useForm({
    defaultValues: defaultValues || undefined,
  });
  const loaders = useAtomValue(loaderAtom);

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Flex direction="column" gap="0">
          {formFields.map((item, index) => (
            <Box key={item.value} w="100%">
              {index === childrenIndex && children}
              <FormField
                {...item.props}
                helper={item.helper}
                label={item.label}
              >
                <FieldItemHandler
                  control={control}
                  item={item}
                  register={register}
                />
              </FormField>
            </Box>
          ))}
        </Flex>

        <Flex justify="flex-end" mt="8" mb="12">
          <Button
            disabled={isSubmitButtonDisabled}
            loading={loaders?.isCreating}
            type="submit"
          >
            <Trans i18nKey="common:actions.submit">Submit</Trans>
          </Button>
        </Flex>
      </form>
    </>
  );
}
