import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StyledButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-radius: var(--radii-md);
  border: 2px solid transparent;
  transition: background-color var(--transitions-fast), border-color var(--transitions-fast), opacity var(--transitions-fast);
  cursor: pointer;
  outline: none;
  gap: 8px;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  ${({ $variant }) => {
    switch ($variant) {
      case 'secondary':
        return `
          background-color: var(--color-surface-2);
          color: var(--color-text-primary);
          border-color: var(--color-border);
          &:hover:not(:disabled) {
            background-color: var(--color-border);
          }
        `;
      case 'ghost':
        return `
          background-color: transparent;
          color: var(--color-text-secondary);
          &:hover:not(:disabled) {
            background-color: var(--color-surface-2);
            color: var(--color-text-primary);
          }
        `;
      case 'danger':
        return `
          background-color: var(--color-error);
          color: var(--color-surface);
          &:hover:not(:disabled) {
            background-color: #a82323;
          }
        `;
      case 'icon':
        return `
          background-color: transparent;
          color: var(--color-text-secondary);
          border-radius: var(--radii-full);
          padding: 8px !important;
          &:hover:not(:disabled) {
            background-color: var(--color-surface-2);
            color: var(--color-text-primary);
          }
        `;
      case 'primary':
      default:
        return `
          background-color: var(--color-primary);
          color: var(--color-surface);
          &:hover:not(:disabled) {
            background-color: var(--color-primary-dark);
          }
        `;
    }
  }}

  ${({ $size, $variant }) => {
    if ($variant === 'icon') return '';
    switch ($size) {
      case 'sm':
        return `
          font-size: 0.875rem;
          padding: 6px 12px;
        `;
      case 'lg':
        return `
          font-size: 1.125rem;
          padding: 12px 24px;
        `;
      case 'md':
      default:
        return `
          font-size: 1rem;
          padding: 8px 18px;
        `;
    }
  }}

  &:focus-visible {
    outline: 2px solid var(--color-accent-blue);
    outline-offset: 2px;
  }
`;
