import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import ReactSelect from 'react-select';
import { Trans } from 'react-i18next';
import { useAtomValue } from 'jotai';

import { Box, Center, Flex, Link as CLink } from '/imports/ui/core';

import ComposablePageSettings from './ComposablePageSettings';
import { composablePageTitlesAtom } from '../index';

export default function TopToolBar() {
  const composablePageTitles = useAtomValue(composablePageTitlesAtom);
  const navigate = useNavigate();
  const location = useLocation();

  const selectedPage = composablePageTitles.find((composablePage) =>
    location.pathname.includes(composablePage._id)
  );

  const isPublished = selectedPage?.isPublished;

  return (
    <>
      <Flex align="center" justify="space-between" pt="4" pb="6">
        <Box css={{ flexGrow: 1 }}>
          <ReactSelect
            options={composablePageTitles}
            placeholder={<Trans i18nKey="common:labels.select" />}
            value={selectedPage}
            styles={{
              option: (styles, { data }) => ({
                ...styles,
                borderLeft: `8px solid ${data.color}`,
                paddingLeft: 6,
                fontSize: 14,
              }),
            }}
            onChange={(option) =>
              navigate(`/admin/composable-pages/${option._id}`)
            }
            getOptionValue={(option: any) => option._id}
            getOptionLabel={(option: any) => option.title}
          />
        </Box>

        <ComposablePageSettings />
      </Flex>

      {isPublished ? (
        <Center>
          <Link to="/admin/settings/menu/order">
            <CLink css={{ textAlign: 'center' }}>
              <Trans i18nKey="admin:composable.toolbar.linkToMenu" />
            </CLink>
          </Link>
        </Center>
      ) : null}
    </>
  );
}
