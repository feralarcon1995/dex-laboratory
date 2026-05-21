import styled from 'styled-components';
import { motion } from 'framer-motion';
import { getTypeColor } from '../../../../utils/typeColors';

export const CardWrapper = styled(motion.article)`
  position: relative;
  background: ${({ $type }) => {
    const typeColor = $type ? getTypeColor($type) : null;
    const typeAccent = typeColor?.bg || 'rgba(255, 255, 255, 1)';
    return `linear-gradient(180deg, ${typeAccent}22 0%, rgba(255, 255, 255, 0.98) 38%, rgba(248, 250, 252, 0.98) 100%)`;
  }};
  border: 1px solid var(--color-border);
  border-radius: var(--radii-lg);
  padding: 18px 16px 66px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  overflow: visible;
  transition: border-color var(--transitions-fast), box-shadow var(--transitions-fast), transform var(--transitions-fast);
  box-shadow: var(--shadow-sm);
  cursor: pointer;

  &:hover {
    border-color: ${({ $type }) => ($type ? getTypeColor($type).border : 'var(--color-primary)')};
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  }
`;

export const SlotWatermark = styled.span`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
  user-select: none;
  z-index: 0;
  font-family: 'Sora', sans-serif;
  font-size: 5.8rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.08em;
  color: rgba(17, 24, 39, 0.07);

  @media (max-width: 640px) {
    font-size: 4.6rem;
  }
`;

export const DragHandle = styled.button`
  position: absolute;
  bottom: 10px;
  left: 10px;
  right: 10px;
  height: 42px;
  padding: 0 10px;
  border: 1px solid rgba(17, 24, 39, 0.08);
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.08);
  cursor: grab;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  z-index: 3;
  touch-action: none;

  &:active {
    cursor: grabbing;
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
`;

export const DragHandleLeft = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`;

export const DragHandleText = styled.span`
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const DragHandleIndex = styled.span`
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--color-primary);
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 900;
  box-shadow: 0 4px 10px rgba(204, 0, 0, 0.18);
  flex-shrink: 0;
`;

export const PokeBallImage = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.18));
`;

export const DeleteButton = styled(motion.button)`
  position: absolute;
  top: 8px;
  right: 8px;
  background: rgba(239, 68, 68, 0.1);
  border: none;
  color: var(--color-error);
  width: 28px;
  height: 28px;
  border-radius: var(--radii-full);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity var(--transitions-fast), background var(--transitions-fast);
  z-index: 4;

  ${CardWrapper}:hover & {
    opacity: 1;
  }

  &:hover {
    background: var(--color-error);
    color: #ffffff;
  }
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 114px;
  height: 114px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface-2);
  border-radius: var(--radii-full);
  padding: 8px;
  z-index: 1;
  margin-top: -12px;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: var(--radii-full);
    background: ${({ $gradient }) => $gradient || 'transparent'};
    opacity: 0.16;
  }
`;

export const PokemonImage = styled.img`
  width: 94px;
  height: 94px;
  object-fit: contain;
  z-index: 2;
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.15));
`;

export const PokemonName = styled.h3`
  font-family: 'Sora', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text-primary);
  margin: 0;
  letter-spacing: 0.03em;
  z-index: 1;
`;

export const TypeRow = styled.div`
  display: flex;
  gap: 6px;
  justify-content: center;
  z-index: 1;
`;

export const StatsContainer = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid var(--color-border);
  z-index: 1;
`;

export const StatBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: var(--color-surface-2);
  padding: 6px 8px;
  border-radius: var(--radii-sm);
`;

export const StatLabel = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--color-text-muted);
  letter-spacing: 0.05em;
`;

export const StatValue = styled.span`
  font-family: 'Sora', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text-primary);
`;
