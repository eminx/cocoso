import React from 'react';
import { Helmet } from 'react-helmet';
import HTMLReactParser from 'html-react-parser';
import DOMPurify from 'isomorphic-dompurify';
import { useAtomValue } from 'jotai';

import { roleAtom } from '/imports/state';
import { Box, Center, Heading } from '/imports/ui/core';
import { Host } from '/imports/ui/types';
import { parseTitle } from '/imports/api/_utils/shared';
import { getImageUrl } from '/imports/ui/utils/imageHelper';
import EmblaSlider from '/imports/ui/generic/EmblaSlider';
import { getRenderPass } from '/imports/ui/listing/helpers';
import NotFoundPage from '/imports/ui/pages/NotFoundPage';

interface SimplePageProps {
  description?: string;
  images?: string[];
  imageUrl?: string | null;
  title?: string;
  url?: string;
}

function SimplePage({
  description,
  images,
  imageUrl,
  title,
  url,
}: SimplePageProps) {
  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{title}</title>
        <meta name="title" content={title} />
        <meta name="description" content={description} />
        <meta property="og:title" content={title?.substring(0, 40)} />
        <meta property="og:url" content={url} />
        <meta
          property="og:description"
          content={description?.substring(0, 150)}
        />
        <meta property="og:image" content={imageUrl || undefined} />
        <meta property="og:type" content="article" />
      </Helmet>

      <Center>
        <Heading
          as="h2"
          css={{ margin: '1rem 0.5rem 0' }}
          size="lg"
          textAlign="center"
        >
          {title}
        </Heading>
      </Center>

      {images && (
        <Center pt="4" pb="2" mb="0">
          <EmblaSlider alt={title} images={images} />
        </Center>
      )}

      {description && (
        <Center>
          <Box
            bg="white"
            className="text-content"
            mt="2"
            mb="24"
            p="6"
            css={{ maxWidth: '540px' }}
          >
            {description && HTMLReactParser(DOMPurify.sanitize(description))}
          </Box>
        </Center>
      )}
    </>
  );
}

interface Page {
  _id: string;
  title?: string;
  longDescription?: string;
  imageUrl?: string;
  images?: string[];
  host?: string;
}

export interface PageHybridProps {
  currentPage: Page;
  Host: Host;
}

const LISTING = 'info';

export default function PageHybrid({ currentPage, Host }: PageHybridProps) {
  const role = useAtomValue(roleAtom);

  if (!currentPage) {
    return null;
  }

  const renderPass: boolean = getRenderPass(Host, LISTING, role);

  if (!renderPass) {
    return <NotFoundPage />;
  }

  const url = `${currentPage.host}/${parseTitle(currentPage.title)}`;

  return (
    <SimplePage
      description={currentPage.longDescription}
      images={currentPage.images || []}
      title={currentPage.title}
      url={url}
      imageUrl={getImageUrl(currentPage.images?.[0])}
    />
  );
}
