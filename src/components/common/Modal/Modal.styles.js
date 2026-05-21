import styled from 'styled-components';
import { motion } from 'framer-motion';

export const Overlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(26, 29, 35, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  padding: 16px;
`;

export const Dialog = styled(motion.div)`
  background-color: var(--color-surface);
  border-radius: var(--radii-xl);
  box-shadow: var(--shadows-xl);
  border: 1px solid var(--color-border);
  width: 100%;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  outline: none;

  ${({ $size }) => {
    switch ($size) {
      case 'sm': return 'max-width: 400px;';
      case 'lg': return 'max-width: 800px;';
      case 'md':
      default: return 'max-width: 600px;';
    }
  }}
`;

export const Header = styled.div`
  padding: 20px 24px;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Title = styled.h2`
  font-size: 1.5rem;
  color: var(--color-text-primary);
  margin: 0;
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radii-sm);
  transition: color var(--transitions-fast), background-color var(--transitions-fast);

  &:hover {
    color: var(--color-text-primary);
    background-color: var(--color-surface-2);
  }
`;

export const Body = styled.div`
  padding: 24px;
  overflow-y: auto;
  max-height: 70vh;
`;
