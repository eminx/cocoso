import React, { useEffect } from 'react';
import { useLoaderData, useRevalidator } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useAtomValue } from 'jotai';

import { currentUserAtom, roleAtom } from '/imports/state';
import { Alert, Box, Text } from '/imports/ui/core';

import { ReportItem } from './Report';

export default function Reports() {
  const currentUser = useAtomValue(currentUserAtom);
  const role = useAtomValue(roleAtom);
  const [t] = useTranslation('admin');
  const [tc] = useTranslation('common');
  const { reports } = useLoaderData() as { reports: any[] | null };
  const { revalidate, state } = useRevalidator();

  useEffect(() => {
    if (
      currentUser &&
      role === 'admin' &&
      reports === null &&
      state === 'idle'
    ) {
      revalidate();
    }
  }, [currentUser, role, reports, state]);

  if (!currentUser || role !== 'admin') {
    return <Alert>{tc('message.access.deny')}</Alert>;
  }

  if (reports === null) return null;

  if (!reports.length) {
    return (
      <Box p="8">
        <Text color="gray.500">{t('reports.empty')}</Text>
      </Box>
    );
  }

  return (
    <Box>
      {reports.map((r) => (
        <ReportItem key={r._id} report={r} onSaved={revalidate} />
      ))}
    </Box>
  );
}
