import styled from 'styled-components';
import { motion } from 'framer-motion';

export const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 20px;
  width: 100%;

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const EmptySlot = styled(motion.div)`
  height: 250px;
  border: 2px dashed var(--color-border);
  border-radius: var(--radii-lg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.02);
  color: var(--color-text-muted);
  cursor: pointer;
  transition: border-color var(--transitions-fast), background var(--transitions-fast), color var(--transitions-fast);

  &:hover {
    border-color: var(--color-primary);
    background: rgba(204, 0, 0, 0.03);
    color: var(--color-text-primary);
  }
`;

export const EmptySlotIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: var(--radii-full);
  background: var(--color-surface-2);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border);
  font-size: 1.5rem;
  font-weight: 300;
  transition: transform var(--transitions-fast), border-color var(--transitions-fast);

  ${EmptySlot}:hover & {
    transform: scale(1.1);
    border-color: var(--color-primary);
  }
`;

export const EmptySlotText = styled.span`
  font-family: 'Sora', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 0.05em;
`;

export const DraggableWrapper = styled.div`
  position: relative;
  user-select: none;
  transition: transform var(--transitions-fast), opacity var(--transitions-fast);

  &.is-dragging {
    opacity: 0.5;
    border: 2px dashed ${({ $primaryColor }) => $primaryColor || 'var(--color-primary)'};
    border-radius: var(--radii-lg);
  }
`;
