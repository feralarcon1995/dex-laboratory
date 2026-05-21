import styled from 'styled-components';
import { motion } from 'framer-motion';

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 24px;
  background: var(--color-surface-1);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-xl);
  padding: 24px;
  box-shadow: var(--shadow-md);
`;

export const DualInputs = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.label`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.95rem;
  color: var(--color-text-secondary);
  letter-spacing: 0.05em;
`;

export const InputField = styled.input`
  width: 100%;
  padding: 12px 16px;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-md);
  color: var(--color-text-primary);
  font-size: 1rem;
  transition: border-color var(--transitions-fast), box-shadow var(--transitions-fast);

  &:focus {
    border-color: var(--color-primary);
    outline: none;
    box-shadow: 0 0 0 2px rgba(204, 0, 0, 0.1);
  }
`;

export const SuggestionsList = styled.ul`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--color-surface-1);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-md);
  margin-top: 4px;
  padding: 0;
  max-height: 200px;
  overflow-y: auto;
  z-index: 50;
  list-style: none;
  box-shadow: var(--shadow-lg);
`;

export const SuggestionItem = styled.li`
  padding: 10px 16px;
  cursor: pointer;
  color: var(--color-text-primary);
  font-size: 0.95rem;
  transition: background-color var(--transitions-fast);

  &:hover, &.is-focused {
    background-color: var(--color-surface-2);
    color: var(--color-primary);
  }
`;

export const ErrorMsg = styled.span`
  color: var(--color-error);
  font-size: 0.8rem;
  font-weight: 600;
  margin-top: 2px;
`;

export const SubmitWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 8px;
`;
