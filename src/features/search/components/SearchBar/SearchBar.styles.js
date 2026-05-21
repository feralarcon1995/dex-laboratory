import styled from 'styled-components';
import { motion } from 'framer-motion';

export const SearchCard = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  min-width: 0;
  width: 100%;
  background: linear-gradient(180deg, var(--color-surface-1) 0%, var(--color-surface) 100%);
  border: 1px solid var(--color-border);
  border-radius: 28px;
  padding: 20px 22px 22px;
  box-shadow:
    0 16px 40px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.7);
  transition: border-color var(--transitions-fast), box-shadow var(--transitions-fast);

  &:focus-within {
    border-color: var(--color-accent-blue);
    box-shadow:
      0 0 0 4px rgba(43, 108, 176, 0.12),
      0 10px 30px rgba(15, 23, 42, 0.08);
  }

  @media (min-width: 900px) {
    min-height: 146px;
  }

  @media (max-width: 640px) {
    padding: 16px;
    border-radius: 20px;
    gap: 10px;
  }
`;

export const SearchHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const SearchLabel = styled.span`
  font-family: 'Sora', sans-serif;
  font-size: 1rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-secondary);
`;

export const SearchHint = styled.span`
  color: var(--color-text-muted);
  font-size: 0.96rem;
  line-height: 1.4;
`;

export const SearchBody = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  @media (min-width: 900px) {
    gap: 16px;
  }

  @media (max-width: 640px) {
    gap: 8px;
  }
`;

export const Input = styled.input`
  flex-grow: 1;
  border: none;
  background: none;
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-text-primary);
  outline: none;
  width: 100%;
  letter-spacing: 0.01em;

  &::placeholder {
    color: var(--color-text-muted);
    font-weight: 400;
  }

  @media (max-width: 640px) {
    font-size: 0.95rem;
  }
`;

export const ActionWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  @media (min-width: 900px) {
    gap: 8px;
  }
`;

export const ClearButton = styled(motion.button)`
  background: var(--color-surface-2, rgba(0, 0, 0, 0.06));
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  transition: color var(--transitions-fast), background-color var(--transitions-fast);
  flex-shrink: 0;

  &:hover {
    color: var(--color-text-primary);
    background-color: var(--color-surface-3, rgba(0, 0, 0, 0.12));
  }

  svg {
    width: 12px;
    height: 12px;
  }
`;