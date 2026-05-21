import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';

export const ToastContainer = styled.div`
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  z-index: 9999;
  width: 100%;
  max-width: 360px;
  pointer-events: none;
`;

export const ToastWrapper = styled(motion.div)`
  pointer-events: auto;
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  border-radius: var(--radii-md);
  box-shadow: var(--shadows-lg);
  border: 1px solid var(--color-border);
  padding: 16px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  position: relative;
  overflow: hidden;
`;

export const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 20px;
    height: 20px;
    
    ${({ $type }) => {
      switch ($type) {
        case 'success': return 'stroke: var(--color-success); fill: rgba(39, 103, 73, 0.1);';
        case 'warning': return 'stroke: var(--color-warning); fill: rgba(192, 86, 33, 0.1);';
        case 'error': return 'stroke: var(--color-error); fill: rgba(197, 48, 48, 0.1);';
        case 'info':
        default: return 'stroke: var(--color-accent-blue); fill: rgba(43, 108, 176, 0.1);';
      }
    }}
  }
`;

export const Content = styled.div`
  flex-grow: 1;
  font-size: 0.9375rem;
  line-height: 1.4;
  color: var(--color-text-secondary);
`;

export const CloseButton = styled.button`
  background: none;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 2px;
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

const progressAnimation = keyframes`
  from { width: 100%; }
  to { width: 0%; }
`;

export const ProgressBar = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  animation: ${progressAnimation} ${({ $duration }) => $duration}ms linear forwards;

  background-color: ${({ $type }) => {
    switch ($type) {
      case 'success': return 'var(--color-success)';
      case 'warning': return 'var(--color-warning)';
      case 'error': return 'var(--color-error)';
      case 'info':
      default: return 'var(--color-accent-blue)';
    }
  }};
`;
