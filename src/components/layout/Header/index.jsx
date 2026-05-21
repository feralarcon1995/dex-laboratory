import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useConnectionStatus } from '../../../hooks/useConnectionStatus';
import {
  SkipLink,
  StyledHeader,
  LogoLink,
  DesktopNav,
  NavItem,
  StatusWrapper,
  ConnectionIndicator,
  Dot,
  MenuButton,
  Line,
  MobileNav,
  Overlay,
  OfflineBanner
} from './Header.styles';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isOnline, isOffline } = useConnectionStatus();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <SkipLink href="#main-content">Saltar al contenido principal</SkipLink>

      <StyledHeader>
        <LogoLink to="/" onClick={closeMenu}>
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" fill="none" />
            <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="2.5" fill="var(--color-surface)" />
          </svg>
          Dex Laboratory
        </LogoLink>

        <DesktopNav>
          <NavItem to="/">Home</NavItem>
          <NavItem to="/team">Team</NavItem>
          <NavItem to="/compare">Compare</NavItem>
        </DesktopNav>

        <StatusWrapper>
          <ConnectionIndicator $isOnline={isOnline} aria-live="polite">
            <Dot $isOnline={isOnline} />
            {isOnline ? 'Online' : 'Offline'}
          </ConnectionIndicator>

          <MenuButton onClick={toggleMenu} aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}>
            <Line
              animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
            <Line
              animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
              style={{ margin: '4px 0' }}
            />
            <Line
              animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
          </MenuButton>
        </StatusWrapper>
      </StyledHeader>

      <AnimatePresence>
        {isOpen && (
          <>
            <Overlay
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              aria-hidden="true"
            />
            <MobileNav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.25 }}
              role="navigation"
              aria-label="Mobile menu"
            >
              <NavItem to="/" onClick={closeMenu}>Home</NavItem>
              <NavItem to="/team" onClick={closeMenu}>Team</NavItem>
              <NavItem to="/compare" onClick={closeMenu}>Compare</NavItem>
            </MobileNav>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOffline && (
          <OfflineBanner
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            aria-live="assertive"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="1" y1="1" x2="23" y2="23" />
              <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.5" />
              <path d="M5 12.5a10.94 10.94 0 0 1 5.17-2.39" />
              <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
              <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <line x1="12" y1="20" x2="12.01" y2="20" />
            </svg>
            Sin conexión de red activa. Utilizando base de datos cacheados.
          </OfflineBanner>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
