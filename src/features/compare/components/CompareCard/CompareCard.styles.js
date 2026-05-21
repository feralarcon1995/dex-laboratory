import styled from 'styled-components';
import { motion } from 'framer-motion';

export const ArenaContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 56px 1fr;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radii-xl);
  overflow: hidden;
  background:
    radial-gradient(circle at top left, rgba(239, 68, 68, 0.08), transparent 32%),
    radial-gradient(circle at top right, rgba(59, 130, 246, 0.08), transparent 32%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(246, 248, 252, 0.98) 100%);
  box-shadow: var(--shadow-md);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const SubjectPanel = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 34px 26px 28px;
  position: relative;
  min-width: 0;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: ${({ $isAlpha }) =>
      $isAlpha
        ? 'linear-gradient(160deg, rgba(226,75,74,0.08) 0%, rgba(226,75,74,0.02) 55%)'
        : 'linear-gradient(200deg, rgba(55,138,221,0.02) 45%, rgba(55,138,221,0.08) 100%)'};
    pointer-events: none;
  }

  @media (max-width: 768px) {
    ${({ $isAlpha }) => $isAlpha && 'border-bottom: 1.5px solid var(--color-border);'}
    padding: 28px 20px 22px;
  }
`;

export const VersusColumn = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: center;
  border-left: 1.5px solid var(--color-border);
  border-right: 1.5px solid var(--color-border);
  background: var(--color-surface);
  position: relative;
  z-index: 2;

  @media (max-width: 480px) {
    display: none;
  }
`;

export const VersusText = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
`;

export const VersusDivider = styled.div`
  display: none;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  background: var(--color-surface);
  border-bottom: 1.5px solid var(--color-border);

  span {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--color-text-muted);
    background: var(--color-surface);
    padding: 0 10px;
  }

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--color-border);
  }

  @media (max-width: 480px) {
    display: flex;
  }
`;

export const SpriteContainer = styled.div`
  width: 136px;
  height: 136px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;
  margin-bottom: 14px;

  @media (max-width: 480px) {
    width: 116px;
    height: 116px;
  }
`;

export const SpriteBackground = styled.div`
  position: absolute;
  width: 112px;
  height: 112px;
  border-radius: 50%;
  background: linear-gradient(180deg, rgba(204, 0, 0, 0.08), rgba(59, 130, 246, 0.08));

  @media (max-width: 480px) {
    width: 96px;
    height: 96px;
  }
`;

export const SpriteImage = styled(motion.img)`
  width: 112px;
  height: 112px;
  object-fit: contain;
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.15));

  @media (max-width: 480px) {
    width: 96px;
    height: 96px;
  }
`;

export const SubjectInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  position: relative;
  z-index: 1;
`;

export const SubjectId = styled.span`
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
  margin-bottom: 2px;
  font-variant-numeric: tabular-nums;
`;

export const SubjectName = styled.h2`
  font-size: 1.45rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-primary);
  margin: 0 0 10px;
  text-align: center;

  @media (max-width: 480px) {
    font-size: 1.1rem;
  }
`;

export const TypeContainer = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 14px;
`;

export const StatRow = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
  width: 100%;
  border-top: 1.5px solid var(--color-border);
  padding-top: 12px;

  @media (max-width: 480px) {
    flex-wrap: wrap;
    row-gap: 8px;
  }
`;

export const StatChip = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
`;

export const StatLabel = styled.span`
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
`;

export const StatValue = styled.span`
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
`;

export const StatDivider = styled.div`
  width: 1px;
  height: 28px;
  background: var(--color-border);
  flex-shrink: 0;

  @media (max-width: 480px) {
    display: none;
  }
`;