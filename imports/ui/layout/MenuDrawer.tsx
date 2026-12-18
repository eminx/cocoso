import React, { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import HamburgerIcon from 'lucide-react/dist/esm/icons/menu';
import { useAtomValue } from 'jotai';

import { Box, Drawer, Flex, IconButton, Text } from '/imports/ui/core';
import { getMenuItemsVisible } from '/imports/ui/listing/helpers';

import ChangeLanguageMenu from './ChangeLanguageMenu';
import {
  currentHostAtom,
  isDesktopAtom,
  pageTitlesAtom,
  platformAtom,
  roleAtom,
} from '/imports/state';
import { InfoPagesMenu } from './Header';

interface MenuContentProps {
  menuItems: any[];
  pageTitles: any[];
  styles: any;
  onToggle: () => void;
}

function MenuContent({
  menuItems,
  pageTitles,
  styles,
  onToggle,
}: MenuContentProps) {
  const location = useLocation();
  const { pathname } = location;

  const isCurrentPage = (item: any) => {
    if (item.name === 'info') {
      const pathSplitted = pathname.split('/');
      return pathSplitted && pathSplitted[1] === 'pages';
    }
    if (pathname === '/') {
      return item.route === menuItems[0]?.route;
    }
    return item.route === pathname;
  };

  return (
    <Flex
      align="flex-start"
      direction="column"
      p="2"
      css={{
        ...styles,
        fontFamily: 'var(--cocoso-menu-font-family)',
        width: '100%',
      }}
    >
      {menuItems.map((item) => {
        const isCurrentPageLabel = isCurrentPage(item);
        if (item.name === 'info') {
          return (
            <Box key="info" mb="4" pl="0.5" pt="2">
              <InfoPagesMenu
                label={item.label}
                menuStyles={styles}
                pageTitles={pageTitles}
                pathname={pathname}
                onSelect={onToggle}
              />
            </Box>
          );
        }
        return (
          <Link
            key={item.name}
            style={{
              color: styles?.color || 'gray.600',
              fontFamily: 'var(--cocoso-menu-font-family)',
              fontStyle: styles?.fontStyle || 'normal',
              textShadow: 'none',
              textTransform: styles?.textTransform || 'none',
            }}
            to={item.route}
            onClick={onToggle}
          >
            <Box p="2">
              <Text
                css={{
                  color: styles.color,
                  fontSize: 'var(--cocoso-menu-font-size)',
                  fontStyle: styles.fontStyle,
                  fontWeight: isCurrentPageLabel ? 'bold' : 'normal',
                  textTransform: styles.textTransform,
                }}
                _hover={
                  !isCurrentPageLabel ? { textDecoration: 'underline' } : null
                }
              >
                {item.label}
              </Text>
            </Box>
          </Link>
        );
      })}
    </Flex>
  );
}

function MenuFooter() {
  return (
    <Box pb="4">
      <ChangeLanguageMenu />
    </Box>
  );
}

const getRoute = (item: any) => {
  if (!item) {
    return '/';
  }
  if (item.isComposablePage) {
    return `/composed/--${item.name}`;
  }
  if (item.name === 'info') {
    return '/info/about';
  }
  return `/${item.name}`;
};

export default function MenuDrawer() {
  const currentHost = useAtomValue(currentHostAtom);
  const pageTitles = useAtomValue(pageTitlesAtom);
  const isDesktop = useAtomValue(isDesktopAtom);
  const platform = useAtomValue(platformAtom);
  const role = useAtomValue(roleAtom);

  const [isOpen, setIsOpen] = useState(false);
  const [tc] = useTranslation('common');

  const settings = currentHost?.settings;
  const { isBurgerMenuOnDesktop, isBurgerMenuOnMobile } = settings || {};

  if (isDesktop && !isBurgerMenuOnDesktop) {
    return null;
  }

  if (!isDesktop && !isBurgerMenuOnMobile) {
    return null;
  }

  const menu = currentHost?.settings?.menu || [];

  const menuItems = menu.map((item, index) => ({
    ...item,
    route: getRoute(item, index),
  }));

  const menuItemsVisible = getMenuItemsVisible(menuItems, role);

  if (platform?.isFederationLayout && currentHost?.isPortalHost) {
    menuItemsVisible.push({
      name: 'communities',
      label: tc('platform.communities'),
      route: '/communities',
    });
  }

  const menuStyles = currentHost?.theme?.menu;

  const onToggle = () => setIsOpen(!isOpen);

  return (
    <Box>
      <Flex align="center" direction="column" gap="1" px="2">
        <IconButton
          icon={<HamburgerIcon fontSize="24px" />}
          size={isDesktop ? 'md' : 'sm'}
          variant="outline"
          onClick={onToggle}
        />

        <Text css={{ fontSize: '12px' }} textAlign="center">
          {tc('menu.label')}
        </Text>
      </Flex>

      <Drawer
        id="menu-drawer"
        open={isOpen}
        styles={{
          backgroundColor: 'var(--cocoso-colors-theme-100)',
          fontFamily: 'var(--cocoso-menu-font-family)',
        }}
        title={tc('menu.label')}
        onClose={onToggle}
      >
        <Flex
          id="flex-menu"
          direction="column"
          height="100%"
          justify="space-between"
        >
          <MenuContent
            menuItems={menuItemsVisible}
            styles={menuStyles}
            pageTitles={pageTitles}
            onToggle={onToggle}
          />

          <Box color="theme.600" mt="4">
            <MenuFooter />
          </Box>
        </Flex>
      </Drawer>
    </Box>
  );
}
