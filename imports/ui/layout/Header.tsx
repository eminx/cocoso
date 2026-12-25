import { Meteor } from 'meteor/meteor';
import React from 'react';
import { Link, useLocation } from 'react-router';
import { Trans } from 'react-i18next';
import ChevronDownIcon from 'lucide-react/dist/esm/icons/chevron-down';
import { useAtomValue } from 'jotai';

import { isDesktopAtom, roleAtom } from '/imports/state';
import { Box, Center, Flex, Heading, Image, Text } from '/imports/ui/core';
import { Host } from '/imports/ui/types';
import Menu, { MenuItem } from '/imports/ui/generic/Menu';
import { getMenuItemsVisible } from '/imports/ui/listing/helpers';
import { parseTitle } from '/imports/api/_utils/shared';

import MenuDrawer from './MenuDrawer';

const isClient = Meteor?.isClient;

if (isClient) {
  import '@szhsin/react-menu/dist/index.css';
  import '@szhsin/react-menu/dist/transitions/zoom.css';
}

const baseTextStyles = {
  borderBottomWidth: '2px',
  borderBottomStyle: 'solid',
  borderBottomColor: 'transparent',
  fontFamily: 'var(--cocoso-menu-font-family)',
  fontSize: 'var(--cocoso-menu-font-size)',
  fontWeight: '500',
};

export interface InfoPagesMenuProps {
  label: string | undefined;
  menuStyles: any;
  pageTitles: any[];
  pathname: string;
  onSelect?: () => void;
}

export function InfoPagesMenu({
  label,
  menuStyles,
  pageTitles,
  pathname,
  onSelect,
}: InfoPagesMenuProps) {
  const isCurrentContext = pathname.split('/')?.[1] === 'info';

  const flexStyles = {
    align: 'center',
    pointerEvents: 'none',
    px: '2',
  };

  const textStyles = {
    ...baseTextStyles,
    color: menuStyles?.color || 'gray.600',
    fontStyle: menuStyles?.fontStyle || 'normal',
    marginRight: '0.25rem',
    textTransform: menuStyles?.textTransform || 'none',
  };

  const borderColor = menuStyles?.color;

  return (
    <Menu
      align="end"
      id="info-pages-menu"
      button={
        <Flex
          align="center"
          gap="0"
          css={{
            ...flexStyles,
            borderBottom: isCurrentContext
              ? `2px solid ${borderColor}`
              : '2px solid transparent',
            color: menuStyles?.color,
            wrap: 'wrap',
            '&:hover': !isCurrentContext && {
              borderBottomColor: borderColor,
              textDecoration: 'underline',
            },
          }}
        >
          <Text css={{ ...textStyles, borderBottom: 'none' }}>{label}</Text>
          <ChevronDownIcon size="16px" />
        </Flex>
      }
    >
      <Box
        id="main-menu-info"
        key="menu-content-x"
        css={{
          backgroundColor: menuStyles?.backgroundColor,
          maxHeight: '480px',
          maxWidth: '320px',
          overflowY: 'scroll',
          zIndex: 999,
          ':hover': {
            backgroundColor: `${menuStyles?.backgroundColor}80`,
          },
        }}
      >
        {pageTitles.map((item) => (
          <MenuItem
            key={item._id}
            as="span"
            className="main-menu-info-item"
            id={item._id}
            style={{ padding: '0', width: '100%' }}
          >
            <Link
              style={{ padding: '0.5rem 1rem', width: '100%' }}
              to={`/info/${parseTitle(item.title)}--${item._id}`}
              onClick={onSelect}
            >
              <Text className="main-menu-info-item-text" css={textStyles}>
                {item.title}
              </Text>
            </Link>
          </MenuItem>
        ))}
      </Box>
    </Menu>
  );
}

interface HeaderMenuProps {
  Host: Host;
  pageTitles: any[];
}

function HeaderMenu({ Host, pageTitles }: HeaderMenuProps) {
  const location = useLocation();
  const isDesktop = useAtomValue(isDesktopAtom);
  const role = useAtomValue(roleAtom);

  const settings = Host?.settings;
  const menuStyles = Host?.theme?.menu;
  const pathname = location?.pathname;

  const { isBurgerMenuOnDesktop, isBurgerMenuOnMobile } = settings || {};

  if (isDesktop && isBurgerMenuOnDesktop) {
    return <MenuDrawer />;
  }

  if (!isDesktop && isBurgerMenuOnMobile) {
    return <MenuDrawer />;
  }

  const menuItems = getMenuItemsVisible(settings?.menu, role);

  const isCurrentContext = (item: any, index: number) => {
    if (pathname === '/') {
      return index === 0;
    }
    return pathname.includes(item?.name);
  };

  const getMenuItemLink = (item) => {
    if (!item) return null;

    if (item.isComposablePage) {
      return `/composed/${parseTitle(item.label)}--${item.name}`;
    }
    return `/${item.name}`;
  };

  const logoPlacement = Host?.theme?.logo?.placement;
  const justifyValue =
    logoPlacement === 'left'
      ? 'flex-end'
      : logoPlacement === 'right'
      ? 'flex-start'
      : 'center';

  return (
    <Flex
      align="center"
      data-burger-mobile={isBurgerMenuOnMobile ? 'true' : 'false'}
      data-desktop-mobile={isBurgerMenuOnDesktop ? 'true' : 'false'}
      id="main-menu"
      justify={justifyValue}
      mx="2"
      p="2"
      wrap="wrap"
      css={{ ...menuStyles, fontFamily: 'var(--cocoso-menu-font-family)' }}
    >
      {menuItems?.map((item, index) =>
        item.name === 'info' ? (
          <Box
            key="info"
            css={{
              display: 'flex',
              alignItems: 'center',
              transform: 'translateY(0.07rem)',
              zIndex: 999,
            }}
          >
            <InfoPagesMenu
              label={item.label}
              menuStyles={menuStyles}
              pageTitles={pageTitles}
              pathname={pathname}
            />
          </Box>
        ) : (
          <Link
            key={item.name}
            className="main-menu-item"
            to={getMenuItemLink(item)}
          >
            <Box as="span" px="2">
              <Text
                css={{
                  ...baseTextStyles,
                  borderBottomColor: isCurrentContext(item, index)
                    ? menuStyles.color
                    : 'transparent',
                  color: menuStyles?.color,
                  '&:hover': {
                    borderBottomColor: menuStyles?.color,
                    borderBottomWidth: '1px',
                  },
                }}
              >
                {item.label}
              </Text>
            </Box>
          </Link>
        )
      )}

      {Host?.isPortalHost && (
        <Link key="communities" className="main-menu-item" to="/communities">
          <Box as="span" px="2">
            <Text
              css={{
                ...baseTextStyles,
                borderBottomColor:
                  pathname === '/communities'
                    ? menuStyles.color
                    : 'transparent',
                color: menuStyles?.color,
                '&:hover': {
                  borderBottomColor: menuStyles?.color,
                  borderBottomWidth: '1px',
                },
              }}
            >
              <Trans i18nKey="common:platform.communities">Communities</Trans>
            </Text>
          </Box>
        </Link>
      )}
    </Flex>
  );
}

function Logo({ Host }: { Host: any }) {
  const logo = Host.logo;
  const logoHeight = Host?.theme?.logo?.height ?? '96';

  const logoPlacement = Host?.theme?.logo?.placement ?? 'center';

  return (
    <Link className="logo-container" to="/">
      <Box>
        {logo ? (
          <Image
            alt={`${Host?.settings?.name} logo`}
            className="logo"
            src={logo}
            css={{
              height: `${logoHeight}px`,
              maxWidth: '480px',
              objectFit: 'contain',
              width: '100%',
            }}
          />
        ) : (
          <Heading
            color="theme.800"
            fontWeight="400"
            css={{ fontFamily: 'Raleway, sans-serif' }}
          >
            {Host?.settings?.name}
          </Heading>
        )}
        {Host?.taglineActive && Host?.tagline && (
          <div
            className="logo-tagline"
            style={{
              textAlign: logoPlacement,
              ...(logoPlacement === 'center'
                ? { left: '50%', transform: 'translateX(-50%)' }
                : logoPlacement === 'left'
                ? { left: '0' }
                : { right: '0' }),
            }}
          >
            {Host.tagline}
          </div>
        )}
      </Box>
    </Link>
  );
}

export interface HeaderProps {
  currentHost: any;
  pageTitles: any[];
}

const logoProps = {
  align: 'center',
  gap: '12',
  id: 'header',
  justify: 'space-between',
  p: '6',
  pb: '4',
  mb: '4',
  w: '100%',
};

export default function Header({ currentHost, pageTitles }: HeaderProps) {
  const isDesktop = useAtomValue(isDesktopAtom);

  if (!currentHost) {
    return null;
  }

  const logoPlacement = currentHost?.theme?.logo?.placement ?? 'center';
  const hasTagline = Boolean(
    currentHost?.taglineActive && currentHost?.tagline
  );
  const taglineSpaceStyles = hasTagline
    ? { paddingBottom: '3.5rem' }
    : undefined;
  const { isBurgerMenuOnDesktop, isBurgerMenuOnMobile } =
    currentHost?.settings ?? {};

  if (logoPlacement === 'left') {
    return (
      <Flex {...logoProps} css={taglineSpaceStyles}>
        <Logo Host={currentHost} />
        <HeaderMenu Host={currentHost} pageTitles={pageTitles} />
      </Flex>
    );
  }

  if (logoPlacement === 'right') {
    return (
      <Flex {...logoProps} css={taglineSpaceStyles}>
        <HeaderMenu Host={currentHost} pageTitles={pageTitles} />
        <Logo Host={currentHost} />
      </Flex>
    );
  }

  const isBurgerMenuOn = isDesktop
    ? isBurgerMenuOnDesktop
    : isBurgerMenuOnMobile;

  return (
    <Box id="header" mb="6" w="100%">
      <Center p="6" css={taglineSpaceStyles}>
        <Logo Host={currentHost} />
      </Center>
      {!isBurgerMenuOn && (
        <Center>
          <HeaderMenu Host={currentHost} pageTitles={pageTitles} />
        </Center>
      )}
    </Box>
  );
}
