import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

export const SkipLink = styled.a`
  position: absolute;
  top: -100px;
  left: 20px;
  background-color: var(--color-primary);
  color: var(--color-surface);
  padding: 10px 20px;
  border-radius: var(--radii-md);
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  z-index: 10001;
  transition: top var(--transitions-fast);

  &:focus {
    top: 20px;
    outline: none;
  }
`;

export const StyledHeader = styled.header`
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background-color: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  z-index: 99;
  box-shadow: var(--shadows-sm);
`;

export const LogoLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Sora', sans-serif;
  font-weight: 800;
  font-size: 1.5rem;
  color: var(--color-primary);
  letter-spacing: 0.05em;

  svg {
    width: 28px;
    height: 28px;
    fill: var(--color-primary);
  }
`;

export const DesktopNav = styled.nav`
  display: none;
  align-items: center;
  gap: 32px;

  @media (min-width: 768px) {
    display: flex;
  }
`;

export const NavItem = styled(NavLink)`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
  transition: color var(--transitions-fast);
  position: relative;
  padding: 4px 0;

  &:hover {
    color: var(--color-primary);
  }

  &.active {
    color: var(--color-primary);
    &::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      right: 0;
      height: 2px;
      background-color: var(--color-primary);
      border-radius: var(--radii-full);
    }
  }
`;

export const StatusWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const ConnectionIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  color: ${({ $isOnline }) => ($isOnline ? 'var(--color-success)' : 'var(--color-error)')};
`;

export const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: var(--radii-full);
  background-color: ${({ $isOnline }) => ($isOnline ? 'var(--color-success)' : 'var(--color-error)')};
  display: inline-block;
`;

export const MenuButton = styled.button`
  background: none;
  border: none;
  color: var(--color-text-primary);
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 24px;
  height: 24px;
  padding: 2px;
  z-index: 101;
  cursor: pointer;

  @media (min-width: 768px) {
    display: none;
  }
`;

export const Line = styled(motion.span)`
  width: 20px;
  height: 2px;
  background-color: var(--color-text-primary);
  border-radius: var(--radii-full);
  display: block;
`;

export const MobileNav = styled(motion.nav)`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 280px;
  background-color: var(--color-surface);
  box-shadow: var(--shadows-xl);
  border-left: 1px solid var(--color-border);
  padding: 100px 32px 32px 32px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  z-index: 100;
`;

export const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.45);
  z-index: 98;
`;

export const OfflineBanner = styled(motion.div)`
  position: absolute;
  top: 70px;
  left: 0;
  right: 0;
  height: 36px;
  background-color: var(--color-error);
  color: var(--color-surface);
  font-size: 0.875rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  z-index: 98;
`;
