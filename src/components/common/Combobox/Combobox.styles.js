import styled from 'styled-components';

export const ComboboxWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const ComboboxInput = styled.input`
  width: 100%;
  padding: 10px 40px 10px 12px;
  border-radius: var(--radii-sm);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text-primary);
  font-size: 1rem;
`;

export const ClearButton = styled.button`
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: 9999px;
  background: var(--color-surface-2);
  color: var(--color-text-secondary);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background-color var(--transitions-fast), color var(--transitions-fast), transform var(--transitions-fast);

  &:hover {
    background: var(--color-border);
    color: var(--color-text-primary);
  }

  &:active {
    transform: translateY(-50%) scale(0.96);
  }
`;

export const Dropdown = styled.ul`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  max-height: 240px;
  overflow: auto;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radii-sm);
  box-shadow: var(--shadows-lg);
  z-index: 1000;
  list-style: none;
  margin: 0;
  padding: 6px 0;
`;

export const Item = styled.li`
  padding: 8px 12px;
  cursor: pointer;
  color: var(--color-text-primary);

  &:hover, &.active {
    background: var(--color-surface-2);
  }
`;

export default null;
