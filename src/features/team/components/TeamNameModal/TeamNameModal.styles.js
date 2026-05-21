import styled from 'styled-components';

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;
`;

export const Label = styled.label`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 1rem;
  color: var(--color-text-secondary);
  letter-spacing: 0.05em;
`;

export const StyledInput = styled.input`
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

export const InfoWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: var(--color-text-muted);
  margin-top: -4px;
`;

export const ErrorText = styled.span`
  color: var(--color-error);
  font-weight: 600;
`;

export const CharCounter = styled.span`
  margin-left: auto;
  font-variant-numeric: tabular-nums;
  color: ${({ $isMax }) => ($isMax ? 'var(--color-error)' : 'inherit')};
  font-weight: ${({ $isMax }) => ($isMax ? '700' : 'normal')};
`;

export const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 8px;
`;
