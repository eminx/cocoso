import React, { useEffect, useState } from 'react';
import { useAtomValue } from 'jotai';

import { currentHostAtom, isDesktopAtom } from '/imports/state';
import { Box, Fade, Flex, Slide } from '/imports/ui/core';

import UserPopup from './UserPopup';
import FederationIconMenu from './FederationIconMenu';
import MenuDrawer from './MenuDrawer';

export interface TopBarHandlerProps {
  slideStart?: boolean;
}

export default function TopBarHandler({
  slideStart = true,
}: TopBarHandlerProps) {
  const [scrollTop, setScrollTop] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const currentHost = useAtomValue(currentHostAtom);
  const isDesktop = useAtomValue(isDesktopAtom);

  useEffect(() => {
    const handleScroll = () => {
      setScrollTop(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const { isBurgerMenuOnDesktop, isBurgerMenuOnMobile } =
    currentHost?.settings ?? {};

  const logoCentered = currentHost?.theme?.logo?.placement === 'center';
  const isBurgerMenuOn = isDesktop
    ? isBurgerMenuOnDesktop
    : isBurgerMenuOnMobile;

  const scrollPing = scrollTop < 80;

  return (
    <Slide direction="top" ping={slideStart && scrollPing}>
      <Fade ping={scrollPing}>
        <Flex justify="space-between" w="100%">
          <Box p="1" pointerEvents="all">
            <FederationIconMenu />
          </Box>
          <Flex p="1" pointerEvents="all">
            <UserPopup isOpen={isOpen} setIsOpen={setIsOpen} />
            {logoCentered && isBurgerMenuOn && <MenuDrawer />}
          </Flex>
        </Flex>
      </Fade>
    </Slide>
  );
}
